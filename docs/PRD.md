# Product Requirements Document (PRD)
## Lernz Academy: Peer-to-Peer Ed-Tech Marketplace

---

### 1. Overview

Lernz Academy adalah platform ed-tech marketplace berbasis web yang menghubungkan siswa dari tingkat Sekolah Dasar (SD), Sekolah Menengah Pertama (SMP), Sekolah Menengah Atas (SMA), hingga Perguruan Tinggi (Kuliah) dengan mahasiswa berprestasi dari perguruan tinggi terkemuka di Indonesia sebagai tutor bimbingan belajar privat.

Permasalahan utama yang diselesaikan adalah tingginya biaya bimbingan belajar konvensional dan kesulitan siswa dalam menemukan mentor yang sesuai dengan kurikulum maupun gaya belajar mereka. Di sisi lain, ribuan mahasiswa berprestasi memiliki kapasitas akademis dan antusiasme mengajar namun kekurangan platform terpercaya untuk menyalurkan keahlian serta mendapatkan penghasilan tambahan yang fleksibel.

Lernz Academy menghadirkan solusi berupa marketplace bimbingan belajar terverifikasi dengan tarif terjangkau (Rp 50.000 – Rp 90.000/jam), pencarian berbasis jenjang dan spesialisasi materi, transparansi profil tutor, alur pemesanan kelas terintegrasi, serta jembatan komunikasi langsung via WhatsApp. Tujuan utamanya adalah mendemokratisasi akses pendidikan berkualitas bagi siswa dan memberdayakan mahasiswa sebagai agen pencerdas bangsa.

---

### 2. Requirements

#### Kebutuhan Fungsional (Functional Requirements)
- **Web-Based & Fully Responsive:** Aplikasi dapat diakses optimal melalui perangkat mobile, tablet, maupun desktop layar lebar tanpa degradasi layout atau fungsionalitas.
- **Role-Based Access Control (RBAC):** Sistem memisahkan hak akses dan navigasi menjadi 3 peran:
  - *Siswa (Student):* Mencari tutor, memfilter data, melihat profil detail, melakukan booking kelas, memantau riwayat pemesanan di dashboard siswa, dan menghubungi tutor yang telah mengonfirmasi.
  - *Tutor:* Mengelola profil dan tarif per jam, meninjau permintaan booking kelas yang masuk, menerima (*Accept*) atau menolak (*Reject*) permintaan, serta memantau jadwal aktif.
  - *Admin:* Memoderasi data akun, memvalidasi identitas tutor, dan mengawasi metrik operasional marketplace.
- **Dynamic Search & Multi-Level Filtering:** Kemampuan menyaring 30 tutor secara instan berdasarkan jenjang (SD, SMP, SMA, Kuliah), nama tutor, universitas asal, mata pelajaran, dan rentang harga.
- **Booking State Machine:** Setiap pemesanan kelas memiliki siklus status yang terkelola secara konsisten: `Menunggu Konfirmasi` → `Diterima` / `Ditolak` → `Selesai`.
- **Media Asset Integration:** Memanfaatkan seluruh aset yang telah tersedia di repositori: 30 foto autentik tutor, video preview interaktif, ilustrasi fotografi belajar nyata, serta mockup aplikasi seluler.

#### Kebutuhan Non-Fungsional (Non-Functional Requirements)
- **Performa & Kecepatan:** Waktu muat halaman awal di bawah 1,5 detik dengan optimasi gambar otomatis (Next.js Image) dan Server Components.
- **Keamanan Data & Validasi:**
  - Enkripsi password menggunakan algoritma hashing standar industri (*bcrypt* / *scrypt*).
  - Manajemen sesi melalui *HTTP-only, Secure, SameSite* cookies untuk mencegah serangan XSS dan CSRF.
  - Validasi ketat seluruh payload input di sisi server menggunakan *Zod*.
  - Penerapan HTTP Security Headers (Content-Security-Policy, X-Frame-Options, X-Content-Type-Options).
- **Keandalan Database:** Penggunaan Drizzle ORM dengan PostgreSQL terkelola (Neon Serverless) yang mendukung koneksi nir-server (*serverless pooling*) serta fallback pengujian lokal yang terisolasi.

---

### 3. Core Features

