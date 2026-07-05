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

// Inisialisasi Data Dummy Gabungan PDAM, PLN & WIFI di LocalStorage
(function initDummyStorage() {
    if (!localStorage.getItem('data_tagihan')) {
        const dummyData = [
            { id: "98237645", tipe: "PDAM", nama: "Andi Wijaya", periode: "Juni 2026", jumlah: 345000, total: 350000, jatuh_tempo: "20-07-2026" },
            { id: "87349123", tipe: "PDAM", nama: "Budi Santoso", periode: "Juni 2026", jumlah: 245000, total: 250000, jatuh_tempo: "20-07-2026" },
            { id: "45723890", tipe: "PDAM", nama: "Siti Rahma",  periode: "Juni 2026", jumlah: 195000, total: 200000, jatuh_tempo: "20-07-2026" },
            { id: "53219876543", tipe: "PLN", nama: "Andi Saputra", periode: "Juni 2026", jumlah: 147000, total: 150000, jatuh_tempo: "25-07-2026" },
            { id: "53214567890", tipe: "PLN", nama: "Dewi Lestari", periode: "Juni 2026", jumlah: 297000, total: 300000, jatuh_tempo: "25-07-2026" },
            
            // DATA DUMMY BARU: Internet & Wi-Fi
            { id: "10239847", tipe: "WIFI", nama: "Rian Hidayat", periode: "Juni 2026", jumlah: 325000, total: 330000, jatuh_tempo: "15-07-2026" },
            { id: "20485739", tipe: "WIFI", nama: "Farhan Malik", periode: "Juni 2026", jumlah: 445000, total: 450000, jatuh_tempo: "15-07-2026" }
        ];
        localStorage.setItem('data_tagihan', JSON.stringify(dummyData));
    }

})();

