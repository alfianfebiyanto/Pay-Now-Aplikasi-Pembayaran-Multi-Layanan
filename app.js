// --- DATABASE SIMULASI (LOCAL STORAGE) ---
const STORAGE_KEY_SALDO = 'payapps_saldo';
const STORAGE_KEY_TRX = 'payapps_transactions';
const STORAGE_KEY_PROFILE = 'payapps_profile_name';

if (localStorage.getItem(STORAGE_KEY_SALDO) === null) localStorage.setItem(STORAGE_KEY_SALDO, '750000'); 
if (localStorage.getItem(STORAGE_KEY_TRX) === null) localStorage.setItem(STORAGE_KEY_TRX, JSON.stringify([]));


const getSaldo = () => parseInt(localStorage.getItem(STORAGE_KEY_SALDO));
const updateSaldo = (amount) => { localStorage.setItem(STORAGE_KEY_SALDO, amount.toString()); updateGlobalUI(); };
const getTransactions = () => JSON.parse(localStorage.getItem(STORAGE_KEY_TRX));
const addTransaction = (trx) => {
    const trxs = getTransactions();
    trxs.unshift(trx);
    localStorage.setItem(STORAGE_KEY_TRX, JSON.stringify(trxs));
    updateGlobalUI();
};

const formatRp = (num) => 'Rp ' + num.toLocaleString('id-ID');

function updateGlobalUI() {
    document.getElementById('global-saldo').innerText = formatRp(getSaldo());
}

// Data dummy dikelola di data.js (billData, prefixProvider, findTagihan, findMahasiswa)
// Tidak ada lagi hardcode data di app.js — semua bersumber dari data.js

        // ============================================================
        // ENGINE PENDIDIKAN — Menggunakan billData.spp dari data.js
        // ============================================================
        function initEnginePendidikan() {
            const inputNim        = document.getElementById('edu-nim');
            const selectInstitusi = document.getElementById('edu-institusi');
            const selectItemBayar = document.getElementById('edu-item-bayar');
            const selectMetode    = document.getElementById('edu-metode');
            const containerDetail = document.getElementById('edu-detail-tagihan');
            const btnSubmit       = document.getElementById('edu-btn-submit');
            const wrapperInstruksi= document.getElementById('edu-instruksi-wrapper');
            const hiddenNominalFix= document.getElementById('edu-nominal-fix');

            let currentMahasiswa = null; // { nim, name, institution, faculty, period, installments[] }

            if (!inputNim || !selectInstitusi) return;

            // Jalankan pencarian setiap kali NIM atau institusi berubah
            inputNim.addEventListener('input',          jalankanPencarian);
            selectInstitusi.addEventListener('change',  jalankanPencarian);

            function jalankanPencarian() {
                const nimValue      = inputNim.value.trim();
                const institusiVal  = selectInstitusi.value;

                // Cari dari billData (data.js) menggunakan helper findMahasiswa()
                currentMahasiswa = findMahasiswa(nimValue, institusiVal);

                if (currentMahasiswa) {
                    // Tampilkan tabel rincian semua cicilan
                    renderTabelRincian(currentMahasiswa.installments, currentMahasiswa.period,
                                       currentMahasiswa.name, currentMahasiswa.nim);

                    // Isi dropdown cicilan hanya dengan yang belum lunas
                    const belumLunas = currentMahasiswa.installments.filter(i => i.status === 'unpaid');
                    if (belumLunas.length > 0) {
                        let opsiHtml = '<option value="" disabled selected>Pilih komponen cicilan...</option>';
                        belumLunas.forEach(item => {
                            opsiHtml += `<option value="${item.id}">${item.code} — ${item.desc}</option>`;
                        });
                        opsiHtml += `<option value="ALL">💰 Bayar Semua Komponen (${belumLunas.length} item)</option>`;
                        selectItemBayar.innerHTML = opsiHtml;
                        selectItemBayar.removeAttribute('disabled');
                    } else {
                        selectItemBayar.innerHTML = '<option value="" disabled>✅ Semua komponen SPP sudah lunas!</option>';
                        selectItemBayar.setAttribute('disabled', 'true');
                    }

                    selectMetode.removeAttribute('disabled');
                    btnSubmit.removeAttribute('disabled');

                } else {
                    // NIM tidak ditemukan
                    containerDetail.innerHTML = `
                        <div class="alert alert-warning py-2 mb-0" style="font-size:.82rem">
                            <i class="bi bi-exclamation-triangle-fill me-1"></i>
                            Data mahasiswa tidak ditemukan untuk NIM <strong>${nimValue}</strong> pada institusi ini.
                        </div>`;
                    containerDetail.classList.remove('d-none');
                    selectItemBayar.innerHTML = '<option value="" disabled selected>Masukkan NIM terlebih dahulu...</option>';
                    selectItemBayar.setAttribute('disabled', 'true');
                    selectMetode.setAttribute('disabled', 'true');
                    btnSubmit.setAttribute('disabled', 'true');
                    wrapperInstruksi.innerHTML = `<p class="text-muted small m-0">Silakan isi data mahasiswa yang valid.</p>`;
                }
            }

            // Event: ketika komponen yang akan dibayar dipilih
            selectItemBayar.addEventListener('change', function () {
                if (!currentMahasiswa) return;
                const pilihan = this.value;
                let selectedNominal = 0;

                if (pilihan === 'ALL') {
                    const belumLunas = currentMahasiswa.installments.filter(i => i.status === 'unpaid');
                    renderTabelRincian(belumLunas, currentMahasiswa.period,
                                       currentMahasiswa.name, currentMahasiswa.nim, true);
                    selectedNominal = belumLunas.reduce((acc, i) => acc + i.amount, 0);
                } else {
                    const terpilih = currentMahasiswa.installments.filter(i => i.id === pilihan);
                    renderTabelRincian(terpilih, currentMahasiswa.period,
                                       currentMahasiswa.name, currentMahasiswa.nim, true);
                    if (terpilih.length > 0) selectedNominal = terpilih[0].amount;
                }
                hiddenNominalFix.value = selectedNominal;
            });

            // Event: instruksi pembayaran berubah sesuai metode dipilih
            selectMetode.addEventListener('change', function () {
                const metode = this.value;
                let htmlContent = '';
                if (metode === 'Virtual Account') {
                    const vaNumber = '89429' + Math.floor(100000 + Math.random() * 900000);
                    htmlContent = `<div class="p-3 bg-white rounded border" style="font-size:.85rem">
                        <small class="text-muted d-block mb-1 fw-semibold">Nomor Virtual Account</small>
                        <span class="fs-5 fw-bold d-block mb-1" style="letter-spacing:1px;color:#0369a1">${vaNumber}</span>
                        <small class="text-muted"><i class="bi bi-info-circle me-1"></i>Transfer tepat sesuai nominal ke nomor VA ini.</small></div>`;
                } else if (metode === 'QRIS') {
                    htmlContent = `<div class="p-3 bg-white rounded border text-center">
                        <small class="text-muted d-block mb-2 fw-semibold">Scan QRIS untuk Membayar</small>
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=130x130&data=PayNow-EDU-${currentMahasiswa ? currentMahasiswa.nim : 'SPP'}" class="img-fluid" alt="QRIS">
                        <div class="text-danger fw-semibold mt-1" style="font-size:.78rem">Berlaku 5 menit</div></div>`;
                } else if (metode === 'Kasir') {
                    const kodeKasir = 'EDU-' + Math.floor(100000 + Math.random() * 900000);
                    htmlContent = `<div class="p-3 bg-white rounded border" style="font-size:.85rem">
                        <small class="text-muted d-block mb-1 fw-semibold">Kode Bayar Kasir (Alfamart/Indomaret)</small>
                        <span class="fs-5 fw-bold d-block" style="color:#b45309;letter-spacing:1px">${kodeKasir}</span>
                        <small class="text-muted">Tunjukkan kode ini ke kasir untuk membayar.</small></div>`;
                }
                wrapperInstruksi.innerHTML = htmlContent;
            });

            // ---- Render tabel rincian cicilan ----
            function renderTabelRincian(arrayTagihan, periode, namaMhs, nimMhs, isFilterMode = false) {
                let barisHtml = '';
                let grandTotal = 0;

                arrayTagihan.forEach(item => {
                    const isPaid = item.status === 'paid';
                    const statusIcon = isPaid
                        ? '<span class="text-success fw-bold"><i class="bi bi-check-circle-fill"></i></span>'
                        : '<span class="text-danger fw-bold"><i class="bi bi-x-circle-fill"></i></span>';

                    barisHtml += `
                        <tr>
                            <td class="py-1">
                                <span class="badge bg-light text-secondary border" style="font-size:.7rem">${item.code}</span>
                            </td>
                            <td class="py-1 text-secondary" style="font-size:.82rem">${item.desc}</td>
                            <td class="py-1 fw-semibold text-end" style="white-space:nowrap">Rp ${item.amount.toLocaleString('id-ID')}</td>
                            <td class="py-1 text-end">${statusIcon}</td>
                        </tr>`;
                    grandTotal += item.amount;
                });

                containerDetail.innerHTML = `
                    <div class="border rounded bg-white p-3" style="font-size:.85rem">
                        <div class="mb-3 pb-2 border-bottom">
                            <span class="d-block fw-bold text-dark">${periode}</span>
                            <div class="text-muted mt-1" style="font-size:.78rem">
                                <div>Nama : <strong class="text-dark">${namaMhs}</strong></div>
                                <div>NIM  : <strong class="text-dark">${nimMhs}</strong></div>
                            </div>
                        </div>
                        <table class="table table-sm table-borderless mb-0">
                            <thead>
                                <tr class="border-bottom text-muted" style="font-size:.7rem">
                                    <th>Kode</th><th>Komponen</th><th class="text-end">Biaya</th><th class="text-end">Status</th>
                                </tr>
                            </thead>
                            <tbody>${barisHtml}</tbody>
                            <tfoot>
                                <tr class="border-top">
                                    <td colspan="2" class="fw-bold text-dark pt-2">${isFilterMode ? 'Total Bayar' : 'Total Semua'}</td>
                                    <td colspan="2" class="fw-bold text-end pt-2" style="color:#059669;font-size:1rem">
                                        Rp ${grandTotal.toLocaleString('id-ID')}
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>`;
                containerDetail.classList.remove('d-none');
            }
        }







