# Lernz Academy

> **Pemberitahuan Prototype:** Proyek ini dikembangkan sebagai karya Technopreneurship dan berfungsi sebagai platform Minimum Viable Product (MVP) berfitur penuh untuk bimbingan belajar privat peer-to-peer di Indonesia.

Lernz Academy adalah platform ed-tech yang menjembatani kebutuhan bimbingan belajar siswa dengan keahlian mahasiswa berprestasi dari perguruan tinggi terkemuka di Indonesia (UI, ITB, UGM, ITS, Unair, UB, Undip, IPB, Unpad, dan lainnya).

Platform ini telah dimigrasikan dan dikembangkan menjadi arsitektur full-stack Next.js dengan dukungan Drizzle ORM, autentikasi sesi aman, katalog 30 tutor autentik, alur pemesanan kelas interaktif, serta dual dashboard untuk siswa dan tutor.

---

## Fitur Utama

- **Katalog 30 Tutor Autentik:** Direktori lengkap 30 profil tutor dengan foto asli, universitas asal, jurusan, spesialisasi mata pelajaran, rating, jumlah ulasan, dan tarif per jam.
- **Pencarian dan Filter Multi-Jenjang:** Filter cepat berdasarkan jenjang pendidikan (Semua, SD, SMP, SMA, Kuliah) dan pencarian teks waktu nyata berdasarkan nama tutor, mata pelajaran, universitas, atau program studi.
- **Cuplikan Video Pembelajaran Interaktif:** Modal pemutar video tertanam untuk melihat demonstrasi pengajaran langsung (Kak Sarah dan simulasi matematika interaktif).
- **Alur Pemesanan Kelas Mandiri:** Formulir pemesanan terintegrasi dengan pemilih tanggal, jam bimbingan, catatan kebutuhan belajar, dan estimasi biaya per sesi.
- **Autentikasi Sesi Aman:** Autentikasi berbasis cookie httpOnly dengan penandatanganan HMAC SHA-256 dan hash password scrypt menggunakan pustaka kriptografi native Node.js.
- **Dashboard Siswa:** Memantau status pemesanan sesi belajar (Menunggu Konfirmasi, Diterima, Selesai), histori bimbingan, serta tautan langsung ke WhatsApp tutor untuk koordinasi teknis.
- **Dashboard Tutor:** Menerima permintaan bimbingan masuk dari siswa, meninjau catatan materi, menyetujui sesi, dan menghubungkan komunikasi langsung dengan siswa melalui WhatsApp.

---

## Tampilan Antarmuka (Screenshots)

### 1. Halaman Utama (Hero & Navigasi)
![Halaman Utama Lernz Academy](/public/assets/screenshots/lernz_landing_hero.png)

### 2. Katalog 30 Tutor dengan Filter Jenjang
![Katalog Tutor](/public/assets/screenshots/lernz_tutors_catalog.png)

### 3. Modal Profil Lengkap Tutor
![Profil Tutor](/public/assets/screenshots/lernz_tutor_profile_modal.png)

### 4. Modal Pemesanan Kelas Privat
![Pemesanan Kelas](/public/assets/screenshots/lernz_booking_modal.png)

### 5. Dashboard Siswa
![Dashboard Siswa](/public/assets/screenshots/lernz_student_dashboard.png)

### 6. Dashboard Tutor Pengajar
![Dashboard Tutor](/public/assets/screenshots/lernz_tutor_dashboard.png)

---

## Tech Stack dan Arsitektur

| Lapisan | Teknologi | Deskripsi |
|---|---|---|
| **Framework** | Next.js 16 (App Router) | Server-Side Rendering dan API Route Handlers |
| **Bahasa** | TypeScript | Sistem pengetikan statis ketat (Strict mode) |
| **Styling** | Tailwind CSS | Desain responsif bertema Warm Earth + Ink |
| **Komponen UI** | Shadcn UI & Radix UI | Komponen dialog, card, badge, avatar, dan form |
| **Ikonografi** | Lucide React | Ikon modern tanpa simbol emoji |
| **Database & ORM** | Neon PostgreSQL & Drizzle ORM | Schema relasional dengan in-memory resilient fallback |
| **Keamanan** | Native Node.js Crypto | Password hash scrypt dan token HMAC SHA-256 |
| **Testing** | Playwright & Python E2E Suite | Pengujian integrasi otomatis dan verifikasi UI |