#### A. Halaman Beranda (Landing Page)
- **Header & Navigasi Responsif:** Logo resmi Lernz Academy, navigasi tautan halus (*smooth scroll*), tombol CTA Masuk/Daftar, serta indikator profil pengguna aktif ketika sudah login.
- **Hero Section Dinamis:**
  - Headline proposisi nilai akademis dengan ornamen visual khas Lernz.
  - Bilah pencarian instan (*real-time search bar*) dengan auto-suggest mata pelajaran dan universitas.
  - Integrasi visual mockup perangkat seluler (`lernzmockupphone.png`) dan pemicu modal cuplikan video bimbingan belajar (`withkaksarah.mp4`, `matematikalearning.mp4`).
- **Katalog 30 Tutor Terverifikasi:**
  - Bilah filter kategori interaktif: `Semua`, `SD`, `SMP`, `SMA`, `Kuliah`.
  - Kartu profil tutor lengkap dengan foto potret asli, nama, logo universitas, jurusan, badge jenjang, rating bintang, spesialisasi materi, tarif per jam, dan tombol "Lihat Profil".
- **Modal Detail Profil Tutor:**
  - Bio lengkap tutor, rekam jejak universitas, metode pengajaran, ulasan siswa, dan tombol "Pesan Kelas Sekarang".
- **Fitur Unggulan (Why Choose Us):** Tiga kartu pilar utama (Harga Terjangkau, Tutor Terseleksi, Jadwal Fleksibel) dengan ikon ramah dan latar kontras lembut.
- **Tentang Kami (About Us):** Penjelasan visi-misi platform dilengkapi fotografi siswa belajar asli (`studentlearning1.jpg`, `studentlearning2.jpg`).
- **Testimoni Nyata:** Kutipan ulasan siswa kelas 12 dan persiapan perguruan tinggi dengan kartu kutipan interaktif.
- **Footer Komprehensif:** Tautan navigasi, informasi legal/akademis, dan keterangan hak cipta.

#### B. Sistem Inti Pemesanan (Core Booking System)
- **Modal Formulir Booking:**
  - Pemilihan tanggal dan jam bimbingan belajar.
  - Pemilihan mata pelajaran spesifik yang diajarkan tutor.
  - Catatan/kebutuhan materi siswa (misal: "Persiapan Penilaian Akhir Semester Matematika Bab Turunan").
  - Ringkasan estimasi biaya dan konfirmasi pemesanan.
- **Integrasi Jembatan WhatsApp:**
  - Ketika tutor menyetujui pemesanan, sistem secara otomatis mengaktifkan tautan langsung ke WhatsApp tutor dengan template pesan terstruktur berisi nama siswa, materi, dan jadwal yang disepakati.

#### C. Dashboard Siswa (`/dashboard/student`)
- **Ringkasan Aktivitas:** Jumlah kelas aktif, kelas menunggu konfirmasi, dan total jam belajar.
- **Daftar Riwayat Pemesanan:** Tabel/kartu daftar booking interaktif yang menampilkan nama tutor, universitas, foto, materi, waktu pelaksanaan, dan badge status (`Menunggu Konfirmasi`, `Diterima`, `Ditolak`).
- **Aksi Cepat:** Tombol "Hubungi Tutor" via WhatsApp untuk kelas yang telah disetujui, dan opsi pembatalan bagi kelas yang masih menunggu konfirmasi.

#### D. Dashboard Tutor (`/dashboard/tutor`)
- **Pusat Permintaan Masuk:** Daftar booking baru dari siswa dengan detail kebutuhan materi dan jadwal yang diajukan.
- **Kontrol Keputusan:** Tombol aksi sekali klik untuk "Terima" atau "Tolak" sesi.
- **Editor Profil Tutor:** Formulir pembaruan bio, penyesuaian tarif bimbingan per jam, penambahan mata pelajaran keahlian, dan pembaruan informasi kontak WhatsApp.

#### E. Sistem Autentikasi & Akun
- **Modal Masuk & Registrasi:** Formulir terpadu dengan validasi real-time.
- **Pemilihan Peran:** Pengguna baru dapat memilih mendaftar sebagai *Siswa* atau *Tutor*.
- **Manajemen Sesi:** Otentikasi terproteksi dengan auto-redirect ke dashboard yang sesuai berdasarkan peran akun.

---

### 4. User Flow