// ==========================================
// ==========================================
      // 1. HALAMAN DASHBOARD
// ==========================================


// --- ASYNC ROUTER ENGINE (PENGGANTI INCLUDE PHP) ---
document.addEventListener("DOMContentLoaded", () => {
    updateGlobalUI();
    loadPage('dashboard'); // Halaman default awal

    // Ambil semua elemen navigasi sidebar
    document.querySelectorAll('#sidebar-menu .nav-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Ganti status kelas active penanda halaman
            document.querySelectorAll('#sidebar-menu .nav-link').forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            const pageName = link.getAttribute('data-page');
            loadPage(pageName);
        });
    });
});

// Fungsi Mengambil File HTML Terpisah Secara Asynchronous
async function loadPage(pageName) {
    const mainContent = document.getElementById('main-content');
    const pageTitle = document.getElementById('page-title');
    
    pageTitle.innerText = pageName.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

    try {
        // Melakukan fetch ke file html target di dalam folder /pages
        const response = await fetch(`pages/${pageName}.html`);
        
        if (!response.ok) throw new Error('Halaman tidak ditemukan');
        
        const htmlContent = await response.text();
        
        // Suntikkan kode HTML eksternal ke dalam container utama layout
        mainContent.innerHTML = htmlContent;

        // Inisialisasi logika script form/tabel setelah HTML selesai di-load
        initPageController(pageName);

    } catch (error) {
        mainContent.innerHTML = `<div class="alert alert-danger">Gagal memuat halaman: ${error.message}. Pastikan Anda menjalankan web via Local Server (Live Server).</div>`;
    }
}