(function initDummyStorage() {
    if (!localStorage.getItem('data_pendidikan')) {
        const dummyPendidikan = [
            {
                nim: "1234567890222",
                institusi: "Universitas Pamulang",
                nama: "Zakaria",
                periode: "SPP Semester Ganjil 2025/2026",
                tagihan: [
                    { id: "c1", kode: "SPP-011", nama: "Cicilan ke 1", nominal: 300000, lunas: true },
                    { id: "c2", kode: "SPP-022", nama: "Cicilan ke 2", nominal: 300000, lunas: true },
                    { id: "c3", kode: "SPP-033", nama: "Cicilan ke 3", nominal: 300000, lunas: false },
                    { id: "uts", kode: "UTS-011", nama: "UTS", nominal: 400000, lunas: false },
                    { id: "c4", kode: "SPP-044", nama: "Cicilan ke 4", nominal: 300000, lunas: false },
                    { id: "c5", kode: "SPP-055", nama: "Cicilan ke 5", nominal: 300000, lunas: false },
                    { id: "c6", kode: "SPP-066", nama: "Cicilan ke 6", nominal: 300000, lunas: false },
                    { id: "uas", kode: "UAS-011", nama: "UAS", nominal: 400000, lunas: false }
                ]
            },
            {
                nim: "123456789012",
                institusi: "Universitas Pamulang",
                nama: "Ucup",
                periode: "SPP Semester Ganjil 2025/2026",
                tagihan: [
                    { id: "c1", kode: "SPP-011", nama: "Cicilan ke 1", nominal: 300000, lunas: true },
                    { id: "c2", kode: "SPP-022", nama: "Cicilan ke 2", nominal: 300000, lunas: true },
                    { id: "c3", kode: "SPP-033", nama: "Cicilan ke 3", nominal: 300000, lunas: false },
                    { id: "uts", kode: "UTS-011", nama: "UTS", nominal: 400000, lunas: false },
                    { id: "c4", kode: "SPP-044", nama: "Cicilan ke 4", nominal: 300000, lunas: false },
                    { id: "c5", kode: "SPP-055", nama: "Cicilan ke 5", nominal: 300000, lunas: false },
                    { id: "c6", kode: "SPP-066", nama: "Cicilan ke 6", nominal: 300000, lunas: false },
                    { id: "uas", kode: "UAS-011", nama: "UAS", nominal: 400000, lunas: false }
                ]
            },
                        {
                nim: "123456789456",
                institusi: "Universitas Pamulang",
                nama: "Mulyana Drajat",
                periode: "SPP Semester Ganjil 2025/2026",
                tagihan: [
                    { id: "c1", kode: "SPP-011", nama: "Cicilan ke 1", nominal: 300000, lunas: true },
                    { id: "c2", kode: "SPP-022", nama: "Cicilan ke 2", nominal: 300000, lunas: true },
                    { id: "c3", kode: "SPP-033", nama: "Cicilan ke 3", nominal: 300000, lunas: false },
                    { id: "uts", kode: "UTS-011", nama: "UTS", nominal: 400000, lunas: false },
                    { id: "c4", kode: "SPP-044", nama: "Cicilan ke 4", nominal: 300000, lunas: false },
                    { id: "c5", kode: "SPP-055", nama: "Cicilan ke 5", nominal: 300000, lunas: false },
                    { id: "c6", kode: "SPP-066", nama: "Cicilan ke 6", nominal: 300000, lunas: false },
                    { id: "uas", kode: "UAS-011", nama: "UAS", nominal: 400000, lunas: false }
                ]
            }
        ];
        localStorage.setItem('data_pendidikan', JSON.stringify(dummyPendidikan));
    }
})();

        function initEnginePendidikan() {
            const inputNim = document.getElementById('edu-nim');
            const selectInstitusi = document.getElementById('edu-institusi');
            const selectItemBayar = document.getElementById('edu-item-bayar');
            const selectMetode = document.getElementById('edu-metode');
            const containerDetail = document.getElementById('edu-detail-tagihan');
            const btnSubmit = document.getElementById('edu-btn-submit');
            const wrapperInstruksi = document.getElementById('edu-instruksi-wrapper');
            const hiddenNominalFix = document.getElementById('edu-nominal-fix');

            let currentMahasiswa = null;

            if (inputNim && selectInstitusi) {
                inputNim.addEventListener('input', jalankanPencarian);
                selectInstitusi.addEventListener('change', jalankanPencarian);

                function jalankanPencarian() {
                    const nimValue = inputNim.value.trim();
                    const institusiValue = selectInstitusi.value;
                    const dbPendidikan = JSON.parse(localStorage.getItem('data_pendidikan')) || [];

                    currentMahasiswa = dbPendidikan.find(m => m.nim === nimValue && m.institusi === institusiValue);

                    if (currentMahasiswa) {
                        renderTabelRincian(currentMahasiswa.tagihan, currentMahasiswa.periode, currentMahasiswa.nama, currentMahasiswa.nim);

                        // --- MODIFIKASI: Menambahkan KODE TAGIHAN di dalam Dropdown Pilihan ---
                        let opsiHtml = '<option value="" disabled selected>Pilih item cicilan...</option>';
                        let adaTagihanBelumLunas = false;
                        let totalSemuaBelumLunas = 0;

                        currentMahasiswa.tagihan.forEach(item => {
                            if (!item.lunas) {
                                opsiHtml += `<option value="${item.id}">${item.kode} - ${item.nama} </option>`;
                                totalSemuaBelumLunas += item.nominal;
                                adaTagihanBelumLunas = true;
                            }
                        });

                        if (adaTagihanBelumLunas) {
                            opsiHtml += `<option value="ALL"> Pilih Semua Komponen </option>`;
                            selectItemBayar.removeAttribute('disabled');
                        } else {
                            opsiHtml = '<option value="" disabled>Semua komponen SPP sudah lunas!</option>';
                            selectItemBayar.setAttribute('disabled', 'true');
                        }

                        selectItemBayar.innerHTML = opsiHtml;
                        selectMetode.removeAttribute('disabled');
                        btnSubmit.removeAttribute('disabled');
                    } else {
                        containerDetail.innerHTML = `<div class="alert alert-warning py-2 text-xs mb-0"><i class="bi bi-exclamation-triangle-fill me-1"></i> Data mahasiswa tidak ditemukan pada institusi ini.</div>`;
                        containerDetail.classList.remove('d-none');
                        selectItemBayar.innerHTML = '<option value="" disabled selected>Masukkan NIM terlebih dahulu...</option>';
                        selectItemBayar.setAttribute('disabled', 'true');
                        selectMetode.setAttribute('disabled', 'true');
                        btnSubmit.setAttribute('disabled', 'true');
                        wrapperInstruksi.innerHTML = `<p class="text-muted small m-0">Silakan isi data mahasiswa untuk memunculkan detail struktur biaya.</p>`;
                    }
                }

                selectItemBayar.addEventListener('change', function() {
                    if (!currentMahasiswa) return;

                    const pilihan = this.value;
                    let selectedNominal = 0;

                    if (pilihan === 'ALL') {
                        const listBelumLunas = currentMahasiswa.tagihan.filter(i => !i.lunas);
                        renderTabelRincian(listBelumLunas, currentMahasiswa.periode, currentMahasiswa.nama, currentMahasiswa.nim, true);
                        selectedNominal = listBelumLunas.reduce((acc, curr) => acc + curr.nominal, 0);
                    } else {
                        const itemTerpilih = currentMahasiswa.tagihan.filter(i => i.id === pilihan);
                        renderTabelRincian(itemTerpilih, currentMahasiswa.periode, currentMahasiswa.nama, currentMahasiswa.nim, true);
                        if(itemTerpilih.length > 0) selectedNominal = itemTerpilih[0].nominal;
                    }
                    
                    hiddenNominalFix.value = selectedNominal;
                });

                selectMetode.addEventListener('change', function() {
                    const metode = this.value;
                    let htmlContent = '';
                    if (metode === 'Virtual Account') {
                        htmlContent = `<div class="p-3 bg-white rounded border border-info border-opacity-25 text-start animate__animated animate__fadeIn" style="font-size: 0.85rem;"><small class="text-muted d-block mb-1 fw-medium">Nomor Virtual Account</small><span class="fs-6 fw-bold text-info tracking-wide d-block">89429${Math.floor(100000 + Math.random() * 900000)}</span></div>`;
                    } else if (metode === 'QRIS') {
                        htmlContent = `<div class="p-2 bg-white rounded border border-primary border-opacity-25 text-center animate__animated animate__fadeIn"><div class="bg-white p-2 d-inline-block rounded border mb-1"><i class="bi bi-qr-code text-dark" style="font-size: 3rem;"></i></div><small class="text-xs text-muted d-block">Pindai QRIS Institusi</small></div>`;
                    } else if (metode === 'Kasir') {
                        htmlContent = `<div class="p-3 bg-white rounded border border-warning border-opacity-25 text-start animate__animated animate__fadeIn" style="font-size: 0.85rem;"><small class="text-muted d-block mb-1">Kode Pembayaran Toko</small><span class="fs-6 fw-bold text-warning tracking-wide d-block">EDU-${Math.floor(100000 + Math.random() * 900000)}</span></div>`;
                    }
                    wrapperInstruksi.innerHTML = htmlContent;
                });
            }

            // --- MODIFIKASI: Render Tabel Rincian dengan Kolom KODE ---
            function renderTabelRincian(arrayTagihan, periode, namaMhs, nimMhs, isFilterMode = false) {
                let barisHtml = '';
                let grandTotal = 0;

                arrayTagihan.forEach(item => {
                    const statusIcon = item.lunas 
                        ? '<span class="text-success fw-bold"><i class="bi bi-check-lg"></i></span>' 
                        : '<span class="text-danger fw-bold"><i class="bi bi-x-lg"></i></span>';
                    
                    barisHtml += `
                        <tr>
                            <td class="py-1"><span class="badge bg-light text-secondary border fw-mono me-1" style="font-size: 0.7rem;">${item.kode}</span></td>
                            <td class="py-1 text-secondary">${item.nama}</td>
                            <td class="py-1 fw-semibold text-end">Rp ${item.nominal.toLocaleString('id-ID')}</td>
                            <td class="py-1 text-end">${statusIcon}</td>
                        </tr>`;
                    grandTotal += item.nominal;
                });

                containerDetail.innerHTML = `
                    <div class="border rounded bg-white p-3 animate__animated animate__fadeIn" style="font-size: 0.85rem;">
                        <div class="mb-3 pb-2 border-bottom">
                            <span class="d-block fw-bold text-dark fs-6">${periode}</span>
                            <div class="text-muted mt-1" style="font-size: 0.8rem;">
                                <div>Nama Mahasiswa : <span class="text-dark fw-medium">${namaMhs}</span></div>
                                <div>NIM : <span class="text-dark fw-medium">${nimMhs}</span></div>
                            </div>
                        </div>
                        <table class="table table-sm table-borderless mb-0">
                            <thead>
                                <tr class="border-bottom text-muted mb-1" style="font-size: 0.75rem;">
                                    <th>Kode</th><th>Komponen</th><th class="text-end">Biaya</th><th class="text-end">Status</th>
                                </tr>
                            </thead>
                            <tbody>${barisHtml}</tbody>
                            <tfoot>
                                <tr class="border-top">
                                    <td class="fw-bold text-dark pt-2" colspan="2">${isFilterMode ? 'Total Bayar' : 'Total Seluruh'}</td>
                                    <td class="fw-bold text-success text-end pt-2" style="font-size: 1rem;" colspan="2">Rp ${grandTotal.toLocaleString('id-ID')}</td>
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

        const tbody = document.getElementById('dash-table-body');
        tbody.innerHTML = trxs.slice(0, 3).map(t => `
            <tr>
                <td><small class="text-muted">${t.date}</small></td>
                <td><strong>${t.service}</strong></td>
                <td class="${t.type === 'credit' ? 'text-success' : 'text-danger'}">${t.type === 'credit' ? '+' : '-'}${formatRp(t.amount)}</td>
                <td><span class="badge bg-success">${t.status}</span></td>
            </tr>
        `).join('') || `<tr><td colspan="4" class="text-center py-3 text-muted">Belum ada transaksi terakhir.</td></tr>`;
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
        function initPencarianTagihan(idInput, idDetailContainer, idHiddenNominal, idMetodeSelect, idBtnSubmit, tipeLayanan) {
            const inputNopel = document.getElementById(idInput);
            const container = document.getElementById(idDetailContainer);
            const hiddenNominal = document.getElementById(idHiddenNominal);
            const selectMetode = document.getElementById(idMetodeSelect);
            const btnSubmit = document.getElementById(idBtnSubmit);

            if (inputNopel) {
                inputNopel.addEventListener('input', function() {
                    const valueKetik = this.value.trim();
                    const database = JSON.parse(localStorage.getItem('data_tagihan')) || [];
                    
                    // Cari data berdasarkan ID dan kecocokan tipe layanan (PDAM / PLN)
                    const dataKetemu = database.find(item => item.id === valueKetik && item.tipe === tipeLayanan);

                    if (dataKetemu) {
                        // Tampilkan tabel rincian data termasuk NAMA PELANGGAN
                        container.innerHTML = `
                            <div class="table-responsive border rounded bg-white p-2 animate__animated animate__fadeIn">
                                <table class="table table-sm table-borderless mb-0" style="font-size: 0.85rem;">
                                    <tr><td class="text-muted py-1">ID Pelanggan</td><td class="fw-bold py-1 text-end">${dataKetemu.id}</td></tr>
                                    <tr><td class="text-muted py-1">Nama Pelanggan</td><td class="fw-bold text-dark py-1 text-end">${dataKetemu.nama}</td></tr>
                                    <tr><td class="text-muted py-1">Periode</td><td class="fw-semibold py-1 text-end">${dataKetemu.periode}</td></tr>
                                    <tr><td class="text-muted py-1">Jumlah Tagihan</td><td class="fw-semibold py-1 text-end">Rp ${dataKetemu.jumlah.toLocaleString('id-ID')}</td></tr>
                                    <tr><td class="text-muted py-1">Jatuh Tempo</td><td class="text-danger py-1 text-end">${dataKetemu.jatuh_tempo}</td></tr>
                                    <tr class="border-top"><td class="fw-bold text-dark py-1">Total Bayar</td><td class="fw-bold text-primary py-1 text-end" style="font-size: 1rem;">Rp ${dataKetemu.total.toLocaleString('id-ID')}</td></tr>
                                </table>
                            </div>`;
                        container.classList.remove('d-none');
                        hiddenNominal.value = dataKetemu.total; 
                        selectMetode.removeAttribute('disabled'); 
                        btnSubmit.removeAttribute('disabled');   
                    } else {
                        // Jika tidak ada data yang cocok, kunci form kembali
                        container.innerHTML = `<div class="alert alert-warning py-2 text-xs mb-0"><i class="bi bi-exclamation-triangle-fill me-1"></i> Data pelanggan tidak ditemukan atau tidak sesuai.</div>`;
                        container.classList.remove('d-none');
                        hiddenNominal.value = '';
                        selectMetode.setAttribute('disabled', 'true');
                        btnSubmit.setAttribute('disabled', 'true');
                    }
                });
            }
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

        tbody.innerHTML = trxs.map(t => `
            <tr>
                <td>${t.date}</td>
                <td><code>${t.id}</code></td>
                <td><b>${t.service}</b></td>
                <td>${t.target}</td>
                <td class="${t.type === 'credit' ? 'text-success fw-bold' : 'text-danger fw-bold'}">
                    ${t.type === 'credit' ? '+' : '-'}${formatRp(t.amount)}
                </td>
                <td><span class="badge bg-success">${t.status}</span></td>
            </tr>
        `).join('') || `<tr><td colspan="6" class="text-center py-4 text-muted">Belum ada riwayat transaksi.</td></tr>`;

        document.getElementById('btn-clear-history').addEventListener('click', () => {
            if(confirm('Hapus semua riwayat?')) {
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
        const currentName = localStorage.getItem(STORAGE_KEY_PROFILE);
        document.getElementById('prof-nama').innerText = currentName;
        document.getElementById('prof-input-nama').value = currentName;
        document.getElementById('prof-input-saldo').value = currentSaldo;

        document.getElementById('form-profil').addEventListener('submit', (e) => {
            e.preventDefault();
            localStorage.setItem(STORAGE_KEY_PROFILE, document.getElementById('prof-input-nama').value);
            updateSaldo(parseInt(document.getElementById('prof-input-saldo').value));
            alert('Profil berhasil diperbarui!');
            loadPage('profil');
        });
    }
}