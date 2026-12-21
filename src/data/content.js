import {
  Code, Palette, Bot, GraduationCap, Languages, Megaphone, Briefcase, ChartColumn, HeartPulse,
} from 'lucide-react'

/*
 * Semua isi halaman ada di file ini.
 * Angka (value) dan teks dalam [kurung siku] hanya CONTOH: ganti dengan data asli Anda.
 */

export const navLinks = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Kursus', href: '#kursus' },
  { label: 'Instruktur', href: '#instruktur' },
  { label: 'Blog', href: '#blog' },
  { label: 'Kontak', href: '#kontak' },
]

export const heroStats = [
  { value: 20, suffix: 'k+', label: 'Kursus online' },
  { value: 50, suffix: 'k+', label: 'Pelajar' },
  { value: 4.9, suffix: '/5', decimals: 1, label: 'Rating rata-rata' },
]

export const categories = [
  { name: 'Pemrograman', icon: Code, tone: 'bg-[#e3efe6]' },
  { name: 'Desain', icon: Palette, tone: 'bg-mint' },
  { name: 'Kecerdasan Buatan', icon: Bot, tone: 'bg-[#f6e8d2]' },
  { name: 'Akademik', icon: GraduationCap, tone: 'bg-[#e0ebf2]' },
  { name: 'Bahasa', icon: Languages, tone: 'bg-[#e3efe6]' },
  { name: 'Pemasaran', icon: Megaphone, tone: 'bg-mint' },
  { name: 'Bisnis', icon: Briefcase, tone: 'bg-[#f6e8d2]' },
  { name: 'Ilmu Data', icon: ChartColumn, tone: 'bg-[#e0ebf2]' },
  { name: 'Kesehatan', icon: HeartPulse, tone: 'bg-[#e3efe6]' },
]

export const courses = [
  { title: 'Bootcamp pengembangan web', category: 'Pemrograman', lessons: '[00]', badge: 'Diskon', tone: 'bg-[#e3efe6]' },
  { title: 'Dasar-dasar pengembangan web', category: 'Pemrograman', lessons: '[00]', badge: '', tone: 'bg-mint' },
  { title: 'Esensi analisis data', category: 'Ilmu Data', lessons: '[00]', badge: '', tone: 'bg-[#f6e8d2]' },
  { title: 'AI Agents dan Agentic AI', category: 'Kecerdasan Buatan', lessons: '[00]', badge: 'Diskon', tone: 'bg-[#e0ebf2]' },
]

export const bigStats = [
  { value: 50, suffix: 'k+', label: 'Pelajar terdaftar' },
  { value: 30, suffix: '+', label: 'Negara terjangkau' },
  { value: 4.8, suffix: '/5', decimals: 1, label: 'Rating rata-rata' },
  { value: 200, suffix: '+', label: 'Instruktur ahli' },
]

export const packages = [
  { title: 'Bootcamp pengembangan web' },
  { title: 'Desain grafis, UI/UX, dan motion' },
  { title: 'Paket kursus fondasi' },
]

export const partners = ['[Logo 1]', '[Logo 2]', '[Logo 3]', '[Logo 4]', '[Logo 5]', '[Logo 6]']

export const steps = [
  { title: 'Pilih kursusmu', text: 'Telusuri kategori dan temukan kelas yang cocok dengan tujuanmu.' },
  { title: 'Belajar sesuai ritme', text: 'Tonton materi kapan saja dan ulangi sebanyak yang kamu perlukan.' },
  { title: 'Praktik dan berkembang', text: 'Kerjakan latihan dan proyek untuk mengasah kemampuan.' },
  { title: 'Raih sertifikat', text: 'Selesaikan kursus dan dapatkan sertifikat untuk portofoliomu.' },
]

export const instructors = [
  { name: '[Nama instruktur]', role: '[Jabatan]', tone: 'bg-[#e3efe6]' },
  { name: '[Nama instruktur]', role: '[Jabatan]', tone: 'bg-mint' },
  { name: '[Nama instruktur]', role: '[Jabatan]', tone: 'bg-[#f6e8d2]' },
  { name: '[Nama instruktur]', role: '[Jabatan]', tone: 'bg-[#e0ebf2]' },
]

export const testimonialStats = [
  { value: 50, suffix: 'k+', label: 'Pelajar puas' },
  { value: 95, suffix: '%', label: 'Tingkat penyelesaian' },
]

export const reviews = [
  { text: '[Ulasan pelajar tentang kursus akan tampil di sini.]', author: '[Nama pelajar]', course: '[Kursus yang diikuti]' },
  { text: '[Ulasan pelajar tentang kursus akan tampil di sini.]', author: '[Nama pelajar]', course: '[Kursus yang diikuti]' },
]

export const posts = [
  { tag: 'Belajar', title: '[Judul artikel blog]', meta: '[Penulis] · [Tanggal]', tone: 'bg-[#e3efe6]' },
  { tag: 'Online', title: '[Judul artikel blog]', meta: '[Penulis] · [Tanggal]', tone: 'bg-mint' },
  { tag: 'Pendidikan', title: '[Judul artikel blog]', meta: '[Penulis] · [Tanggal]', tone: 'bg-[#f6e8d2]' },
]

export const footerColumns = [
  { title: 'Tautan cepat', links: ['Beranda', 'Kursus', 'Instruktur', 'Blog'] },
  { title: 'Kategori populer', links: ['Pemrograman', 'Desain', 'Bisnis', 'Ilmu Data'] },
  { title: 'Bantuan', links: ['Pusat bantuan', 'Kebijakan privasi', 'Syarat dan ketentuan', 'Kontak'] },
]