// --- CONTROLLERS LOGIC UNTUK TIAP FORM ---
function initPageController(pageName) {
    const currentSaldo = getSaldo();

    if (pageName === 'dashboard') {
        const trxs = getTransactions();
        document.getElementById('dash-saldo').innerText = formatRp(currentSaldo);
        document.getElementById('dash-trx-count').innerText = trxs.filter(t => t.status === 'Sukses').length;
        
        const totalPengeluaran = trxs.reduce((sum, item) => item.type === 'debit' ? sum + item.amount : sum, 0);
        document.getElementById('dash-pengeluaran').innerText = formatRp(totalPengeluaran);

        // Map layanan ke ikon & warna
        function getServiceIcon(service) {
            const s = (service || '').toLowerCase();
            if (s.includes('pdam') || s.includes('air')) return { icon: 'bi-droplet-half', bg: '#eff6ff', color: '#3b82f6' };
            if (s.includes('pln') || s.includes('listrik') || s.includes('token')) return { icon: 'bi-lightning-charge-fill', bg: '#fefce8', color: '#ca8a04' };
            if (s.includes('wifi') || s.includes('internet') || s.includes('net')) return { icon: 'bi-wifi', bg: '#f0fdf4', color: '#16a34a' };
            if (s.includes('edu') || s.includes('spp') || s.includes('kuliah') || s.includes('pamulang')) return { icon: 'bi-mortarboard-fill', bg: '#fdf4ff', color: '#9333ea' };
            if (s.includes('pulsa') || s.includes('topup') || s.includes('telkomsel') || s.includes('indosat') || s.includes('xl')) return { icon: 'bi-phone-fill', bg: '#fff0f0', color: '#dc2626' };
            if (s.includes('topup') || s.includes('dana') || s.includes('ovo') || s.includes('wallet')) return { icon: 'bi-wallet2', bg: '#ecfdf5', color: '#059669' };
            return { icon: 'bi-receipt', bg: '#f1f5f9', color: '#64748b' };
        }

        const tbody = document.getElementById('dash-table-body');
        if (trxs.length === 0) {
            tbody.innerHTML = `<tr><td colspan="4"><div style="padding:40px;text-align:center;color:#94a3b8"><i class="bi bi-inbox" style="font-size:2rem;display:block;margin-bottom:8px;opacity:.4"></i><span style="font-size:.85rem">Belum ada transaksi.</span></div></td></tr>`;
        } else {
            tbody.innerHTML = trxs.slice(0, 5).map(t => {
                const ic = getServiceIcon(t.service);
                return `<tr>
                    <td style="font-size:.78rem;color:#94a3b8;white-space:nowrap">${t.date}</td>
                    <td>
                        <div style="display:flex;align-items:center;gap:10px">
                            <span style="width:32px;height:32px;border-radius:9px;background:${ic.bg};display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">
                                <i class="bi ${ic.icon}" style="color:${ic.color};font-size:.85rem"></i>
                            </span>
                            <span class="trx-service">${t.service}</span>
                        </div>
                    </td>
                    <td class="${t.type === 'credit' ? 'amount-credit' : 'amount-debit'}">${t.type === 'credit' ? '+' : '-'}${formatRp(t.amount)}</td>
                    <td style="text-align:right"><span class="badge-sukses">${t.status}</span></td>
                </tr>`;
            }).join('');
        }
    }



   










// ==========================================
// ==========================================
      // 2. HALAMAN TAGIHAN
// ==========================================

    if (pageName === 'bayar-tagihan') {
        
        // ==========================================
        // 1. HANDLER MODAL PDAM
        // ==========================================
        const btnPdam = document.querySelector('.btn-pdam');
        if (btnPdam) {
            btnPdam.addEventListener('click', function() {
                const oldModal = document.getElementById('modalPdam');
                if (oldModal) oldModal.remove();

                fetch('modal/modal-pdam.html')
                    .then(response => response.text())
                    .then(htmlModal => {
                        document.body.insertAdjacentHTML('beforeend', htmlModal);
                        const modalElement = document.getElementById('modalPdam');
                        const pdamModalInstance = new bootstrap.Modal(modalElement);
                        pdamModalInstance.show();

                        initPencarianTagihan('pdam-nopel', 'pdam-detail-tagihan', 'pdam-nominal', 'pdam-metode', 'pdam-btn-submit', 'PDAM');
                        initMetodePembayaranListener('pdam-metode', 'pdam-instruksi-wrapper');
                        initFormPdamListener(pdamModalInstance);
                    })
                    .catch(err => console.error('Gagal memuat modal PDAM:', err));
            });
        }




        // ==========================================
        // 2. HANDLER MODAL LISTRIK PLN
        // ==========================================
        const btnPln = document.querySelector('.btn-pln');
        if (btnPln) {
            btnPln.addEventListener('click', function() {
                const oldModal = document.getElementById('modalPln');
                if (oldModal) oldModal.remove();

                fetch('modal/modal-pln.html')
                    .then(response => response.text())
                    .then(htmlModal => {
                        document.body.insertAdjacentHTML('beforeend', htmlModal);
                        const modalElement = document.getElementById('modalPln');
                        const plnModalInstance = new bootstrap.Modal(modalElement);
                        plnModalInstance.show();

                        initPencarianTagihan('pln-nopel', 'pln-detail-tagihan', 'pln-nominal', 'pln-metode', 'pln-btn-submit', 'PLN');
                        initMetodePembayaranListener('pln-metode', 'pln-instruksi-wrapper');
                        initFormPlnListener(plnModalInstance);
                    })
                    .catch(err => console.error('Gagal memuat modal PLN:', err));
            });
        }

        // ==========================================
        // 3. HANDLER MODAL INTERNET & WIFI
        // ==========================================
        const btnWifi = document.querySelector('.btn-wifi'); // Sesuaikan class button pemicu di file utama kamu
        if (btnWifi) {
            btnWifi.addEventListener('click', function() {
                const oldModal = document.getElementById('modalWifi');
                if (oldModal) oldModal.remove();

                fetch('modal/modal-wifi.html') // Sesuaikan path lokasi folder file html modal
                    .then(response => response.text())
                    .then(htmlModal => {
                        document.body.insertAdjacentHTML('beforeend', htmlModal);
                        const modalElement = document.getElementById('modalWifi');
                        const wifiModalInstance = new bootstrap.Modal(modalElement);
                        wifiModalInstance.show();

                        // Jalankan engine pencarian untuk tipe 'WIFI'
                        initPencarianTagihan('wifi-nopel', 'wifi-detail-tagihan', 'wifi-nominal', 'wifi-metode', 'wifi-btn-submit', 'WIFI');
                        initMetodePembayaranListener('wifi-metode', 'wifi-instruksi-wrapper');
                        initFormWifiListener(wifiModalInstance);
                    })
                    .catch(err => console.error('Gagal memuat modal Wi-Fi:', err));
            });
        }

        // ==========================================
        // 3. HANDLER MODAL pendidikan
        // ==========================================
        const btnEdu = document.querySelector('.btn-pendidikan'); 
        if (btnEdu) {
            btnEdu.addEventListener('click', function() {
                // Bersihkan instans modal lama jika ada duplikasi di DOM
                const oldModal = document.getElementById('modalPendidikan');
                if (oldModal) oldModal.remove();

                // Ambil file HTML modal pendidikan
                fetch('modal/modal-pendidikan.html')
                    .then(response => response.text())
                    .then(htmlModal => {
                        document.body.insertAdjacentHTML('beforeend', htmlModal);
                        const modalElement = document.getElementById('modalPendidikan');
                        const eduModalInstance = new bootstrap.Modal(modalElement);
                        eduModalInstance.show();

                        // Jalankan engine pencarian & dropdown otomatis yang sudah dibuat sebelumnya
                        initEnginePendidikan();
                        
                        // Aktifkan listener submit form dengan alert & loading di bawah ini
                        initFormEduListener(eduModalInstance);
                    })
                    .catch(err => console.error('Gagal memuat arsitektur modal pendidikan:', err));
            });
        }

        // ==========================================
        // 5. ENGINE SATU MODAL UNTUK MULTI PAYLATER
        // ==========================================
        const cardsPaylater = document.querySelectorAll('.btn-kredivo, .btn-akulaku'); // Sesuaikan class selector pada komponen card dashboard kamu
        cardsPaylater.forEach(card => {
            card.addEventListener('click', function() {
                // Deteksi provider berdasarkan class card yang diklik
                const provider = this.classList.contains('btn-kredivo') ? 'Kredivo' : 'Akulaku';

                const oldModal = document.getElementById('modalPaylater');
                if (oldModal) oldModal.remove();

                fetch('modal/modal-paylater.html')
                    .then(response => response.text())
                    .then(htmlModal => {
                        document.body.insertAdjacentHTML('beforeend', htmlModal);
                        const modalElement = document.getElementById('modalPaylater');
                        const paylaterModalInstance = new bootstrap.Modal(modalElement);
                        paylaterModalInstance.show();

                        initEnginePaylater(provider);
                        initFormPaylaterListener(paylaterModalInstance, provider);
                    })
                    .catch(err => console.error('Gagal memuat arsitektur modal paylater:', err));
            });
        });

// ==========================================
// 7. MULTI FINANCE ENGINE SYSTEM (Fetch & Render)
// ==========================================
const btnFinance = document.querySelector('.btn-finance'); 
if (btnFinance) {
    btnFinance.addEventListener('click', function() {
        
        // 1. Bersihkan modal lama jika ada agar tidak terjadi duplikasi/ganda
        const oldModal = document.getElementById('modalTokenListrik');
        if (oldModal) {
            const existingInstance = bootstrap.Modal.getInstance(oldModal);
            if (existingInstance) {
                existingInstance.hide();
            }
            oldModal.remove(); // Hapus elemen dari DOM
        }

        // 2. Ambil struktur arsitektur modal dari file eksternal
        fetch('modal/modal-token.html')
            .then(response => response.text())
            .then(htmlModal => {
                // Suntik HTML ke dalam body
                document.body.insertAdjacentHTML('beforeend', htmlModal);
                
                // Inisialisasi & Munculkan Modal Baru
                const modalElement = document.getElementById('modalTokenListrik');
                const finModalInstance = new bootstrap.Modal(modalElement);
                finModalInstance.show();

                // PANGGIL ENGINE PLN DI SINI tepat setelah elemennya eksis di DOM
                initEnginePLN(finModalInstance);
            })
            .catch(err => console.error('Gagal merender arsitektur modal token PLN:', err));
    });
}

// ==========================================
// PLN FORM INTERACTION ENGINE
// ==========================================
function initEnginePLN(modalInstance) {
    const plnNominal = document.getElementById('pln-nominal');
    const plnMeteran = document.getElementById('pln-meteran');
    const plnMetode = document.getElementById('pln-metode');
    const plnInvoiceContainer = document.getElementById('pln-invoice-container');
    const plnInstruksiWrapper = document.getElementById('pln-instruksi-wrapper');
    const plnBtnSubmit = document.getElementById('pln-btn-submit');
    const plnTotalRaw = document.getElementById('pln-total-raw');
    const formTokenPln = document.getElementById('form-token-pln');

    if (!formTokenPln) return; // Proteksi jika elemen gagal dimuat

    // Helper format mata uang Rupiah
    function formatRupiah(angka) {
        return 'Rp ' + parseInt(angka).toLocaleString('id-ID');
    }

    // Fungsi memperbarui rincian nominal di sisi kanan secara realtime
    function updateInvoice() {
        const nominalValue = plnNominal.value;
        const meteranValue = plnMeteran.value.trim();
        const metodeValue = plnMetode.value;

        // Tampilkan rincian jika nominal DAN nomor meteran sudah diisi
        if (nominalValue && meteranValue) {
            plnInstruksiWrapper.classList.add('d-none');
            plnInvoiceContainer.classList.remove('d-none');

            const biayaAdmin = 2500; // Simulasi biaya admin
            const totalBayar = parseInt(nominalValue) + biayaAdmin;

            plnTotalRaw.value = totalBayar; // Set nilai input hidden

            // Render struktur tabel rincian
            plnInvoiceContainer.innerHTML = `
                <div class="table-responsive">
                    <table class="table table-sm table-borderless small mb-0 text-dark">
                        <tr>
                            <td class="text-muted">Nomor Meter / ID</td>
                            <td class="fw-bold text-end">${meteranValue}</td>
                        </tr>
                        <tr>
                            <td class="text-muted">Nominal Token</td>
                            <td class="text-end fw-semibold">${formatRupiah(nominalValue)}</td>
                        </tr>
                        <tr>
                            <td class="text-muted">Biaya Admin</td>
                            <td class="text-end text-success fw-semibold">${formatRupiah(biayaAdmin)}</td>
                        </tr>
                        <tr>
                            <td colspan="2"><hr class="my-1"></td>
                        </tr>
                        <tr class="fs-6">
                            <td class="fw-bold text-dark">Total Bayar</td>
                            <td class="text-end fw-bold text-warning-emphasis">${formatRupiah(totalBayar)}</td>
                        </tr>
                    </table>
                </div>
            `;

            // Aktifkan tombol submit jika metode pembayaran juga telah dipilih
            if (metodeValue) {
                plnBtnSubmit.removeAttribute('disabled');
            } else {
                plnBtnSubmit.setAttribute('disabled', 'true');
            }

        } else {
            // Kembali ke instruksi awal jika data input belum lengkap
            plnInstruksiWrapper.classList.remove('d-none');
            plnInvoiceContainer.classList.add('d-none');
            plnBtnSubmit.setAttribute('disabled', 'true');
        }
    }

    // Daftarkan event listener pendeteksi perubahan input
    plnNominal.addEventListener('change', updateInvoice);
    plnMeteran.addEventListener('input', updateInvoice);
    plnMetode.addEventListener('change', updateInvoice);

    // Handle event submit form
    formTokenPln.addEventListener('submit', function (e) {
        e.preventDefault();

        // Konfigurasi SweetAlert2 Toast (Sudut Kanan Atas)
        const Toast = Swal.mixin({
            toast: true,
            position: 'top-end',
            showConfirmButton: false,
            timer: 3500,
            timerProgressBar: true,
            didOpen: (toast) => {
                toast.addEventListener('mouseenter', Swal.stopTimer)
                toast.addEventListener('mouseleave', Swal.resumeTimer)
            }
        });

        // Eksekusi Notifikasi Sukses
        Toast.fire({
            icon: 'success',
            title: 'Pembelian Berhasil!',
            text: `Token ${formatRupiah(plnNominal.value)} diproses untuk ID ${plnMeteran.value}.`
        });

        // Reset status form & tampilan rincian
        formTokenPln.reset();
        updateInvoice();
        
        // Tutup modal secara bersih
        if (modalInstance) {
            modalInstance.hide();
        }

        // Pembersihan paksa sisa backdrop hitam Bootstrap yang kadang tertinggal
        setTimeout(() => {
            const backdrop = document.querySelector('.modal-backdrop');
            if (backdrop) backdrop.remove();
            document.body.classList.remove('modal-open');
            document.body.style.removeProperty('padding-right');
        }, 400);
    });
}

        // ==========================================
        // 6. HANDLER MODAL BPJS KESEHATAN
        // ==========================================
        const btnBpjs = document.querySelector('.btn-bpjs'); // Pastikan tombol menu BPJS kamu memiliki kelas ini
        if (btnBpjs) {
            btnBpjs.addEventListener('click', function() {
                const oldModal = document.getElementById('modalBpjs');
                if (oldModal) oldModal.remove();

                fetch('modal/modal-bpjs.html')
                    .then(response => response.text())
                    .then(htmlModal => {
                        document.body.insertAdjacentHTML('beforeend', htmlModal);
                        const modalElement = document.getElementById('modalBpjs');
                        const bpjsModalInstance = new bootstrap.Modal(modalElement);
                        bpjsModalInstance.show();

                        initEngineBpjs();
                        initFormBpjsListener(bpjsModalInstance);
                    })
                    .catch(err => console.error('Gagal memuat arsitektur modal BPJS:', err));
            });
        }

       
        // ==========================================
        // ENGINE PENCARIAN LOCALSTORAGE (SUDH UPDATE NAMA)
        // ==========================================
        // ============================================================
        // ENGINE PENCARIAN TAGIHAN — Menggunakan billData dari data.js
        // ============================================================
        function initPencarianTagihan(idInput, idDetailContainer, idHiddenNominal, idMetodeSelect, idBtnSubmit, tipeLayanan) {
            const inputNopel    = document.getElementById(idInput);
            const container     = document.getElementById(idDetailContainer);
            const hiddenNominal = document.getElementById(idHiddenNominal);
            const selectMetode  = document.getElementById(idMetodeSelect);
            const btnSubmit     = document.getElementById(idBtnSubmit);

            if (!inputNopel) return;

            inputNopel.addEventListener('input', function () {
                const valueKetik = this.value.trim();

                // Cari dari billData (data.js) menggunakan helper findTagihan()
                const data = findTagihan(valueKetik, tipeLayanan);

                if (data) {
                    // Baris info tambahan (tariff/zone/package sesuai tipe)
                    let extraRow = '';
                    if (data.tariff)   extraRow = `<tr><td class="text-muted py-1">Golongan</td><td class="py-1 text-end fw-medium">${data.tariff}</td></tr>`;
                    if (data.zone)     extraRow = `<tr><td class="text-muted py-1">Wilayah</td><td class="py-1 text-end fw-medium">${data.zone}</td></tr>`;
                    if (data.package)  extraRow = `<tr><td class="text-muted py-1">Paket</td><td class="py-1 text-end fw-medium">${data.package}</td></tr>`;

                    container.innerHTML = `
                        <div class="table-responsive border rounded bg-white p-2">
                            <table class="table table-sm table-borderless mb-0" style="font-size:.85rem">
                                <tr><td class="text-muted py-1">ID Pelanggan</td><td class="fw-bold py-1 text-end">${data.id}</td></tr>
                                <tr><td class="text-muted py-1">Nama Pelanggan</td><td class="fw-bold text-dark py-1 text-end">${data.name}</td></tr>
                                <tr><td class="text-muted py-1">Alamat</td><td class="py-1 text-end text-secondary" style="font-size:.78rem">${data.address}</td></tr>
                                <tr><td class="text-muted py-1">Periode</td><td class="fw-semibold py-1 text-end">${data.period}</td></tr>
                                ${extraRow}
                                <tr><td class="text-muted py-1">Tagihan Pokok</td><td class="fw-semibold py-1 text-end">Rp ${data.amount.toLocaleString('id-ID')}</td></tr>
                                <tr><td class="text-muted py-1">Denda</td><td class="py-1 text-end ${data.penalty > 0 ? 'text-danger fw-semibold' : 'text-muted'}">${data.penalty > 0 ? 'Rp ' + data.penalty.toLocaleString('id-ID') : 'Tidak ada'}</td></tr>
                                <tr><td class="text-muted py-1">Jatuh Tempo</td><td class="text-danger py-1 text-end fw-semibold">${data.due_date}</td></tr>
                                <tr class="border-top"><td class="fw-bold text-dark pt-2">Total Bayar</td>
                                <td class="fw-bold pt-2 text-end" style="font-size:1rem;color:#0369a1">Rp ${data.total.toLocaleString('id-ID')}</td></tr>
                            </table>
                        </div>`;
                    container.classList.remove('d-none');
                    hiddenNominal.value = data.total;
                    selectMetode.removeAttribute('disabled');
                    btnSubmit.removeAttribute('disabled');
                } else {
                    container.innerHTML = `
                        <div class="alert alert-warning py-2 mb-0" style="font-size:.82rem">
                            <i class="bi bi-exclamation-triangle-fill me-1"></i>
                            Data pelanggan <strong>${valueKetik}</strong> tidak ditemukan.
                        </div>`;
                    container.classList.remove('d-none');
                    hiddenNominal.value = '';
                    selectMetode.setAttribute('disabled', 'true');
                    btnSubmit.setAttribute('disabled', 'true');
                }
            });
        }


// ENGINE PEMBELIAN PULSA & DATA BERBAGAI OPERATOR (DENGAN GENERATOR QRIS & VA)
function initEnginePaylater(operatorDefault = '') {
    const titleModal = document.getElementById('paylater-modal-title');
    const txtStatusHubung = document.getElementById('paylater-status-text');
    const selectJenisTagihan = document.getElementById('paylater-jenis-tagihan');
    const inputNominalView = document.getElementById('paylater-nominal-view');
    const inputNominalRaw = document.getElementById('paylater-nominal-raw');
    const selectMetode = document.getElementById('paylater-metode');
    const containerInvoice = document.getElementById('paylater-detail-invoice');
    const wrapperInstruksi = document.getElementById('paylater-instruksi-wrapper');
    const btnSubmit = document.getElementById('paylater-btn-submit');

    // Variabel bantuan untuk menyimpan produk yang sedang aktif dipilih
    let produkAktif = null;
    let namaOperatorAktif = "";

    // ============================================================
    // PREFIX DETECTION: auto-detect provider dari nomor HP (data.js)
    // ============================================================
    const inputNomorHp    = document.getElementById('paylater-nomor-hp');
    const providerBadge   = document.getElementById('paylater-provider-badge');
    const providerInfo    = document.getElementById('paylater-provider-info');
    const providerNameEl  = document.getElementById('paylater-provider-name');

    if (inputNomorHp) {
        inputNomorHp.addEventListener('input', function () {
            const val = this.value.replace(/\D/g, '');
            if (val.length >= 4) {
                const provider = detectProvider('0' + val.substring(1));
                if (provider) {
                    // Tampilkan badge dan info provider
                    providerBadge.innerHTML  = `<span style="color:#0369a1">${provider}</span>`;
                    providerInfo.style.display = 'block';
                    if (providerNameEl) providerNameEl.textContent = provider;
                    // Auto-filter dropdown ke operator yang sesuai jika ada
                    const options = selectJenisTagihan.querySelectorAll('option');
                    options.forEach(opt => {
                        if (opt.value && opt.text.toLowerCase().includes(provider.split(' ')[0].toLowerCase())) {
                            opt.selected = true;
                            selectJenisTagihan.dispatchEvent(new Event('change'));
                        }
                    });
                } else {
                    providerBadge.innerHTML  = '<i class="bi bi-phone text-secondary"></i>';
                    providerInfo.style.display = 'none';
                }
            } else {
                providerBadge.innerHTML  = '<i class="bi bi-phone text-secondary"></i>';
                providerInfo.style.display = 'none';
            }
        });
    }

    // MASTER DATA OPERATOR & PRODUK
    const dbOperator = {
        "Telkomsel": {
            "status": "Server Normal",
            "produk": [
                { id: "tms_p10", nama: "Pulsa Rp 10.000", harga: 11500, masa_aktif: "+30 Hari", kode: "TSEL10K" },
                { id: "tms_p50", nama: "Pulsa Rp 50.000", harga: 50500, masa_aktif: "+45 Hari", kode: "TSEL50K" },
                { id: "tms_d10", nama: "Internet 10 GB (Nasional)", harga: 35000, masa_aktif: "30 Hari", kode: "TSEL10GB" }
            ]
        },
        "Indosat": {
            "status": "Server Normal",
            "produk": [
                { id: "isat_p10", nama: "Pulsa Rp 10.000", harga: 11200, masa_aktif: "+15 Hari", kode: "ISAT10K" },
                { id: "isat_p25", nama: "Pulsa Rp 25.000", harga: 25300, masa_aktif: "+30 Hari", kode: "ISAT25K" },
                { id: "isat_d5", nama: "Freedom Internet 5 GB", harga: 27000, masa_aktif: "30 Hari", kode: "ISAT5GB" }
            ]
        },
        "XL Axiata": {
            "status": "Server Normal",
            "produk": [
                { id: "xl_p10", nama: "Pulsa Rp 10.000", harga: 11400, masa_aktif: "+15 Hari", kode: "XL10K" },
                { id: "xl_d12", nama: "Xtra Combo Flex 12 GB", harga: 42000, masa_aktif: "30 Hari", kode: "XL12GB" }
            ]
        }
    };

    // 1. Inisialisasi Tampilan Awal Modal
    titleModal.innerHTML = `<i class="bi bi-phone-vibrate me-2"></i>Pembelian Pulsa & Paket Data`;
    txtStatusHubung.innerText = "Sistem Pulsa Multi-Operator Siap";

    // 2. Suntik Data Produk ke Dropdown
    let opsiHtml = '<option value="" disabled selected>Pilih Operator & Produk...</option>';
    for (const [namaOperator, data] of Object.entries(dbOperator)) {
        opsiHtml += `<optgroup label="${namaOperator}">`;
        data.produk.forEach(p => {
            opsiHtml += `<option value="${p.id}" data-operator="${namaOperator}">${namaOperator} - ${p.nama}</option>`;
        });
        opsiHtml += `</optgroup>`;
    }
    selectJenisTagihan.innerHTML = opsiHtml;

    // Fungsi bantu untuk merender struk/invoice berdasarkan produk dan metode bayar
    function renderInvoice() {
        if (!produkAktif) return;

        // Hitung nominal + kode unik (misal ditambah angka acak 100-999 untuk VA/QRIS)
        const kodeUnik = 237; 
        const totalBayar = produkAktif.harga + kodeUnik;

        let htmlMetodeSpesifik = "";
        const metodeTerpilih = selectMetode.value;

        // Logika tampilan berdasarkan Metode Pembayaran yang dipilih user
        if (metodeTerpilih === "QRIS") {
            htmlMetodeSpesifik = `
                <div class="mt-3 p-2 bg-white border rounded text-center animate__animated animate__fadeIn">
                    <small class="text-muted d-block mb-1">Scan QRIS untuk membayar</small>
                    <img src="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=SimulasiBayarPulsaRp${totalBayar}" class="img-fluid my-2" alt="QRIS Code" style="max-height: 130px;">
                    <div class="fw-bold text-danger" style="font-size: 0.8rem;">Masa berlaku QRIS: 05:00 menit</div>
                </div>`;
        } else if (metodeTerpilih === "Virtual Account") {
            htmlMetodeSpesifik = `
                <div class="mt-3 p-3 bg-white border rounded animate__animated animate__fadeIn" style="font-size: 0.8rem;">
                    <div class="text-muted mb-1">Nomor Virtual Account (Mandiri/BCA)</div>
                    <div class="d-flex justify-content-between align-items-center bg-light p-2 rounded">
                        <code class="fs-6 fw-bold text-dark">883081234567890</code>
                        <span class="badge bg-secondary style="cursor:pointer;">Salin</span>
                    </div>
                    <small class="text-muted d-block mt-1">*Transfer tepat sesuai total biaya hingga 3 digit terakhir.</small>
                </div>`;
        } else if (metodeTerpilih === "Kasir") {
            htmlMetodeSpesifik = `
                <div class="mt-3 p-3 bg-white border rounded animate__animated animate__fadeIn" style="font-size: 0.8rem;">
                    <div class="text-muted mb-1">Kode Pembayaran Toko (Alfa/Indomaret)</div>
                    <div class="bg-light p-2 rounded text-center">
                        <span class="fs-5 fw-bold text-success tracking-wide">PULS-ALFA-9921</span>
                    </div>
                </div>`;
        }

        // Gabungkan seluruh template struk belanja ke panel kanan
        containerInvoice.innerHTML = `
            <div class="border rounded bg-white p-3 animate__animated animate__fadeIn" style="font-size: 0.85rem;">
                <div class="mb-2 pb-2 border-bottom">
                    <span class="badge bg-dark fw-mono mb-1">${produkAktif.kode}</span>
                    <div class="fw-bold text-dark fs-6">${produkAktif.nama}</div>
                </div>
                <div class="text-secondary" style="font-size: 0.82rem;">
                    <div class="d-flex justify-content-between mb-1"><span>Operator</span><span class="text-dark fw-medium">${namaOperatorAktif}</span></div>
                    <div class="d-flex justify-content-between mb-1"><span>Masa Aktif</span><span class="text-success fw-semibold">${produkAktif.masa_aktif}</span></div>
                    <div class="d-flex justify-content-between mb-1"><span>Harga Produk</span><span>Rp ${produkAktif.harga.toLocaleString('id-ID')}</span></div>
                    <div class="d-flex justify-content-between mb-1"><span>Kode Unik / Admin</span><span class="text-muted">+Rp ${kodeUnik}</span></div>
                    <hr class="my-2">
                    <div class="d-flex justify-content-between pt-1">
                        <span class="fw-bold text-dark">Total Pembayaran</span>
                        <span class="fw-bold text-primary fs-5">Rp ${totalBayar.toLocaleString('id-ID')}</span>
                    </div>
                </div>
                ${htmlMetodeSpesifik}
            </div>`;
        
        containerInvoice.classList.remove('d-none');
        if(wrapperInstruksi) wrapperInstruksi.classList.add('d-none');
    }

    // 3. Event Listener Utama 1: Ketika Produk Dropdown Diganti
    selectJenisTagihan.onchange = function() {
        const idTerpilih = this.value;
        const opsiTerpilih = this.options[this.selectedIndex];
        namaOperatorAktif = opsiTerpilih.getAttribute('data-operator');
        
        produkAktif = dbOperator[namaOperatorAktif].produk.find(p => p.id === idTerpilih);

        if (produkAktif) {
            inputNominalView.value = produkAktif.harga.toLocaleString('id-ID');
            inputNominalRaw.value = produkAktif.harga;

            // Buka gembok pilihan metode pembayaran
            selectMetode.removeAttribute('disabled');
            btnSubmit.removeAttribute('disabled');

            // Render ulang invoice dasar
            renderInvoice();
        }
    };

    // 4. Event Listener Utama 2: Ketika Metode Pembayaran Diganti (QRIS/VA muncul)
    selectMetode.onchange = function() {
        // Panggil fungsi render invoice agar QR atau nomor VA ikut keluar di sebelah kanan
        renderInvoice();
    };
}
        

        // LISTENER SUBMIT FORM DENGAN LOADING & NOTIFIKASI MODERN SEPERTI PDAM
        function initFormBpjsListener(modalInstance) {
            const formBpjs = document.getElementById('form-bpjs');
            if (formBpjs) {
                formBpjs.addEventListener('submit', (e) => {
                    e.preventDefault();
                    
                    const nopes = document.getElementById('bpjs-nopes').value;
                    const nominal = parseInt(document.getElementById('bpjs-nominal-raw').value) || 0;
                    const metode = document.getElementById('bpjs-metode').value;

                    // 1. Tampilan Efek Loading Berputar Minimalis
                   // 1. Tampilkan Loading Center (Agar pengguna tahu data sedang divalidasi)
                    Swal.fire({
                        title: 'Memproses Pembayaran',
                        html: '<span class="text-secondary" style="font-size: 0.85rem;">Sinkronisasi data iuran PLN sedang divalidasi oleh sistem finansial...</span>',
                        allowOutsideClick: false,
                        showConfirmButton: false,
                        padding: '2rem',
                        customClass: { popup: 'rounded-4 shadow border-0', title: 'fw-bold fs-5 text-dark mb-2' },
                        didOpen: () => { Swal.showLoading(); }
                    });

                    setTimeout(() => {
                        modalInstance.hide();
                        
                        // Fungsi pembersihan backdrop bawaan Anda jika ada
                        if (typeof cleanModalBackdrop === "function") {
                            cleanModalBackdrop();
                        } else {
                            const backdrop = document.querySelector('.modal-backdrop');
                            if (backdrop) backdrop.remove();
                            document.body.classList.remove('modal-open');
                            document.body.style.removeProperty('padding-right');
                        }

                        // Catat Transaksi Ke Mutasi Rekening Lokal
                        if (typeof addTransaction === "function") {
                            addTransaction({
                                date: new Date().toLocaleString('id-ID'),
                                id: 'PLN' + Date.now().toString().slice(-5),
                                service: 'Token Listrik (PLN)',
                                target: plnMeteran.value,
                                amount: parseInt(plnTotalRaw.value),
                                type: 'debit',
                                status: 'Sukses'
                            });
                        }

                        // 2. Tampilan Toast Sukses di Sudut Kanan Atas
                        const Toast = Swal.mixin({
                            toast: true,
                            position: 'top-end',
                            showConfirmButton: false,
                            timer: 3500,
                            timerProgressBar: true,
                            didOpen: (toast) => {
                                toast.addEventListener('mouseenter', Swal.stopTimer);
                                toast.addEventListener('mouseleave', Swal.resumeTimer);
                            }
                        });

                        Toast.fire({
                            icon: 'success',
                            title: 'Pembayaran Berhasil',
                            html: `<div class="text-secondary" style="font-size: 0.825rem; text-align: left;">Token sebesar <b>${formatRupiah(plnNominal.value)}</b> sukses didebet via <b>${plnMetode.value}</b> untuk ID <b>${plnMeteran.value}</b>.</div>`
                        });

                        // Jalankan redirect halaman jika fungsi loadPage tersedia
                        if (typeof loadPage === "function") {
                            setTimeout(() => {
                                loadPage('bayar-tagihan');
                            }, 1500); // Memberikan jeda sedikit agar toast sempat terbaca sebelum pindah halaman
                        }

                        // Reset status form & rincian kanan
                        formTokenPln.reset();
                        updateInvoice();

                    }, 2000);
                });
            }
        }

        // LISTENER SUBMIT FORM DENGAN LOADING & NOTIFIKASI MODERN
        function initFormPaylaterListener(modalInstance, providerName) {
            const formPaylater = document.getElementById('form-paylater');
            if (formPaylater) {
                formPaylater.addEventListener('submit', (e) => {
                    e.preventDefault();
                    
                    const jenis = document.getElementById('paylater-jenis-tagihan');
                    const teksJenis = jenis.options[jenis.selectedIndex].text;
                    const nominal = parseInt(document.getElementById('paylater-nominal-raw').value) || 0;
                    const metode = document.getElementById('paylater-metode').value;

                    // 1. Efek Loading Berputar 2 Detik
// 1. Tampilkan Loading Center (Proses Verifikasi Limit)
Swal.fire({
    title: 'Memverifikasi Limit',
    html: `<span class="text-secondary" style="font-size: 0.85rem;">Sinkronisasi data tagihan ${providerName} sedang divalidasi...</span>`,
    allowOutsideClick: false,
    showConfirmButton: false,
    padding: '2rem',
    customClass: { popup: 'rounded-4 shadow border-0', title: 'fw-bold fs-5 text-dark mb-2' },
    didOpen: () => { Swal.showLoading(); }
});

setTimeout(() => {
    modalInstance.hide();
    
    if (typeof cleanModalBackdrop === "function") {
        cleanModalBackdrop();
    } else {
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) backdrop.remove();
        document.body.classList.remove('modal-open');
        document.body.style.removeProperty('padding-right');
    }

    // Catat Transaksi
    if (typeof addTransaction === "function") {
        addTransaction({
            date: new Date().toLocaleString('id-ID'),
            id: 'PAY' + Date.now().toString().slice(-5),
            service: `${providerName} (${teksJenis})`,
            target: '-',
            amount: nominal,
            type: 'debit',
            status: 'Sukses'
        });
    }

    // 2. Tampilan Toast Sukses Berada di Pojok Kanan Atas
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3500,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });

    Toast.fire({
        icon: 'success',
        title: 'Pelunasan Berhasil',
        html: `<div class="text-secondary" style="font-size: 0.825rem; text-align: left;">Tagihan akun <b>${providerName}</b> (${teksJenis}) sebesar <b>Rp ${nominal.toLocaleString('id-ID')}</b> dinyatakan lunas via <b>${metode}</b>.</div>`
    });

    // Otomatis redirect halaman jika fungsi loadPage tersedia
    if (typeof loadPage === "function") {
        setTimeout(() => {
            loadPage('bayar-tagihan');
        }, 1500); // Memberi jeda waktu agar Toast sempat terbaca sebelum pindah halaman
    }

}, 2000);
                });
            }
        }

        // Kontrol Tampilan Instruksi Metode Pembayaran Dinamis
        function initMetodePembayaranListener(idMetodeSelect, idWrapper) {
            const selectMetode = document.getElementById(idMetodeSelect);
            const wrapper = document.getElementById(idWrapper);

            if (selectMetode && wrapper) {
                selectMetode.addEventListener('change', function() {
                    const metode = this.value;
                    let htmlContent = '';

                    if (metode === 'Virtual Account') {
                        const randomVA = '88012' + Math.floor(10000000 + Math.random() * 90000000);
                        htmlContent = `
                            <div class="p-3 bg-light rounded border border-info border-opacity-25">
                                <small class="text-muted d-block mb-1 fw-medium">Nomor Virtual Account</small>
                                <span class="fs-5 fw-bold text-info tracking-wide d-block mb-1">${randomVA}</span>
                                <small class="text-xs text-muted"><i class="bi bi-info-circle me-1"></i>Salin nomor di atas untuk transfer bank.</small>
                            </div>`;
                    } else if (metode === 'QRIS') {
                        htmlContent = `
                            <div class="p-3 bg-light rounded text-center border border-primary border-opacity-25">
                                <small class="text-muted d-block mb-2 fw-medium">Pindai Kode QRIS</small>
                                <div class="bg-white p-3 d-inline-block rounded border shadow-sm mb-2"><i class="bi bi-qr-code text-dark" style="font-size: 4.5rem;"></i></div>
                                <small class="text-xs text-muted d-block">Mendukung GoPay, OVO, Dana, LinkAja, & M-Banking</small>
                            </div>`;
                    } else if (metode === 'Kasir') {
                        const randomKodeKasir = 'TRX-' + Math.floor(100000 + Math.random() * 900000);
                        htmlContent = `
                            <div class="p-3 bg-light rounded border border-warning border-opacity-25">
                                <small class="text-muted d-block mb-1 fw-medium">Lokasi Gerai Kasir</small>
                                <span class="fw-bold text-dark d-block mb-2">Alfamart / Indomaret Terdekat</span>
                                <small class="text-muted d-block mb-1 fw-medium">Kode Pembayaran</small>
                                <span class="fs-5 fw-bold text-warning tracking-wide d-block">${randomKodeKasir}</span>
                            </div>`;
                    }
                    wrapper.innerHTML = htmlContent;
                });
            }
        }

        function cleanModalBackdrop() {
            setTimeout(() => {
                const backdrop = document.querySelector('.modal-backdrop');
                if (backdrop) backdrop.remove();
                document.body.classList.remove('modal-open');
                document.body.style.overflow = '';
                document.body.style.paddingRight = '';
            }, 150);
        }

        // Listener Submit Form PDAM (Modern & Font Lebih Kecil)
        function initFormPdamListener(modalInstance) {
            const formPdam = document.getElementById('form-pdam');
            if (formPdam) {
                formPdam.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const wilayah = document.getElementById('pdam-wilayah').value;
                    const nopel = document.getElementById('pdam-nopel').value;
                    const nominal = parseInt(document.getElementById('pdam-nominal').value);
                    const metode = document.getElementById('pdam-metode').value;

// 1. Tampilan Loading Modern
Swal.fire({
    title: 'Memproses Pembayaran',
    html: '<span class="text-secondary" style="font-size: 0.85rem;">Mohon tunggu sebentar, transaksi sedang dicek oleh sistem...</span>',
    allowOutsideClick: false,
    showConfirmButton: false, // Menghilangkan tombol ok saat loading
    padding: '2rem',
    customClass: {
        popup: 'rounded-4 shadow border-0',
        title: 'fw-bold fs-5 text-dark mb-2' // fs-5 membuat judul lebih kecil & proporsional
    },
    didOpen: () => {
        Swal.showLoading();
    }
});

// Simulasi delay 2 detik
setTimeout(() => {
    modalInstance.hide();
    
    if (typeof cleanModalBackdrop === "function") {
        cleanModalBackdrop();
    } else {
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) backdrop.remove();
        document.body.classList.remove('modal-open');
        document.body.style.removeProperty('padding-right');
    }

    // Catat Transaksi
    if (typeof addTransaction === "function") {
        addTransaction({
            date: new Date().toLocaleString('id-ID'),
            id: 'PAM' + Date.now().toString().slice(-5),
            service: `PDAM (${wilayah})`,
            target: nopel,
            amount: nominal,
            type: 'debit',
            status: 'Sukses'
        });
    }

    // 2. TAMPILAN TOAST SUKSES DI POJOK KANAN ATAS
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3500,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });

    Toast.fire({
        icon: 'success',
        title: 'Pembayaran Berhasil',
        html: `<div class="text-secondary" style="font-size: 0.825rem; text-align: left;">Tagihan air <b>${wilayah}</b> sebesar <b>Rp ${nominal.toLocaleString('id-ID')}</b> sukses diproses via <b>${metode}</b>.</div>`
    });

    // Otomatis redirect halaman jika fungsi loadPage tersedia
    if (typeof loadPage === "function") {
        setTimeout(() => {
            loadPage('bayar-tagihan');
        }, 1500); // Memberikan jeda agar Toast sempat terbaca sebelum halaman berpindah
    }

}, 2000);
                });
            }
        }

        // Listener Submit Form PLN (Modern & Font Lebih Kecil)
        function initFormPlnListener(modalInstance) {
            const formPln = document.getElementById('form-pln');
            if (formPln) {
                formPln.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const jenis = document.getElementById('pln-jenis').value;
                    const nopel = document.getElementById('pln-nopel').value;
                    const nominal = parseInt(document.getElementById('pln-nominal').value);
                    const metode = document.getElementById('pln-metode').value;

                // 1. Tampilan Loading Modern
Swal.fire({
    title: 'Memproses Transaksi',
    html: '<span class="text-secondary" style="font-size: 0.85rem;">Permintaan Anda sedang diproses oleh sistem keamanan...</span>',
    allowOutsideClick: false,
    showConfirmButton: false,
    padding: '2rem',
    customClass: {
        popup: 'rounded-4 shadow border-0',
        title: 'fw-bold fs-5 text-dark mb-2'
    },
    didOpen: () => {
        Swal.showLoading(); 
    }
});

// Simulasi delay 2 detik
setTimeout(() => {
    modalInstance.hide();
    
    if (typeof cleanModalBackdrop === "function") {
        cleanModalBackdrop();
    } else {
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) backdrop.remove();
        document.body.classList.remove('modal-open');
        document.body.style.removeProperty('padding-right');
    }

    // Catat transaksi ke mutasi lokal
    if (typeof addTransaction === "function") {
        addTransaction({
            date: new Date().toLocaleString('id-ID'),
            id: 'PLN' + Date.now().toString().slice(-5), // ID generator bawaan Anda
            service: jenis,
            target: nopel,
            amount: nominal,
            type: 'debit',
            status: 'Sukses'
        });
    }

    // 2. TAMPILAN TOAST SUKSES DI POJOK KANAN ATAS
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3500,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });

    Toast.fire({
        icon: 'success',
        title: 'Transaksi Berhasil',
        html: `<div class="text-secondary" style="font-size: 0.825rem; text-align: left;">Pembayaran <b>${jenis}</b> sebesar <b>Rp ${nominal.toLocaleString('id-ID')}</b> via <b>${metode}</b> sukses diproses.</div>`
    });

    // Redirect halaman otomatis jika fungsi loadPage tersedia
    if (typeof loadPage === "function") {
        setTimeout(() => {
            loadPage('bayar-tagihan');
        }, 1500); // Jeda transisi agar pesan Toast sempat terbaca
    }

}, 2000);
                });
            }
        }

        // Listener Submit Form Wi-Fi (Modern & Efek Loading 2 Detik)
        function initFormWifiListener(modalInstance) {
            const formWifi = document.getElementById('form-wifi');
            if (formWifi) {
                formWifi.addEventListener('submit', (e) => {
                    e.preventDefault();
                    const provider = document.getElementById('wifi-provider').value;
                    const nopel = document.getElementById('wifi-nopel').value;
                    const nominal = parseInt(document.getElementById('wifi-nominal').value);
                    const metode = document.getElementById('wifi-metode').value;

// Tampilan Loading Minimalis Modern
Swal.fire({
    title: 'Memproses Pembayaran',
    html: '<span class="text-secondary" style="font-size: 0.85rem;">Mohon tunggu sebentar, enkripsi transaksi wifi sedang diproses...</span>',
    allowOutsideClick: false,
    showConfirmButton: false,
    padding: '2rem',
    customClass: {
        popup: 'rounded-4 shadow border-0',
        title: 'fw-bold fs-5 text-dark mb-2'
    },
    didOpen: () => {
        Swal.showLoading();
    }
});

// Penundaan Transaksi 2 Detik
setTimeout(() => {
    modalInstance.hide();
    
    if (typeof cleanModalBackdrop === "function") {
        cleanModalBackdrop();
    } else {
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) backdrop.remove();
        document.body.classList.remove('modal-open');
        document.body.style.removeProperty('padding-right');
    }

    // Catat transaksi ke mutasi lokal
    if (typeof addTransaction === "function") {
        addTransaction({
            date: new Date().toLocaleString('id-ID'),
            id: 'NET' + Date.now().toString().slice(-5),
            service: provider,
            target: nopel,
            amount: nominal,
            type: 'debit',
            status: 'Sukses'
        });
    }

    // TAMPILAN TOAST SUKSES DI POJOK KANAN ATAS
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3500,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });

    Toast.fire({
        icon: 'success',
        title: 'Pembayaran Berhasil',
        html: `<div class="text-secondary" style="font-size: 0.825rem; text-align: left;">Tagihan internet <b>${provider}</b> sebesar <b>Rp ${nominal.toLocaleString('id-ID')}</b> sukses diproses via <b>${metode}</b>.</div>`
    });

    // Pindah halaman otomatis setelah toast muncul
    if (typeof loadPage === "function") {
        setTimeout(() => {
            loadPage('bayar-tagihan');
        }, 1500); // Jeda singkat agar user sempat membaca info toast sebelum halaman berganti
    }

}, 2000);
                });
            }
        }

        // Listener Submit Form Pendidikan (Efek Loading 2 Detik & Alert Sukses Modern)
        function initFormEduListener(modalInstance) {
            const formEdu = document.getElementById('form-pendidikan');
            if (formEdu) {
                formEdu.addEventListener('submit', (e) => {
                    e.preventDefault();
                    
                    const institusi = document.getElementById('edu-institusi').value;
                    const nim = document.getElementById('edu-nim').value;
                    const itemBayar = document.getElementById('edu-item-bayar');
                    const teksItemBayar = itemBayar.options[itemBayar.selectedIndex].text;
                    const nominal = parseInt(document.getElementById('edu-nominal-fix').value) || 0;
                    const metode = document.getElementById('edu-metode').value;

       // 1. TAMPILAN LOADING BERPUTAR (SPINNER)
Swal.fire({
    title: 'Memproses Pembayaran',
    html: '<span class="text-secondary" style="font-size: 0.85rem;">Menghubungkan ke gateway akademis institusi, mohon tunggu...</span>',
    allowOutsideClick: false,
    showConfirmButton: false, // Menyembunyikan tombol OK agar fokus loading
    padding: '2rem',
    customClass: {
        popup: 'rounded-4 shadow border-0',
        title: 'fw-bold fs-5 text-dark mb-2'
    },
    didOpen: () => {
        Swal.showLoading(); // Memanggil spinner internal SweetAlert2
    }
});

// 2. EFEK DELAY SIMULASI TRANSKASI 2 DETIK (2000 ms)
setTimeout(() => {
    // Sembunyikan modal Bootstrap & bersihkan backdrop gelap di belakangnya
    modalInstance.hide();
    
    if (typeof cleanModalBackdrop === "function") {
        cleanModalBackdrop();
    } else {
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) backdrop.remove();
        document.body.classList.remove('modal-open');
        document.body.style.removeProperty('padding-right');
    }

    // Catat transaksi ke sistem mutasi lokal dashboard
    if (typeof addTransaction === "function") {
        addTransaction({
            date: new Date().toLocaleString('id-ID'),
            id: 'EDU' + Date.now().toString().slice(-5),
            service: `${institusi} - ${teksItemBayar.split(' - ')[0]}`,
            target: nim,
            amount: nominal,
            type: 'debit',
            status: 'Sukses'
        });
    }

    // 3. TAMPILAN TOAST NOTIFIKASI SUKSES (DIPINDAH KE POJOK KANAN ATAS)
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3500,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });

    Toast.fire({
        icon: 'success',
        title: 'Pembayaran Berhasil',
        html: `<div class="text-secondary" style="font-size: 0.825rem; text-align: left;">Dana pendidikan untuk mahasiswa <b>NIM ${nim}</b> sebesar <b>Rp ${nominal.toLocaleString('id-ID')}</b> sukses disalurkan ke <b>${institusi}</b> melalui skema <b>${metode}</b>.</div>`
    });

    // Refresh komponen halaman data tagihan setelah toast muncul
    if (typeof loadPage === "function") {
        setTimeout(() => {
            loadPage('bayar-tagihan');
        }, 1500); // Jeda singkat agar user sempat membaca Toast sebelum halaman berpindah
    }

}, 2000);
                });
            }
        }

    //    listener multi finance
        function initEngineFinance() {
            const selectProvider = document.getElementById('fin-provider');
            const inputKontrak = document.getElementById('fin-kontrak');
            const selectMetode = document.getElementById('fin-metode');
            const containerInvoice = document.getElementById('fin-detail-invoice');
            const wrapperInstruksi = document.getElementById('fin-instruksi-wrapper');
            const btnSubmit = document.getElementById('fin-btn-submit');
            const inputNominalRaw = document.getElementById('fin-nominal-raw');

            // Aktifkan kolom input kontrak hanya jika provider leasing sudah dipilih
            selectProvider.addEventListener('change', function() {
                inputKontrak.removeAttribute('disabled');
                inputKontrak.value = '';
                jalankanPencarianFinance();
            });

            inputKontrak.addEventListener('input', jalankanPencarianFinance);

            function jalankanPencarianFinance() {
                const provValue = selectProvider.value;
                const kontrakValue = inputKontrak.value.trim();
                const dbFinance = JSON.parse(localStorage.getItem('data_finance')) || [];

                // Cari data yang cocok antara ID Kontrak DAN Perusahaan Leasingnya
                const dataCicilan = dbFinance.find(f => f.no_kontrak === kontrakValue && f.provider === provValue);

                if (dataCicilan) {
                    inputNominalRaw.value = dataCicilan.nominal;
                    selectMetode.removeAttribute('disabled');
                    btnSubmit.removeAttribute('disabled');

                    containerInvoice.innerHTML = `
                        <div class="border rounded bg-white p-3 animate__animated animate__fadeIn" style="font-size: 0.85rem;">
                            <div class="mb-2 pb-2 border-bottom">
                                <span class="badge bg-warning text-dark fw-mono mb-1">${dataCicilan.kode_tagihan}</span>
                                <div class="fw-bold text-dark fs-6">${dataCicilan.provider}</div>
                            </div>
                            <div class="text-secondary" style="font-size: 0.82rem;">
                                <div class="d-flex justify-content-between mb-1"><span>Nama Konsumen</span><span class="text-dark fw-semibold">${dataCicilan.nama_konsumen}</span></div>
                                <div class="d-flex justify-content-between mb-1"><span>Objek / Unit</span><span class="text-dark fw-medium">${dataCicilan.unit}</span></div>
                                <div class="d-flex justify-content-between mb-1"><span>Tenor Angsuran</span><span class="text-dark fw-medium">Bulan ke-${dataCicilan.angsuran_ke}</span></div>
                                <hr class="my-2">
                                <div class="d-flex justify-content-between pt-1"><span class="fw-bold text-dark">Tagihan Bulan Ini</span><span class="fw-bold text-warning fs-5 text-dark">Rp ${dataCicilan.nominal.toLocaleString('id-ID')}</span></div>
                            </div>
                        </div>`;
                    containerInvoice.classList.remove('d-none');
                } else {
                    if (kontrakValue.length > 0) {
                        containerInvoice.innerHTML = `<div class="alert alert-warning py-2 text-xs mb-0"><i class="bi bi-exclamation-triangle-fill me-1"></i> Data kontrak tidak ditemukan pada penyedia finance ini.</div>`;
                        containerInvoice.classList.remove('d-none');
                    } else {
                        containerInvoice.classList.add('d-none');
                    }
                    selectMetode.setAttribute('disabled', 'true');
                    btnSubmit.setAttribute('disabled', 'true');
                    wrapperInstruksi.innerHTML = `<p class="text-muted small m-0">Silakan pilih penyedia finance dan masukkan nomor kontrak angsuran Anda.</p>`;
                }
            }

            // Handler instruksi generator kode bayar unik di kanan bawah
            selectMetode.addEventListener('change', function() {
                const metode = this.value;
                let htmlContent = '';
                if (metode === 'Virtual Account') {
                    htmlContent = `<div class="p-3 bg-white rounded border border-info border-opacity-25 text-start animate__animated animate__fadeIn" style="font-size: 0.85rem;"><small class="text-muted d-block mb-1">Nomor Virtual Account</small><span class="fs-6 fw-bold text-info tracking-wide d-block">88521${inputKontrak.value.slice(-6)}</span></div>`;
                } else if (metode === 'QRIS') {
                    htmlContent = `<div class="p-2 bg-white rounded border border-primary border-opacity-25 text-center animate__animated animate__fadeIn"><div class="bg-white p-2 d-inline-block rounded border mb-1"><i class="bi bi-qr-code text-dark" style="font-size: 3rem;"></i></div><small class="text-xs text-muted d-block">Pindai QRIS Merchant Multi Finance</small></div>`;
                } else if (metode === 'Kasir') {
                    htmlContent = `<div class="p-3 bg-white rounded border border-warning border-opacity-25 text-start animate__animated animate__fadeIn" style="font-size: 0.85rem;"><small class="text-muted d-block mb-1">Kode Bayar Retail Gerai</small><span class="fs-6 fw-bold text-warning tracking-wide d-block">LEAS-${inputKontrak.value.slice(-6)}</span></div>`;
                }
                wrapperInstruksi.innerHTML = htmlContent;
            });
        }

        function initFormFinanceListener(modalInstance) {
            const formFin = document.getElementById('form-finance');
            if (formFin) {
                formFin.addEventListener('submit', (e) => {
                    e.preventDefault();
                    
                    const provider = document.getElementById('fin-provider').value;
                    const kontrak = document.getElementById('fin-kontrak').value;
                    const nominal = parseInt(document.getElementById('fin-nominal-raw').value) || 0;
                    const metode = document.getElementById('fin-metode').value;

                    // Loader SweetAlert 2 Detik
// 1. Tampilkan Loading Center (Proses Mencocokkan Data Angsuran)
Swal.fire({
    title: 'Mencocokkan Data Angsuran',
    html: `<span class="text-secondary" style="font-size: 0.85rem;">Sedang mendaftarkan setoran kredit ke sistem internal ${provider}, harap tunggu...</span>`,
    allowOutsideClick: false,
    showConfirmButton: false,
    padding: '2rem',
    customClass: { popup: 'rounded-4 shadow border-0', title: 'fw-bold fs-5 text-dark mb-2' },
    didOpen: () => { Swal.showLoading(); }
});

setTimeout(() => {
    modalInstance.hide();
    
    if (typeof cleanModalBackdrop === "function") {
        cleanModalBackdrop();
    } else {
        const backdrop = document.querySelector('.modal-backdrop');
        if (backdrop) backdrop.remove();
        document.body.classList.remove('modal-open');
        document.body.style.removeProperty('padding-right');
    }

    // Catat Transaksi Ke Mutasi Rekening Lokal
    if (typeof addTransaction === "function") {
        addTransaction({
            date: new Date().toLocaleString('id-ID'),
            id: 'FIN' + Date.now().toString().slice(-5),
            service: provider,
            target: kontrak,
            amount: nominal,
            type: 'debit',
            status: 'Sukses'
        });
    }

    // 2. Tampilan Toast Sukses di Sudut Kanan Atas
    const Toast = Swal.mixin({
        toast: true,
        position: 'top-end',
        showConfirmButton: false,
        timer: 3500,
        timerProgressBar: true,
        didOpen: (toast) => {
            toast.addEventListener('mouseenter', Swal.stopTimer);
            toast.addEventListener('mouseleave', Swal.resumeTimer);
        }
    });

    Toast.fire({
        icon: 'success',
        title: 'Setoran Angsuran Sukses',
        html: `<div class="text-secondary" style="font-size: 0.825rem; text-align: left;">Pembayaran cicilan berkala pada <b>${provider}</b> senilai <b>Rp ${nominal.toLocaleString('id-ID')}</b> via <b>${metode}</b> berhasil diproses.</div>`
    });

    // Otomatis redirect halaman jika fungsi loadPage tersedia
    if (typeof loadPage === "function") {
        setTimeout(() => {
            loadPage('bayar-tagihan');
        }, 1500); // Jeda waktu singkat agar Toast sempat terbaca sebelum refresh/pindah halaman
    }

}, 2000);
                });
            }
        }


        // Logika Tombol QRIS Halaman Utama
        // const btnQr = document.getElementById('btn-qr-scan');
        // if (btnQr) {
        //     btnQr.addEventListener('click', function() {
        //         alert('Fitur Kamera QR Code Scanner Simulasi Berhasil Dibuka!');
        //     });
        // }
    }












