# PrintinGo — Website Profil Perusahaan Percetakan B2B

---

## Bagian 1: Penjelasan untuk Orang Awam (Non-Teknis)

### 1. Apa Itu PrintinGo?
**PrintinGo** adalah website profil perusahaan (*company profile*) untuk jasa percetakan bisnis (B2B) yang melayani pembuatan kemasan produk, brosur, stiker label, banner, kalender, hingga perlengkapan kantor.

Website ini dibuat agar pemilik usaha, tim pengadaan (*procurement*), atau panitia acara bisa langsung melihat pilihan produk cetak, mengecek perkiraan harga mulai dan contoh hasil produksi asli, lalu menanyakan hitungan harga lewat WhatsApp tanpa proses yang berbelit.

### 2. Apa Saja yang Ada di Website Ini?
Website ini terdiri dari **5 halaman utama** yang bisa dibuka langsung dari menu di bagian atas:

- **Home (`/`):** Halaman depan yang merangkum kebutuhan cetak paling umum, 6 produk yang paling sering dipesan lengkap dengan perkiraan harga mulai, alasan cetak di workshop sendiri, contoh hasil produksi, cara order, ulasan pelanggan, dan daftar pertanyaan yang sering ditanyakan (FAQ).
- **About Us (`/about`):** Cerita singkat kenapa PrintinGo berdiri, fakta kapasitas operasional, 4 standar kerja (termasuk pengecekan file sebelum cetak dan garansi komplain 2×24 jam), serta gambaran mesin dan workshop produksi.
- **Services (`/services`):** Daftar lengkap kategori produk cetak (*Packaging & Label, Promosi Usaha, Kantor & Sekolah, Event & Display, Undangan & Personal*) lengkap dengan info bahan, minimal order, estimasi waktu pengerjaan, panduan format file cetak, serta halaman detail per layanan.
- **Our Projects (`/projects`):** Galeri contoh hasil cetak asli yang bisa disaring berdasarkan jenis produknya (*Packaging, Promosi, Stiker & Label, Kalender & Kantor, Event*), lengkap dengan jumlah pesanan, bahan, finishing, dan lama pengerjaan.
- **Contact Us (`/contact`):** Jalur cepat chat admin via WhatsApp, formulir permintaan harga yang otomatis menyusun draf pesan WhatsApp, alamat lengkap workshop di Pulogadung, jam operasional, dan peta lokasi.

### 3. Alur Penggunaan bagi Calon Klien
1. **Pilih kebutuhan cetak:** Buka halaman **Home** atau **Services** untuk melihat produk, pilihan bahan, minimal order, dan estimasi waktu.
2. **Cek contoh hasil cetak:** Buka **Our Projects** untuk melihat dokumentasi hasil produksi asli dan spesifikasi pengerjaan sebelumnya.
3. **Kirim spesifikasi lewat WhatsApp atau Form:** Klik tombol oranye **Tanya Harga via WhatsApp** atau isi formulir di halaman **Contact Us** (sebutkan produk, jumlah, ukuran, dan target tanggal).
4. **Terima pengecekan file & penawaran:** Tim admin memeriksa file desain (atau membantu opsi desain jika belum punya) lalu mengirimkan rincian harga sebelum produksi dimulai.

---

## Bagian 2: Dokumentasi Teknis (Untuk Developer)

### 1. Tech Stack
Seluruh library di bawah ini sesuai dengan isi `frontend/package.json`:

- **Framework & Build Tool:** React 19, Vite 8
- **Routing:** React Router DOM 7
- **Styling:** Tailwind CSS 3, PostCSS, Autoprefixer
- **Animasi:** Framer Motion 14
- **Ikon:** Lucide React
- **Linter:** Oxlint

### 2. Design System
Aturan visual lengkap terdokumentasi di [`DESIGN.md`](../DESIGN.md) menggunakan skema warna **60-30-10 B2B Korporat & Offset**:

