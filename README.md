
# BelajarPas — Kuis Gaya Belajar

BelajarPas adalah aplikasi web sederhana yang membantu siswa SMA dan mahasiswa mengenali kecenderungan gaya belajar mereka melalui kuis interaktif.

## Fitur

- Kuis interaktif dengan 8 pertanyaan.
- Tiga kategori gaya belajar: Visual, Auditori, dan Kinestetik.
- Perhitungan skor otomatis berdasarkan jawaban.
- Hasil kuis beserta tips belajar sesuai kategori.
- Form nama dan email dengan validasi input.
- Penyimpanan data sementara menggunakan Session Storage.
- Landing page responsif.
- Fitur mengulang kuis dari awal.

## Teknologi yang Digunakan

- Next.js
- React
- TypeScript
- Tailwind CSS
- Session Storage

## Cara Menjalankan Project

Clone repository:

```bash
git clone https://github.com/username/belajarpas.git
```

Masuk ke direktori project:

```bash
cd belajarpas
```

Install dependencies:

```bash
npm install
```

Jalankan development server:

```bash
npm run dev
```

Buka http://localhost:3000 melalui browser.

## Struktur Project

```text
src/
├── app/
│   ├── form/
│   ├── quiz/
│   ├── result/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
└── lib/
    └── quiz.ts
```

## Catatan

Project ini dikembangkan sebagai bagian dari tugas seleksi pengembangan produk digital.

Data nama, email, dan jawaban kuis hanya disimpan sementara di Session Storage browser. Aplikasi tidak menggunakan backend maupun database.

Hasil kuis merupakan gambaran preferensi belajar berdasarkan jawaban pengguna, bukan diagnosis ilmiah atau penilaian mutlak terhadap kemampuan belajar.