// ==========================================
// ==========================================
      // 3. HALAMAN TOP UP
// ==========================================

    if (pageName === 'top-up') {
        document.getElementById('form-topup').addEventListener('submit', (e) => {
            e.preventDefault();
            const jenis = document.getElementById('topup-jenis').value;
            const tujuan = document.getElementById('topup-tujuan').value;
            const selectedRadio = document.querySelector('input[name="topup-nom"]:checked');
            
            if(!selectedRadio) return alert('Pilih nominal!');
            const nominal = parseInt(selectedRadio.value);

            if (nominal > currentSaldo) return alert('Saldo tidak mencukupi!');

            updateSaldo(currentSaldo - nominal);
            addTransaction({
                date: new Date().toLocaleString('id-ID'),
                id: 'TRX' + Date.now().toString().slice(-6),
                service: `TopUp ${jenis}`,
                target: tujuan,
                amount: nominal,
                type: 'debit',
                status: 'Sukses'
            });
            alert(`Top up ${jenis} sukses!`);
            loadPage('top-up');
        });
    }











// ==========================================
// ==========================================
      // 4. HALAMAN PEMBELIAN PULSA DAN LISTRIK
// ==========================================

    if (pageName === 'pulsa-listrik') {
        document.getElementById('form-pulsalistrik').addEventListener('submit', (e) => {
            e.preventDefault();
            const jenis = document.getElementById('pl-jenis').value;
            const tujuan = document.getElementById('pl-tujuan').value;
            const nominal = parseInt(document.getElementById('pl-nominal').value);

            if (nominal > currentSaldo) return alert('Saldo tidak mencukupi!');

            updateSaldo(currentSaldo - nominal);
            addTransaction({
                date: new Date().toLocaleString('id-ID'),
                id: 'TRX' + Date.now().toString().slice(-6),
                service: jenis,
                target: tujuan,
                amount: nominal,
                type: 'debit',
                status: 'Sukses'
            });
            alert(`Pembelian ${jenis} berhasil diproses!`);
            loadPage('pulsa-listrik');
        });
    }