```mermaid
flowchart TD
    Start([Pengunjung Membuka Platform]) --> Browse[Eksplorasi Tutor & Filter Jenjang]
    Browse --> ViewProfile[Buka Profil Detail Tutor]
    ViewProfile --> ClickBook{Klik 'Pesan Kelas'}
    
    ClickBook -->|Belum Login| AuthModal[Modal Masuk / Daftar]
    AuthModal -->|Sukses| BookingModal[Isi Jadwal & Catatan Belajar]
    ClickBook -->|Sudah Login Siswa| BookingModal
    
    BookingModal --> SubmitBooking[Kirim Permintaan Booking]
    SubmitBooking --> StudentDash[Tampil di Dashboard Siswa: Status 'Menunggu Konfirmasi']
    
    StudentDash -. Notifikasi Masuk .-> TutorDash[Tutor Membuka Dashboard Tutor]
    TutorDash --> Decision{Tutor Memeriksa Permintaan}
    Decision -->|Tolak| Rejected[Status Berubah: 'Ditolak']
    Decision -->|Terima| Accepted[Status Berubah: 'Diterima']
    
    Accepted --> WhatsAppLink[Muncul Tombol 'Hubungi Tutor' WhatsApp di Dashboard Siswa]
    WhatsAppLink --> SessionStarted([Koordinasi Kelas Dimulai])
```

#### Alur Siswa (Student Flow)
1. Siswa mengunjungi platform dan melihat katalog tutor atau menggunakan bilah pencarian di Hero section.
2. Siswa memilih filter jenjang pendidikan (`SD`, `SMP`, `SMA`, `Kuliah`) atau mengetik nama mata pelajaran.
3. Siswa menekan kartu tutor untuk membaca ulasan, latar belakang kampus, dan tarif per jam.
4. Siswa menekan tombol **"Pesan Kelas Sekarang"**.
5. Jika belum memiliki sesi aktif, modal registrasi/login muncul; siswa masuk dengan akun siswa.
6. Siswa melengkapi formulir pemesanan (tanggal sesi, jam, mata pelajaran, catatan materi belajar) lalu mengirimkan permintaan.
7. Sistem mengarahkan siswa ke **Dashboard Siswa** dengan status booking berlabel `Menunggu Konfirmasi`.
8. Ketika tutor menyetujui, label berubah menjadi hijau `Diterima` dan tombol **"Hubungi Tutor via WhatsApp"** menjadi aktif untuk koordinasi pelaksanaan sesi.

#### Alur Tutor (Tutor Flow)
1. Mahasiswa mendaftar dengan memilih peran *Tutor*, mengisi identitas universitas, jurusan, dan nomor WhatsApp aktif.
2. Tutor mengakses **Dashboard Tutor** untuk melengkapi profil (foto, bio pengajaran, dan spesialisasi materi).
3. Saat ada siswa yang memesan kelas, entri baru muncul pada bagian **Permintaan Booking**.
4. Tutor membaca detail materi yang dibutuhkan siswa dan waktu yang diajukan.
5. Tutor menekan tombol **"Terima"** atau **"Tolak"**.
6. Jika diterima, status tersinkronisasi ke siswa dan tutor siap dihubungi melalui pesan otomatis WhatsApp.

#### Alur Pengelola (Admin Flow)
1. Admin mengakses rute terproteksi `/dashboard/admin`.
2. Admin melihat metrik statistik: total pengguna terdaftar (siswa & tutor), jumlah booking aktif, dan volume transaksi per jenjang.
3. Admin memverifikasi keabsahan data tutor baru (status mahasiswa aktif) dan berhak menonaktifkan akun yang melanggar ketentuan.

---

### 5. Architecture

Platform dibangun menggunakan arsitektur modern **Next.js Full-Stack (App Router)** yang memanfaatkan *React Server Components (RSC)* untuk perenderan katalog berkecepatan tinggi, dikombinasikan dengan *Server Actions* dan *Route Handlers* untuk mutasi data yang aman.

