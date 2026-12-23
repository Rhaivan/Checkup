import {
  Code, Palette, Bot, Megaphone, Briefcase,
} from 'lucide-react'

/*
 * Semua isi halaman ada di file ini.
 * Angka (value) dan teks dalam [kurung siku] hanya CONTOH: ganti dengan data asli Anda.
 */

export const navLinks = [
  { label: 'Beranda', href: '/#beranda' },
  { label: 'Tentang', href: '/tentang' },
  { label: 'Instruktur', href: '/#instruktur' },
  { label: 'Blog', href: '/blog' },
  { label: 'Kontak', href: '/kontak' },
]

export const heroStats = [
  { value: 20, suffix: 'k+', label: 'Kursus online' },
  { value: 50, suffix: 'k+', label: 'Pelajar' },
  { value: 4.9, suffix: '/5', decimals: 1, label: 'Rating rata-rata' },
]

export const categories = [
  { name: 'Perkantoran', icon: Briefcase, tone: 'bg-[#e3efe6]' },
  { name: 'RPL', icon: Code, tone: 'bg-mint' },
  { name: 'TKJ', icon: Bot, tone: 'bg-[#f6e8d2]' },
  { name: 'DKV', icon: Palette, tone: 'bg-[#e0ebf2]' },
  { name: 'Pemasaran/Marketing', icon: Megaphone, tone: 'bg-[#e3efe6]' },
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

import itbLogo from '../img/itebe.png'
import smkn4Logo from '../img/opat.png'
import unpadLogo from '../img/unpad.png'
import uiLogo from '../img/ui.png'
import ugmLogo from '../img/ugm.png'
import upiLogo from '../img/upi.png'

export const partners = [
  { name: 'Institut Teknologi Bandung', shortName: 'ITB', logo: itbLogo },
  { name: 'SMKN 4 Bandung', shortName: 'SMKN 4 Bandung', logo: smkn4Logo },
  { name: 'Universitas Padjadjaran', shortName: 'UNPAD', logo: unpadLogo },
  { name: 'Universitas Indonesia', shortName: 'UI', logo: uiLogo },
  { name: 'Universitas Gadjah Mada', shortName: 'UGM', logo: ugmLogo },
  { name: 'Universitas Pendidikan Indonesia', shortName: 'UPI', logo: upiLogo },
]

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
  { tag: 'Produktivitas', title: '5 cara menjaga fokus saat belajar online', meta: 'Tim INOCHECKUP · 12 Desember 2026', tone: 'bg-[#e0ebf2]' },
  { tag: 'Karier', title: 'Bangun portofolio pertamamu selagi belajar', meta: 'Tim INOCHECKUP · 8 Desember 2026', tone: 'bg-[#f6e8d2]' },
  { tag: 'Teknologi', title: 'Mengenal AI dan cara memakainya untuk belajar', meta: 'Tim INOCHECKUP · 2 Desember 2026', tone: 'bg-mint' },
  { tag: 'Panduan', title: 'Menyusun target belajar yang realistis', meta: 'Tim INOCHECKUP · 25 November 2026', tone: 'bg-[#e3efe6]' },
]

export const footerColumns = [
  { title: 'Tautan cepat', links: ['Beranda', 'Kursus', 'Instruktur', 'Blog'] },
  { title: 'Kategori populer', links: ['Pemrograman', 'Desain', 'Bisnis', 'Ilmu Data'] },
  { title: 'Bantuan', links: ['Pusat bantuan', 'Kebijakan privasi', 'Syarat dan ketentuan', 'Kontak'] },
]
