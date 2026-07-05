# 💳 Pay Now — Aplikasi Web Pembayaran Tagihan Multi-Layanan

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?style=flat-square&logo=bootstrap&logoColor=white)

Simulasi aplikasi pembayaran tagihan berbasis Vanilla JS + Bootstrap 5. Semua data tersimpan di **localStorage** tanpa backend.

---

## 🚀 Cara Menjalankan

> Wajib pakai local server (tidak bisa buka `index.html` langsung via `file://`)

**VS Code Live Server** ← Direkomendasikan
1. Install ekstensi **Live Server** di VS Code
2. Klik kanan `index.html` → **Open with Live Server**
3. Buka `http://127.0.0.1:5500`

---

## 📁 Struktur Folder

```
Alfian-Payment/
├── index.html              # Layout utama SPA (sidebar + header)
├── app.js                  # Router, state manager, semua logika
├── pages/
│   ├── dashboard.html      # Statistik saldo & aktivitas terakhir
│   ├── bayar-tagihan.html  # Pilihan kategori layanan
│   ├── riwayat.html        # Histori transaksi
│   ├── profil.html         # Manajemen akun
│   ├── top-up.html         # Isi saldo
│   └── faq.html            # Bantuan
└── modal/
    ├── modal-pdam.html      # Form tagihan air
    ├── modal-pln.html       # Form tagihan listrik
    ├── modal-wifi.html      # Form tagihan internet
    ├── modal-pendidikan.html# Form SPP / cicilan kuliah
    ├── modal-paylater.html  # Form pulsa & paket data
    └── modal-token.html     # Form token listrik prabayar
```

---

## ✅ Fitur yang Diimplementasikan

| Fitur | Keterangan |
|-------|-----------|
| **Dashboard** | Saldo, jumlah transaksi, total pengeluaran, tabel aktivitas terbaru |
| **Tagihan PDAM** | Cari by ID pelanggan, tampil detail, 3 metode bayar |
| **Tagihan PLN** | Cari by ID pelanggan + jenis golongan, 3 metode bayar |
| **Tagihan Internet** | Cari by ID + provider (IndiHome, Biznet, dll.) |
| **SPP / Kuliah** | Input NIM → tabel cicilan → pilih satu/semua → bayar |
| **Pulsa & Data** | Multi-operator (Telkomsel, Indosat, XL), preview struk real-time |
| **QRIS Scanner** | Kamera QR via html5-qrcode, auto-matikan kamera saat tutup |
| **Riwayat** | Tabel semua transaksi + tombol hapus riwayat |
| **Profil** | Edit nama & nominal saldo |
| **Loading State** | SweetAlert2 spinner 2 detik di setiap transaksi |
| **Toast Notifikasi** | Notifikasi sukses pojok kanan atas |

**Metode Pembayaran (semua layanan):** Virtual Account · QRIS · Kasir (Alfamart/Indomaret)

---

## 💾 Data Dummy untuk Testing

> Semua data dikelola di file **`data.js`** sebagai `billData` global (sesuai spesifikasi tugas).

**PLN — 5 Nomor Pelanggan:**
| ID | Nama | Tarif | Total Bayar |
|----|------|-------|-------------|
| `53219876543` | Andi Saputra | R1/900VA | Rp 150.000 |
| `53214567890` | Dewi Lestari | R1/1300VA | Rp 300.000 |
| `53221098765` | Brama Kusuma | R2/2200VA | Rp 490.000 |
| `53208741235` | Ratna Dewi | R2/3500VA | Rp 612.000 |
| `53231459870` | Hendra Gunawan | B1/6600VA | Rp 1.250.000 |

**PDAM — 3 Nomor Pelanggan:**
| ID | Nama | Total Bayar |
|----|------|-------------|
| `98237645` | Andi Wijaya | Rp 350.000 |
| `87349123` | Budi Santoso | Rp 250.000 |
| `45723890` | Siti Rahma | Rp 200.000 |

**Internet / WiFi — 3 Nomor Pelanggan:**
| ID | Nama | Provider | Total Bayar |
|----|------|----------|-------------|
| `10239847` | Rian Hidayat | IndiHome 30 Mbps | Rp 330.000 |
| `20485739` | Farhan Malik | Biznet 50 Mbps | Rp 450.000 |
| `30918274` | Laila Nuraini | MyRepublic 25 Mbps | Rp 300.000 |

**SPP / Kuliah — 3 NIM (institusi: Universitas Pamulang):**
| NIM | Nama | Jurusan | Cicilan |
|-----|------|---------|---------|
| `1234567890222` | Zakaria | Teknik Informatika | 8 item |
| `123456789012` | Ucup | Sistem Informasi | 8 item |
| `123456789456` | Mulyana Drajat | Manajemen | 7 item |

> Setiap NIM memiliki cicilan SPP ke-1 s/d ke-6 (Rp 300.000), UTS & UAS (Rp 400.000). 2 cicilan pertama sudah berstatus `paid`.

**Mapping Prefix HP → Provider** (deteksi otomatis di fitur Pulsa):
`0811–0813, 0821–0823, 0851–0853` → Telkomsel | `0814–0816, 0855–0858` → Indosat | `0817–0819, 0859, 0877–0878` → XL | `0895–0899` → Tri | dst.

---

## 🛠️ Teknologi

| Teknologi | Keterangan |
|-----------|-----------|
| HTML5 + CSS3 | Struktur & styling |
| Vanilla JavaScript ES6+ | Logic, DOM, state management |
| Bootstrap 5.3 (CDN) | Layout & komponen UI |
| Bootstrap Icons 1.11 (CDN) | Ikon |
| SweetAlert2 v11 (CDN) | Notifikasi & loading |
| html5-qrcode (CDN) | QR Scanner kamera |

---

## ⚠️ Edge Case yang Ditangani

- ID / NIM tidak ditemukan → pesan warning
- Semua cicilan sudah lunas → dropdown disabled
- Belum pilih metode bayar → tombol submit disabled
- Kamera QR ditolak → alert error + panduan izin
- Hapus riwayat → wajib konfirmasi dulu

---

**© 2026 Pay Now Apps — Powered By Alfian | Universitas Pamulang**