```mermaid
graph TD
    subgraph Client["Client Tier (Web Browser)"]
        UI["Next.js App Router UI (Tailwind CSS v4 + Radix)"]
        ClientState["React State & Form Handlers (Zod)"]
    end

    subgraph Server["Application & API Tier (Next.js Server)"]
        Middleware["Auth & Role Guard Middleware"]
        RouteHandlers["API Route Handlers (/api/tutors, /api/bookings, /api/auth)"]
        ServerActions["Server Actions (Booking Mutation, Profile Update)"]
        SessionMgr["Encrypted JWT Session Manager (HTTP-only Cookie)"]
    end

    subgraph Data["Persistence & Storage Tier"]
        Drizzle["Drizzle ORM Engine"]
        PostgresDB[("PostgreSQL Database (Neon Serverless)")]
        LocalStore[("Local Fallback / Test Seed Storage")]
    end

    subgraph External["External Integrations"]
        WhatsApp["WhatsApp Deep-Link API (wa.me)"]
        MediaAssets["Local Media / Static Assets (public/assets/)"]
    end

    UI --> ClientState
    ClientState --> Middleware
    Middleware --> RouteHandlers
    Middleware --> ServerActions
    RouteHandlers --> SessionMgr
    ServerActions --> SessionMgr
    RouteHandlers --> Drizzle
    ServerActions --> Drizzle
    Drizzle --> PostgresDB
    Drizzle -.-> LocalStore
    UI --> MediaAssets
    UI --> WhatsApp
```

---

### 6. Database Schema

```mermaid
erDiagram
    USERS ||--o| TUTORS : "has profile as"
    USERS ||--o{ BOOKINGS : "submits as student"
    TUTORS ||--o{ BOOKINGS : "receives as tutor"
    BOOKINGS ||--o| REVIEWS : "evaluated by"

    USERS {
        uuid id PK
        string name
        string email
        string password_hash
        string role
        string phone
        string image
        timestamp created_at
        timestamp updated_at
    }

    TUTORS {
        uuid id PK
        uuid user_id FK
        string name
        string university
        string major
        string education_level
        string[] subjects
        integer hourly_rate
        text bio
        string photo_url
        decimal rating
        integer review_count
        timestamp created_at
    }

    BOOKINGS {
        uuid id PK
        uuid student_id FK
        uuid tutor_id FK
        string subject
        string education_level
        timestamp session_date
        string session_time
        text notes
        string status
        timestamp created_at
        updated_at timestamp
    }

    REVIEWS {
        uuid id PK
        uuid booking_id FK
        uuid student_id FK
        uuid tutor_id FK
        integer rating
        text comment
        timestamp created_at
    }
```

**USERS**
- uuid id (PK)
- text name
- text email
- text password_hash
- text role
- text phone
- text image
- timestamp created_at
- timestamp updated_at

**TUTORS**
- uuid id (PK)
- uuid user_id (FK)
- text name
- text university
- text major
- text education_level
- text subjects
- integer hourly_rate
- text bio
- text photo_url
- numeric rating
- integer review_count
- timestamp created_at

**BOOKINGS**
- uuid id (PK)
- uuid student_id (FK)
- uuid tutor_id (FK)
- text subject
- text education_level
- timestamp session_date
- text session_time
- text notes
- text status
- timestamp created_at
- timestamp updated_at

**REVIEWS**
- uuid id (PK)
- uuid booking_id (FK)
- uuid student_id (FK)
- uuid tutor_id (FK)
- integer rating
- text comment
- timestamp created_at

---

### 7. Tech Stack

- **Frontend:**
  - *Next.js 16 (App Router):* Arsitektur modular dengan Turbopack untuk kompilasi super cepat dan Server Components untuk SEO serta performa tinggi.
  - *React 19 & TypeScript 5:* Keamanan tipe menyeluruh dan manajemen komponen deklaratif.
  - *Tailwind CSS v4 & Lucide React:* Sistem utilitas styling modern berkecepatan tinggi dengan ikonografi outline yang elegan.
  - *Radix UI / Shadcn UI:* Primitif komponen aksesibel untuk Dialog, Dropdown, Card, dan Avatar.
- **Backend:**
  - *Next.js Server Actions & Route Handlers:* Komunikasi data full-stack tanpa latensi overhead server terpisah.
  - *Zod:* Validasi skema tipe data ketat pada semua rute API dan formulir klien.
- **Database & ORM:**
  - *PostgreSQL via Neon Serverless:* Basis data relasional tangguh yang mendukung penskalaan dinamis dan koneksi serverless pooling.
  - *Drizzle ORM:* Pemetaan relasi berbasis tipe TypeScript yang ringan, tanpa beban binary runtime berat, serta performa kueri optimal.
- **Authentication & Security:**
  - *Custom Secure Session System / Better-Auth Adapter:* Sesi berbasis token terenkripsi dalam HTTP-only cookie dengan hashing password menggunakan *bcrypt* / *scrypt*.
  - *Role-based Middleware:* Menjaga proteksi akses halaman dashboard siswa dan tutor.