---

## Skema Basis Data

Aplikasi didesain menggunakan skema relasional terstruktur pada src/db/schema.ts:

### Tabel users
- id (Text, Primary Key)
- name (Text, Not Null)
- email (Text, Unique, Not Null)
- passwordHash (Text, Not Null)
- role (Text: student atau tutor)
- phone (Text, Not Null)
- createdAt (Timestamp)

### Tabel tutors
- id (Serial, Primary Key)
- userId (Text, Relasi ke users.id)
- name (Text, Not Null)
- university (Text, Not Null)
- major (Text, Not Null)
- subject (Text, Not Null)
- level (Text: SD, SMP, SMA, Kuliah)
- hourlyRate (Integer, Not Null)
- bio (Text, Not Null)
- avatarUrl (Text, Not Null)
- rating (Real, Default 5.0)
- reviewCount (Integer, Default 0)
- whatsappNumber (Text, Not Null)
- isActive (Boolean, Default true)

### Tabel bookings
- id (Text, Primary Key)
- studentId (Text, Relasi ke users.id)
- studentName (Text, Not Null)
- tutorId (Integer, Relasi ke tutors.id)
- tutorName (Text, Not Null)
- subject (Text, Not Null)
- educationLevel (Text, Not Null)
- sessionDate (Text, Not Null)
- sessionTime (Text, Not Null)
- notes (Text)
- status (Text: Menunggu Konfirmasi, Diterima, Ditolak, Selesai)
- tutorPhone (Text, Not Null)
- createdAt (Timestamp)

---

## Daftar Endpoint API

| Metode | Rute Endpoint | Deskripsi |
|---|---|---|
| GET | /api/tutors | Mengambil seluruh tutor, mendukung query level dan q / search |
| GET | /api/tutors/[id] | Mengambil detail spesifik seorang tutor berdasarkan ID |
| POST | /api/auth/register | Mendaftarkan akun baru (siswa atau tutor) |
| POST | /api/auth/login | Autentikasi pengguna dan inisialisasi cookie sesi |
| POST | /api/auth/logout | Menghapus cookie sesi aktif |
| GET | /api/auth/me | Memeriksa data profil pengguna yang sedang login |
| GET | /api/bookings | Mengambil daftar pemesanan milik siswa atau tutor aktif |
| POST | /api/bookings | Mengajukan pemesanan bimbingan belajar baru |
| PATCH | /api/bookings/[id] | Memperbarui status pemesanan (Diterima, Ditolak, Selesai) |
| DELETE | /api/bookings/[id] | Membatalkan pemesanan bimbingan belajar |

---

## Akun Demo untuk Pengujian Cepat

Pada modal Masuk, tersedia tombol pengisian instan satu klik untuk pengujian:

1. **Akun Siswa:**
   - Email: siswa@lernz.academy
   - Password: password123
   - Role: student (dapat memesan kelas dan melihat riwayat jadwal)

2. **Akun Tutor:**
   - Email: bima@lernz.academy
   - Password: password123
   - Role: tutor (dapat menerima pemesanan dan menghubungi siswa via WhatsApp)

---

## Menjalankan Proyek Secara Lokal

### 1. Prasyarat
- Node.js versi 18 atau lebih baru
- npm, pnpm, atau yarn

### 2. Instalasi Dependensi
`ash
npm install
`

### 3. Konfigurasi Lingkungan (Opsional)
Buat file .env.local jika ingin menghubungkan ke database Neon Postgres eksternal:
`nv
DATABASE_URL=postgresql://user:password@ep-sample-123456.us-east-2.aws.neon.tech/lernz?sslmode=require
SESSION_SECRET=kunci_rahasia_sesi_anda_minimal_32_karakter
`
Jika tidak ada konfigurasi database eksternal, sistem secara otomatis menggunakan resilient store in-memory sehingga seluruh fitur tetap berjalan penuh.

### 4. Build dan Jalankan Aplikasi
`ash
# Mode pengembangan dengan live reload
npm run dev

# Atau mode produksi yang dioptimalkan
npm run build
npm run start
`

Buka peramban di http://localhost:3000 untuk mengakses aplikasi.

---

## Lisensi

Proyek ini dilisensikan di bawah naungan MIT License.
