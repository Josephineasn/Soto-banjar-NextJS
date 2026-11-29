# Soto Banjar Selera Nusantara — Web Pemesanan Online & Admin Panel

Aplikasi web pemesanan makanan *full-stack* untuk **Soto Banjar Selera Nusantara** yang dibangun menggunakan **Next.js (App Router)**, **TypeScript**, **Prisma ORM**, dan **PostgreSQL**, serta di-*deploy* secara *live* di **Vercel**.

🔗 **Live Demo (Vercel):** [https://soto-banjar-next-js-steel.vercel.app](https://soto-banjar-next-js-steel.vercel.app)  
🔐 **Login Panel Admin:** [https://soto-banjar-next-js-steel.vercel.app/admin/login](https://soto-banjar-next-js-steel.vercel.app/admin/login)

---

## Struktur Branch Repository

Repositori ini disusun ke dalam **3 *branch*** yang merepresentasikan tahapan evolusi pengembangan proyek:

| Branch | Tahap Pengembangan | Keterangan Teknis |
| :--- | :--- | :--- |
| **`next-js`** | **Tahap 1 — Desain Project Next.js** | Perancangan antarmuka (*UI/UX*), tata letak responsif, dan komponen interaktif *Customer* maupun kerangka *Admin*. |
| **`nextjs-sqlite`** | **Tahap 2 — Next.js + SQLite** | Integrasi *backend* REST API (`/api/*`) dengan database lokal **SQLite** (`prisma/dev.db`) menggunakan Prisma ORM. |
| **`main`** | **Tahap 3 — Vercel + PostgreSQL** | Versi produksi akhir dengan migrasi database *cloud* **PostgreSQL** (`sslmode=require`), sinkronisasi data *real-time*, dan *deployment* di **Vercel**. |

---

## Fitur Utama Aplikasi

### 1. Halaman Customer
* **Hero Banner & Menu Terlaris Dinamis (`Herobanner.tsx`):** Menampilkan status operasional dapur, informasi layanan pesan antar, serta kartu menu paling laris otomatis berdasarkan rekap transaksi.
* **Katalog & Detail Menu (`MenuCard.tsx` & `MenuDetailModal.tsx`):** Pencarian menu, filter kategori (*Makanan*, *Cemilan*, *Pendamping*, *Minuman*), pengurutan harga, filter tingkat kepedasan, detail komposisi rempah, info kalori, serta status ketersediaan stok.
* **Keranjang & Checkout (`CartDrawer.tsx`):** Pemilihan wilayah pengiriman Jabodetabek dengan tarif ongkir dinamis dari database, pilihan kurir, penerapan kode voucher diskon, catatan pesanan, serta metode pembayaran Virtual Account (BCA, Mandiri) dan E-Wallet (GoPay, OVO, ShopeePay, DANA).
* **Riwayat Pesanan & Faktur (`OrderHistoryModal.tsx`):** Pelacakan status pesanan (*Pending*, *Diproses*, *Dikirim*, *Selesai*, *Dibatalkan*) secara *real-time* beserta cetak rincian transaksi.
* **Ulasan Pelanggan (`ReviewSection.tsx`):** Carousel ulasan dengan filter rating bintang (1–5), pengiriman ulasan oleh pelanggan yang telah masuk akun, serta tampilan respon resmi pemilik restoran.
* **Profil Restoran (`Aboutsection.tsx`, `Faqsection.tsx`, `Location.tsx`):** Halaman *Tentang Kami (Filosofi Rasa)*, *Tanya Jawab (FAQ)*, dan *Lokasi Dapur & Jam Layanan*.

### 2. Panel Admin (`/admin`)
* **Dashboard & Rincian Omset (`/admin` & `/admin/omset`):** Ringkasan statistik penjualan, jumlah pesanan, dan laporan pemasukan.
* **Kelola Menu & Kategori (`/admin/menu`):** Tambah, sunting, atur status ketersediaan menu, dan hapus data menu maupun kategori.
* **Pesanan Masuk (`/admin/orders`):** Pembaruan status pesanan pelanggan secara langsung yang otomatis tersinkronisasi ke halaman *Customer*.
* **Kelola Ongkir & Wilayah (`/admin/ongkir`):** Penambahan, pembaruan, dan penghapusan jangkauan wilayah pengiriman beserta tarif ongkos kirim di database.
* **Moderasi Ulasan (`/admin/reviews`):** Persetujuan tayang ulasan ke halaman utama (`showOnWebsite`) dan fitur membalas ulasan pelanggan.
* **Edit Header & Konten Web (`/admin/content`):** CMS untuk mengubah teks *hero banner*, cerita filosofi rasa, daftar FAQ, judul menu, serta alamat & informasi footer.
* **Riwayat Login (`/admin/login-history`):** Pemantauan log aktivitas masuk akun pelanggan maupun admin.

---

## Tech Stack
* **Frontend & Backend:** Next.js (App Router), React, TypeScript
* **ORM & Database:** Prisma ORM, SQLite (`nextjs-sqlite`), PostgreSQL (`main`)
* **Hosting & Deployment:** Vercel

---

## Prasyarat Sistem
Sebelum menjalankan aplikasi secara lokal, pastikan perangkat Anda telah terpasang:
1. **Node.js** versi **20.x atau terbaru** (disarankan Node.js LTS) beserta **npm**.
2. **Git** untuk melakukan *clone* dan berpindah antar-*branch*.
3. **Browser Modern** (Google Chrome / Microsoft Edge).

---

## Panduan Detail Cara Menjalankan Aplikasi

### A. Menjalankan Branch `next-js` (Tahap 1 — Desain Frontend)
1. **Clone repositori dan pindah ke branch `next-js`:**
   ```bash
   git clone https://github.com/Josephineasn/Soto-banjar-NextJS.git
   cd Soto-banjar-NextJS
   git checkout next-js
   ```
2. **Install dependensi:**
   ```bash
   npm install
   ```
3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
4. **Buka di browser:**
   * Halaman Customer: `http://localhost:3000`
   * Halaman Login Admin: `http://localhost:3000/admin/login`

---

### B. Menjalankan Branch `nextjs-sqlite` (Tahap 2 — Next.js + SQLite)
1. **Pindah ke branch `nextjs-sqlite`:**
   ```bash
   git fetch origin
   git checkout nextjs-sqlite
   ```
2. **Install dependensi:**
   ```bash
   npm install
   ```
3. **Buat file `.env` di folder utama (*root*) proyek dengan konfigurasi SQLite:**
   ```env
   DATABASE_URL="file:./dev.db"
   ```
4. **Inisialisasi Prisma Client, buat tabel database lokal, dan isi data awal (*seeding*):**
   ```bash
   npx prisma generate
   npx prisma db push
   npx prisma db seed
   ```
5. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
6. **Akses aplikasi:**
   * Halaman Customer: `http://localhost:3000`
   * Halaman Login Admin: `http://localhost:3000/admin/login`
   * *(Opsional)* Membuka antarmuka database Prisma Studio: `npx prisma studio`

---

### C. Menjalankan Branch `main` (Tahap 3 — Vercel + PostgreSQL)

#### 1. Akses Langsung Versi Production (Tanpa Instalasi)
* **Customer:** [https://soto-banjar-next-js-steel.vercel.app](https://soto-banjar-next-js-steel.vercel.app)
* **Admin:** [https://soto-banjar-next-js-steel.vercel.app/admin/login](https://soto-banjar-next-js-steel.vercel.app/admin/login)

#### 2. Menjalankan Branch `main` di Komputer Lokal
1. **Pindah ke branch `main` dan tarik pembaruan terbaru:**
   ```bash
   git checkout main
   git pull origin main
   ```
2. **Install dependensi:**
   ```bash
   npm install
   ```
3. **Konfigurasi file `.env` dengan URL PostgreSQL terenkripsi (`sslmode=require`):**
   ```env
   DATABASE_URL="postgresql://USER:PASSWORD@HOST:5432/DATABASE?sslmode=require"
   ```
4. **Sinkronisasi Prisma dengan database PostgreSQL:**
   ```bash
   npx prisma generate
   npx prisma db push
   ```
   *(Jalankan `npx prisma db seed` apabila database PostgreSQL masih kosong.)*
5. **Jalankan server aplikasi:**
   ```bash
   # Mode pengembangan
   npm run dev

   # Atau simulasi build produksi
   npm run build
   npm run start
   ```
6. **Buka di browser:** `http://localhost:3000`

---

## Troubleshooting Umum
* **Error PowerShell `running scripts is disabled on this system` saat menjalankan `npm` / `npx`:**
  Gunakan **Command Prompt (`cmd`)**, atau jalankan perintah berikut di PowerShell:
  ```powershell
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
  ```
* **Port `3000` sudah digunakan:**
  Jalankan pada port lain dengan perintah `npm run dev -- -p 3001`.

---

## Kelompok 5 - TI B 25
* **Sherly Tamara** — 535250068
* **Josephine Asnat** — 535250072
* **Calvin Emanuel Suhendra** — 535250080
* **Gading Sihol Yobel Simanjuntak** — 535250084
* **Marcello Kwandinata** — 535250089