// ==========================================
// ==========================================
      // 5. HALAMAN RIWAYAT TRANSAKSI
// ==========================================

    if (pageName === 'riwayat') {
        const tbody = document.getElementById('riwayat-table-body');
        const trxs = getTransactions();

        function getServiceIcon(service) {
            const s = (service || '').toLowerCase();
            if (s.includes('pdam') || s.includes('air')) return { icon: 'bi-droplet-half', bg: '#eff6ff', color: '#3b82f6' };
            if (s.includes('pln') || s.includes('listrik') || s.includes('token')) return { icon: 'bi-lightning-charge-fill', bg: '#fefce8', color: '#ca8a04' };
            if (s.includes('wifi') || s.includes('internet') || s.includes('net')) return { icon: 'bi-wifi', bg: '#f0fdf4', color: '#16a34a' };
            if (s.includes('edu') || s.includes('spp') || s.includes('kuliah') || s.includes('pamulang')) return { icon: 'bi-mortarboard-fill', bg: '#fdf4ff', color: '#9333ea' };
            if (s.includes('telkomsel') || s.includes('indosat') || s.includes('xl') || s.includes('pulsa')) return { icon: 'bi-phone-fill', bg: '#fff0f0', color: '#dc2626' };
            if (s.includes('topup') || s.includes('dana') || s.includes('ovo')) return { icon: 'bi-wallet2', bg: '#ecfdf5', color: '#059669' };
            return { icon: 'bi-receipt', bg: '#f1f5f9', color: '#64748b' };
        }

        if (trxs.length === 0) {
            tbody.innerHTML = `<tr><td colspan="6"><div class="empty-state"><i class="bi bi-inbox"></i><p>Belum ada riwayat transaksi.</p></div></td></tr>`;
        } else {
            tbody.innerHTML = trxs.map(t => {
                const ic = getServiceIcon(t.service);
                return `<tr>
                    <td style="font-size:.78rem;color:#94a3b8;white-space:nowrap">${t.date}</td>
                    <td class="trx-id"><code>${t.id}</code></td>
                    <td>
                        <div style="display:flex;align-items:center;gap:10px">
                            <span style="width:32px;height:32px;border-radius:9px;background:${ic.bg};display:inline-flex;align-items:center;justify-content:center;flex-shrink:0">
                                <i class="bi ${ic.icon}" style="color:${ic.color};font-size:.85rem"></i>
                            </span>
                            <span class="trx-service">${t.service}</span>
                        </div>
                    </td>
                    <td style="font-size:.82rem;color:#64748b">${t.target || '-'}</td>
                    <td class="${t.type === 'credit' ? 'amount-credit' : 'amount-debit'}">${t.type === 'credit' ? '+' : '-'}${formatRp(t.amount)}</td>
                    <td style="text-align:right"><span class="chip-sukses">${t.status}</span></td>
                </tr>`;
            }).join('');
        }

        document.getElementById('btn-clear-history').addEventListener('click', () => {
            if(confirm('Hapus semua riwayat transaksi?')) {
                localStorage.setItem(STORAGE_KEY_TRX, JSON.stringify([]));
                loadPage('riwayat');
            }
        });
    }








