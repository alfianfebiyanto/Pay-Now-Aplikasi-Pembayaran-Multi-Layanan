/**
 * data.js — Database Simulasi Pay Now
 * Berisi semua data dummy yang realistis untuk simulasi pembayaran.
 * File ini dimuat sebelum app.js di index.html.
 */

// ============================================================
// STRUKTUR UTAMA BILL DATA (sesuai spesifikasi tugas)
// ============================================================
const billData = {

    // ========================================================
    // PLN — 5 Nomor Pelanggan (Minimal 5 sesuai syarat tugas)
    // ========================================================
    pln: {
        "53219876543": {
            name: "Andi Saputra",
            address: "Jl. Mawar No.12, Ciputat, Tangerang Selatan",
            period: "Juni 2026",
            amount: 147500,
            penalty: 2500,
            total: 150000,
            due_date: "25-07-2026",
            tariff: "R1/900VA — Rumah Tangga"
        },
        "53214567890": {
            name: "Dewi Lestari",
            address: "Jl. Melati No.5, Pamulang, Tangerang Selatan",
            period: "Juni 2026",
            amount: 297000,
            penalty: 3000,
            total: 300000,
            due_date: "25-07-2026",
            tariff: "R1/1300VA — Rumah Tangga"
        },
        "53221098765": {
            name: "Brama Kusuma",
            address: "Jl. Kenanga No.88, Ciputat, Tangerang Selatan",
            period: "Juni 2026",
            amount: 485000,
            penalty: 5000,
            total: 490000,
            due_date: "25-07-2026",
            tariff: "R2/2200VA — Rumah Tangga"
        },
        "53208741235": {
            name: "Ratna Dewi",
            address: "Jl. Anggrek No.3, BSD City, Tangerang",
            period: "Juni 2026",
            amount: 612000,
            penalty: 0,
            total: 612000,
            due_date: "25-07-2026",
            tariff: "R2/3500VA — Rumah Tangga"
        },
        "53231459870": {
            name: "Hendra Gunawan",
            address: "Jl. Dahlia No.17, Serpong, Tangerang Selatan",
            period: "Juni 2026",
            amount: 1250000,
            penalty: 0,
            total: 1250000,
            due_date: "25-07-2026",
            tariff: "B1/6600VA — Bisnis"
        }
    },

    // ========================================================
    // PDAM — 3 Nomor Pelanggan (Minimal 3 sesuai syarat tugas)
    // ========================================================
    pdam: {
        "98237645": {
            name: "Andi Wijaya",
            address: "Jl. Bougenville No.9, Ciputat",
            period: "Juni 2026",
            amount: 345000,
            penalty: 5000,
            total: 350000,
            due_date: "20-07-2026",
            zone: "PDAM Tangerang Selatan"
        },
        "87349123": {
            name: "Budi Santoso",
            address: "Jl. Cempaka No.4, Pamulang",
            period: "Juni 2026",
            amount: 245000,
            penalty: 5000,
            total: 250000,
            due_date: "20-07-2026",
            zone: "PDAM Pamulang"
        },
        "45723890": {
            name: "Siti Rahma",
            address: "Jl. Flamboyan No.21, Serpong",
            period: "Juni 2026",
            amount: 195000,
            penalty: 5000,
            total: 200000,
            due_date: "20-07-2026",
            zone: "PDAM Serpong"
        }
    },

    // ========================================================
    // INTERNET / WIFI — 3 Nomor (Minimal 3 sesuai syarat)
    // ========================================================
    internet: {
        "10239847": {
            name: "Rian Hidayat",
            address: "Jl. Pinus No.3, BSD City",
            period: "Juni 2026",
            amount: 325000,
            penalty: 5000,
            total: 330000,
            due_date: "15-07-2026",
            provider: "IndiHome",
            package: "IndiHome 30 Mbps"
        },
        "20485739": {
            name: "Farhan Malik",
            address: "Jl. Akasia No.55, Serpong",
            period: "Juni 2026",
            amount: 445000,
            penalty: 5000,
            total: 450000,
            due_date: "15-07-2026",
            provider: "Biznet",
            package: "Biznet 50 Mbps"
        },
        "30918274": {
            name: "Laila Nuraini",
            address: "Jl. Cemara No.11, Tangerang Selatan",
            period: "Juni 2026",
            amount: 295000,
            penalty: 5000,
            total: 300000,
            due_date: "15-07-2026",
            provider: "MyRepublic",
            package: "MyRepublic 25 Mbps"
        }
    },

    // ========================================================
    // SPP — 3 NIM, masing-masing 6–8 cicilan per semester
    // ========================================================
    spp: {
        // NIM 1: Zakaria — 8 cicilan
        "1234567890222": {
            name: "Zakaria",
            institution: "Universitas Pamulang",
            faculty: "Teknik Informatika",
            period: "SPP Semester Ganjil 2025/2026",
            installments: [
                { id: "c1", code: "SPP-0221", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-1", amount: 300000, status: "paid" },
                { id: "c2", code: "SPP-0222", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-2", amount: 300000, status: "paid" },
                { id: "c3", code: "SPP-0223", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-3", amount: 300000, status: "unpaid" },
                { id: "uts", code: "UTS-022",  desc: "Biaya Ujian Tengah Semester (UTS)",           amount: 400000, status: "unpaid" },
                { id: "c4", code: "SPP-0224", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-4", amount: 300000, status: "unpaid" },
                { id: "c5", code: "SPP-0225", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-5", amount: 300000, status: "unpaid" },
                { id: "c6", code: "SPP-0226", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-6", amount: 300000, status: "unpaid" },
                { id: "uas", code: "UAS-022", desc: "Biaya Ujian Akhir Semester (UAS)",             amount: 400000, status: "unpaid" }
            ]
        },
        // NIM 2: Ucup — 8 cicilan
        "123456789012": {
            name: "Ucup",
            institution: "Universitas Pamulang",
            faculty: "Sistem Informasi",
            period: "SPP Semester Ganjil 2025/2026",
            installments: [
                { id: "c1", code: "SPP-0121", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-1", amount: 300000, status: "paid" },
                { id: "c2", code: "SPP-0122", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-2", amount: 300000, status: "paid" },
                { id: "c3", code: "SPP-0123", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-3", amount: 300000, status: "unpaid" },
                { id: "uts", code: "UTS-012",  desc: "Biaya Ujian Tengah Semester (UTS)",           amount: 400000, status: "unpaid" },
                { id: "c4", code: "SPP-0124", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-4", amount: 300000, status: "unpaid" },
                { id: "c5", code: "SPP-0125", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-5", amount: 300000, status: "unpaid" },
                { id: "c6", code: "SPP-0126", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-6", amount: 300000, status: "unpaid" },
                { id: "uas", code: "UAS-012", desc: "Biaya Ujian Akhir Semester (UAS)",             amount: 400000, status: "unpaid" }
            ]
        },
        // NIM 3: Mulyana Drajat — 7 cicilan
        "123456789456": {
            name: "Mulyana Drajat",
            institution: "Universitas Pamulang",
            faculty: "Manajemen",
            period: "SPP Semester Ganjil 2025/2026",
            installments: [
                { id: "c1", code: "SPP-0451", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-1", amount: 300000, status: "paid" },
                { id: "c2", code: "SPP-0452", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-2", amount: 300000, status: "paid" },
                { id: "c3", code: "SPP-0453", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-3", amount: 300000, status: "unpaid" },
                { id: "uts", code: "UTS-045",  desc: "Biaya Ujian Tengah Semester (UTS)",           amount: 400000, status: "unpaid" },
                { id: "c4", code: "SPP-0454", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-4", amount: 300000, status: "unpaid" },
                { id: "c5", code: "SPP-0455", desc: "SPP Semester Ganjil 2025/2026 - Cicilan ke-5", amount: 300000, status: "unpaid" },
                { id: "uas", code: "UAS-045", desc: "Biaya Ujian Akhir Semester (UAS)",             amount: 400000, status: "unpaid" }
            ]
        }
    }
};

// ============================================================
// MAPPING PREFIX NOMOR HP → PROVIDER
// Digunakan untuk deteksi otomatis operator dari nomor HP
// ============================================================
const prefixProvider = {
    // Telkomsel
    "0811": "Telkomsel", "0812": "Telkomsel", "0813": "Telkomsel",
    "0821": "Telkomsel", "0822": "Telkomsel", "0823": "Telkomsel",
    "0851": "Telkomsel", "0852": "Telkomsel", "0853": "Telkomsel",
    // Indosat Ooredoo
    "0814": "Indosat",   "0815": "Indosat",   "0816": "Indosat",
    "0855": "Indosat",   "0856": "Indosat",   "0857": "Indosat",   "0858": "Indosat",
    // XL Axiata
    "0817": "XL Axiata", "0818": "XL Axiata", "0819": "XL Axiata",
    "0859": "XL Axiata", "0877": "XL Axiata", "0878": "XL Axiata",
    // Tri (3)
    "0895": "Tri (3)",   "0896": "Tri (3)",   "0897": "Tri (3)",
    "0898": "Tri (3)",   "0899": "Tri (3)",
    // Smartfren
    "0881": "Smartfren", "0882": "Smartfren", "0883": "Smartfren",
    "0884": "Smartfren", "0885": "Smartfren", "0886": "Smartfren",
    "0887": "Smartfren", "0888": "Smartfren", "0889": "Smartfren",
    // Axis
    "0831": "Axis",      "0832": "Axis",      "0833": "Axis",      "0838": "Axis"
};

/**
 * Deteksi provider dari nomor HP secara otomatis berdasarkan prefix.
 * @param {string} nomorHP - Nomor HP (format: 08xxxx)
 * @returns {string|null} - Nama provider atau null jika tidak dikenali
 */
function detectProvider(nomorHP) {
    const cleaned = nomorHP.replace(/\D/g, '');
    const prefix  = '0' + cleaned.substring(1, 4); // ambil 4 digit pertama
    return prefixProvider[prefix] || null;
}

/**
 * Cari data tagihan dari billData berdasarkan ID dan tipe layanan.
 * @param {string} id       - ID Pelanggan yang diketik
 * @param {string} tipe     - 'PLN' | 'PDAM' | 'WIFI'
 * @returns {object|null}
 */
function findTagihan(id, tipe) {
    const map = { PLN: 'pln', PDAM: 'pdam', WIFI: 'internet' };
    const key = map[tipe];
    if (!key || !billData[key]) return null;
    const data = billData[key][id];
    if (!data) return null;
    // Kembalikan format yang kompatibel dengan render engine
    return { id, tipe, ...data };
}

/**
 * Cari data mahasiswa dari billData.spp berdasarkan NIM dan institusi.
 * @param {string} nim       - NIM mahasiswa
 * @param {string} institusi - Nama institusi
 * @returns {object|null}
 */
function findMahasiswa(nim, institusi) {
    const data = billData.spp[nim];
    if (!data) return null;
    if (data.institution !== institusi) return null;
    return { nim, ...data };
}
