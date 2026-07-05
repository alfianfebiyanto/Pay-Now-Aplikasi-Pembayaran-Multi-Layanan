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

**Tagihan PDAM/PLN/WiFi:**
| ID | Tipe | Nama |
|----|------|------|
| `98237645` | PDAM | Andi Wijaya |
| `87349123` | PDAM | Budi Santoso |
| `45723890` | PDAM | Siti Rahma |
| `53219876543` | PLN | Andi Saputra |
| `53214567890` | PLN | Dewi Lestari |
| `10239847` | WiFi | Rian Hidayat |
| `20485739` | WiFi | Farhan Malik |

**NIM Mahasiswa (untuk fitur SPP):**
| NIM | Nama |
|-----|------|
| `1234567890222` | Zakaria |
| `123456789012` | Ucup |
| `123456789456` | Mulyana Drajat |

> Semua mahasiswa terdaftar di **Universitas Pamulang** dengan 8 cicilan per semester (SPP ke-1–6 + UTS + UAS)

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
