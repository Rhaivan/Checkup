# Kelasku - halaman depan e-learning

React 18 + Vite + Tailwind CSS 3 + Framer Motion.

## Menjalankan

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # hasil di dist/
```

## Struktur

```
src/
  main.jsx               titik masuk (MotionConfig: hormati "kurangi gerakan")
  App.jsx
  index.css              Tailwind + kelas bantu
  data/content.js        SEMUA teks, angka, kategori, kursus (edit di sini)
  pages/HomePage.jsx     menyusun urutan bagian halaman
  sections/              satu file per bagian halaman
    Hero, Categories, Courses, VideoStats, Packages, Partners,
    HowItWorks, Instructors, Testimonials, AppPromo, Blog
  components/
    layout/              TopBar, Navbar, Footer
    ui/                  Reveal, Stagger, Tilt, Magnetic, CountUp,
                         Marquee, Button, SectionHeader, ScrollProgress
```

## Animasi

- Bar progres scroll, navbar sembunyi saat scroll turun dan muncul saat naik
- Judul hero muncul kata demi kata, lingkaran parallax, kartu melayang
- Reveal saat scroll (naik, kiri, kanan, zoom, blur) dan stagger per kartu
- Kartu miring 3D mengikuti kursor, tombol magnetik dengan kilau
- Angka menghitung naik, logo mitra bergulir (marquee), mockup ponsel berputar mengikuti scroll

## Catatan

- Angka statistik dan teks dalam [kurung siku] hanya contoh. Ganti di `src/data/content.js`.
- Foto: ganti panel "Foto pelajar", thumbnail video, dan foto instruktur dengan `<img>`.