- **Deployment:**
  - *Vercel:* Hosting resmi Next.js dengan Edge Network global dan integrasi langsung ke repositori GitHub.

---

### 8. Design Guidelines

Sistem antarmuka Lernz Academy menggunakan tema visual **"Warm Earth + Ink"** yang dirancang untuk menciptakan kesan akademis yang berwibawa, hangat, dan ramah bagi pelajar, berbeda dari tema korporat kaku pada umumnya.

**Palet Warna (Color Palette):**
- **Warna Primer:** Forest Green (`#1A4731` / `hsl(150, 46%, 19%)`) - Melambangkan pertumbuhan intelektual, stabilitas akademis, dan rasa aman. Digunakan pada elemen navigasi utama, tombol primer, judul aksen, dan identitas merek.
- **Warna Sekunder:** Golden Amber / Warm Yellow (`#F4A90A` / `hsl(41, 92%, 50%)`) - Melambangkan energi, antusiasme belajar, dan optimisme. Digunakan untuk bintang rating, badge prestasi, tombol penawaran khusus, dan sorotan teks interaktif.
- **Warna Netral:** 
  - Warm Cream (`#FAF7F2` / `hsl(40, 33%, 97%)`) - Sebagai latar belakang utama yang memberikan kenyamanan optik saat membaca dalam durasi lama tanpa menyilaukan mata.
  - Ink Deep Slate (`#1C1917` / `hsl(24, 10%, 10%)`) - Tipografi dengan kontras rasio tinggi yang memenuhi standar keterbacaan WCAG AAA.
  - Soft Card Muted Tint (`#F5F0E8` & `#E8F3EE`) - Latar belakang kartu fitur dan komponen pelengkap.

**Tipografi:**
- Headings: *Plus Jakarta Sans* (Extrabold 800 & Bold 700) untuk memberi karakter percaya diri dan modern.
- Body: *DM Sans* (Regular 400 & Medium 500) untuk kenyamanan membaca konten deskripsi dan data profil.

---

### 9. Development Process Flow

`Planning → Designing → Frontend Dev → Backend Dev → Integration → Testing`

- **Planning:**
  - Menganalisis repositori historis (`4ff46af~1`), memulihkan metadata 30 tutor, menginventarisasi aset media (`public/assets/`), dan menetapkan batasan cakupan MVP.
- **Designing:**
  - Merancang arsitektur Drizzle schema relasional (`users`, `tutors`, `bookings`, `reviews`).
  - Menyusun tata letak visual komponen interaktif (filter kategori, modal profil, formulir booking, dan dashboard dua sisi).
- **Frontend Dev:**
  - Mengonversi `Tutors.tsx` dari 4 mock statis menjadi komponen grid 30 tutor dinamis dengan pencarian teks dan filter jenjang instan.
  - Memperkaya `Hero.tsx`, `About.tsx`, dan `Features.tsx` dengan integrasi video showcase (`.mp4`), device mockup (`lernzmockupphone.png`), dan foto siswa asli.
  - Membangun komponen UI `BookingModal.tsx`, antarmuka `/dashboard/student`, serta antarmuka `/dashboard/tutor`.
- **Backend Dev:**
  - Mengonfigurasi `src/db/schema.ts` dan `src/db/index.ts` dengan Drizzle ORM.
  - Menulis berkas database seeder `src/db/seed.ts` untuk memigrasi 30 data tutor lengkap dengan referensi foto lokal.
  - Mengimplementasikan rute otentikasi aman (`/api/auth/register`, `/api/auth/login`, `/api/auth/logout`) serta enkripsi sesi cookie.
  - Mengimplementasikan endpoint API bimbingan (`/api/tutors`, `/api/bookings`).
- **Integration:**
  - Menghubungkan formulir registrasi & login pada `Navbar.tsx` dengan API otentikasi.
  - Mengintegrasikan aksi pemesanan kelas dari modal profil ke rute booking dan dashboard siswa.
  - Menghubungkan mutasi persetujuan status booking pada dashboard tutor ke database serta pembuatan tautan instan WhatsApp.
- **Testing:**
  - Menjalankan uji tipe TypeScript komprehensif (`tsc --noEmit`).
  - Menjalankan kompilasi produksi Turbopack (`npm run build`).
  - Uji fungsional menyeluruh: pencarian dan filter 30 tutor, alur login siswa & tutor, siklus booking kelas, dan verifikasi tautan komunikasi WhatsApp.