// ==========================================
// ==========================================
      // 6. HALAMAN PROFIL
// ==========================================

    if (pageName === 'profil') {
        const currentName = localStorage.getItem(STORAGE_KEY_PROFILE) || 'Alfian';
        const profNamaEl = document.getElementById('prof-nama');
        const profInputNama = document.getElementById('prof-input-nama');
        const profAvatarLetter = document.getElementById('profil-avatar-letter');

        if (profNamaEl) profNamaEl.innerText = currentName;
        if (profInputNama) profInputNama.value = currentName;
        if (profAvatarLetter) profAvatarLetter.textContent = currentName.charAt(0).toUpperCase();
        document.getElementById('prof-input-saldo').value = currentSaldo;

        // Sync avatar letter live as user types
        if (profInputNama) {
            profInputNama.addEventListener('input', function() {
                const val = this.value || 'A';
                if (profNamaEl) profNamaEl.innerText = val;
                if (profAvatarLetter) profAvatarLetter.textContent = val.charAt(0).toUpperCase();
            });
        }

        document.getElementById('form-profil').addEventListener('submit', (e) => {
            e.preventDefault();
            const newName = document.getElementById('prof-input-nama').value;
            localStorage.setItem(STORAGE_KEY_PROFILE, newName);
            updateSaldo(parseInt(document.getElementById('prof-input-saldo').value));
            // Update sidebar avatar
            const sidebarAvatar = document.getElementById('sidebar-avatar-initials');
            const headerAvatar = document.getElementById('header-avatar');
            const sidebarName = document.getElementById('sidebar-user-name');
            if (sidebarAvatar) sidebarAvatar.textContent = newName.charAt(0).toUpperCase();
            if (headerAvatar) headerAvatar.textContent = newName.charAt(0).toUpperCase();
            if (sidebarName) sidebarName.textContent = newName;
            Swal.mixin({ toast:true, position:'top-end', showConfirmButton:false, timer:2500, timerProgressBar:true })
                .fire({ icon:'success', title:'Profil diperbarui!', text:`Halo, ${newName}!` });
        });
    }
}