- **60% Dominan:** Putih Bersih (`#FFFFFF`) dan Abu Muda (`#F8FAFC`) dengan garis pemisah tipis (`#E2E8F0`).
- **30% Identitas Brand:** Biru Navy Gelap (`#0F172A`) dan Navy Surface (`#1E293B`) untuk banner hero, heading utama, kartu info teknis, dan footer.
- **10% Aksen Aksi:** Oranye Terang (`#F97316`, hover `#EA580C`) dikunci **khusus** untuk tombol CTA utama (WhatsApp / permintaan harga) dan penanda interaktif aktif.
- **Tipografi & Skala:** `Plus Jakarta Sans` (teks paragraf `#334155`, teks meta `#64748B`), diatur proporsional untuk 100% zoom desktop (`1280px–1440px`) dengan kontainer `max-w-6xl`.

### 3. Struktur Proyek

```text
frontend/
├── public/
│   └── images/                 # Foto asli workshop, produk, dan dokumentasi hasil cetak
├── src/
│   ├── assets/                 # Aset statis yang di-bundle oleh Vite
│   ├── components/
│   │   ├── common/             # Komponen bersama (Button, CountUp, FloatingWhatsApp, StickyMobileCta)
│   │   ├── home/               # Seksi Homepage (Hero, Categories, FeaturedProducts, WhyHere, Portfolio, OrderProcess, Testimonials, Faq, ClosingWorkshopCta)
│   │   └── layout/             # Layout global (Layout, Navbar, Footer)
│   ├── constants/              # Token warna (colors.js) & data navigasi/kontak (navigation.js)
│   ├── data/                   # Data katalog, studi kasus, dan spesifikasi fasilitas (mockData.js)
│   ├── pages/                  # Halaman rute (Home, About, Services, ServiceDetail, Projects, ProjectDetail, Contact, NotFound)
│   ├── utils/                  # Generator tautan WhatsApp pre-filled (whatsapp.js)
│   ├── App.jsx                 # Konfigurasi React Router
│   ├── index.css               # Directive Tailwind & utilitas CSS global
│   └── main.jsx                # Entry point React DOM
├── .env.example                # Contoh variabel lingkungan
├── index.html                  # Entry point HTML & metadata dasar
├── package.json                # Daftar dependensi dan script
└── tailwind.config.js          # Konfigurasi tema Tailwind
```

### 4. Cara Menjalankan di Lokal (Getting Started)
Pastikan **Node.js** (disarankan v18+) sudah terpasang, lalu jalankan perintah dari dalam folder `frontend/`:

```bash
cd frontend
npm install
```

Buat file `.env` dari `.env.example` untuk mengatur nomor WhatsApp tujuan (format internasional tanpa tanda `+` atau spasi):

```env
VITE_WHATSAPP_NUMBER=6281288402190
```

Perintah yang tersedia di `frontend/package.json`:

```bash
npm run dev      # Menjalankan server development lokal (http://localhost:5173)
npm run lint     # Menjalankan pemeriksaan kode dengan oxlint
npm run build    # Membangun bundle production ke folder dist/
npm run preview  # Melihat pratinjau hasil build production secara lokal
```

### 5. Catatan Sebelum Rilis (Pre-Launch)
Sebelum melakukan *deploy* ke publik, pastikan hal-hal berikut sudah diganti dengan data asli usaha:

1. **Kontak & WhatsApp:** Isi `VITE_WHATSAPP_NUMBER` di environment variable hosting, lalu perbarui nomor tampilan, email, akun Instagram, jam operasional, dan alamat workshop di `frontend/src/constants/navigation.js`.
2. **Harga Mulai, MOQ & Estimasi:** Perbarui angka dummy harga IDR, minimal order, dan estimasi hari kerja di `FeaturedProductsSection.jsx`, `Services.jsx`, dan `FaqSection.jsx`.
3. **Portofolio & Testimoni:** Ganti nama usaha/klien sampel, spesifikasi proyek, dan kutipan testimoni dengan dokumentasi serta izin klien asli.
4. **SEO & Metadata:** Periksa `<title>`, `<meta name="description">`, favicon, Open Graph image, `robots.txt`, dan `sitemap.xml` pada `frontend/index.html` dan `frontend/public/`.
