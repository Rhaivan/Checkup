import { createContext, useContext, useEffect, useState } from 'react'

const translations = {
  id: {
    home: 'Beranda', about: 'Tentang', instructors: 'Instruktur', blog: 'Blog', contact: 'Kontak', signIn: 'Masuk', signUp: 'Daftar sekarang', language: 'Bahasa',
    heroBadge: 'Baru! Belajar kapan saja, di mana saja', heroTitle: 'Bangun keterampilan nyata bersama kursus dari para ahli', heroText: 'Pilih kelas yang sesuai tujuanmu, belajar sesuai ritmemu, dan dapatkan sertifikat setelah selesai.', learnWay: 'Lihat cara belajar', onlineCourses: 'Kursus online', lifetime: 'Akses seumur hidup', certificate: 'Sertifikat', afterComplete: 'setelah lulus', avgRating: 'Rating rata-rata',
    categories: 'Kategori', topCategories: 'Kategori teratas', allCategories: 'Lihat semua kategori', students: 'pelajar',
    aboutCompany: 'Tentang perusahaan', knowPotential: 'Kenali potensimu, siapkan masa depanmu.', aboutText: 'INOCHECKUP adalah platform pembelajaran dan persiapan karier yang membantu kamu mengenali kemampuan, mengembangkan keterampilan, dan menyiapkan diri memasuki dunia kerja.', knowUs: 'Kenali INOCHECKUP',
    discoverPotential: 'Kenali potensimu', developSkills: 'Kembangkan keterampilan', prepareCareer: 'Siapkan langkah karier',
    availableMajors: 'Jurusan yang tersedia', allMajors: 'Lihat semua jurusan', seeMajor: 'Lihat jurusan',
    learningWay: 'Cara belajar', simpleProcess: 'Proses belajar yang sederhana',
    instructorsTitle: 'Bertemu instruktur kelas dunia', allInstructors: 'Lihat semua instruktur',
    testimonials: 'Kata para pelajar dari seluruh Indonesia', satisfiedStudents: 'Pelajar puas', completion: 'Tingkat penyelesaian',
    appTitle: 'Unduh aplikasi dan belajar di mana saja', appText: 'Lanjutkan pelajaranmu dari ponsel, kapan pun ada waktu luang.', appMock: 'Mockup aplikasi',
    latestTips: 'Tips dan kabar terbaru seputar belajar', allNews: 'Lihat semua berita',
    backHome: 'Kembali ke beranda', loginWelcome: 'Senang melihatmu lagi', registerWelcome: 'Mulai perjalananmu', loginSub: 'Masuk untuk melanjutkan perjalanan belajarmu.', registerSub: 'Buat akun gratis dan temukan potensi terbaikmu.', fullName: 'Nama lengkap', namePlaceholder: 'Contoh: Naya Putri', email: 'Email', password: 'Kata sandi', passwordPlaceholder: 'Masukkan kata sandi', passwordMin: 'Minimal 8 karakter', passwordHint: 'Gunakan minimal 8 karakter agar akunmu lebih aman.', remember: 'Ingat saya', forgot: 'Lupa kata sandi?', createAccount: 'Buat akun gratis', loginAccount: 'Masuk ke akun', continueWith: 'atau lanjutkan dengan', already: 'Sudah punya akun?', noAccount: 'Belum punya akun?', loginHere: 'Masuk di sini', registerFree: 'Daftar gratis', dataSafe: 'Data pribadimu aman dan terlindungi', terms: 'Dengan mendaftar, kamu menyetujui', termsLink: 'Syarat & Ketentuan', privacy: 'Kebijakan Privasi',
    explore: 'Jelajahi INOCHECKUP', findField: 'Temukan bidang yang cocok untukmu', chooseMajor: 'Pilih jurusan, mulai berkembang', exploreText: 'Jelajahi kategori belajar dan jurusan yang bisa membantumu membangun keterampilan untuk masa depan.', categoriesTab: 'Kategori', majorsTab: 'Jurusan', chooseInterest: 'Pilih minatmu', learningCategories: 'Kategori belajar', majorAvailable: 'Jurusan yang tersedia', choices: 'pilihan', learningProgram: 'Program belajar', learnMore: 'Pelajari lebih lanjut',
    learningRoom: 'Ruang belajar', blogTitle: 'Blog INOCHECKUP', blogSub: 'Ide, panduan, dan cerita untuk membantumu terus berkembang.', latestArticles: 'Artikel terbaru', articles: 'artikel', topBlog: 'TOP DI BLOG', topCategoriesTitle: 'Kategori teratas', keepInspired: 'Terus cari inspirasi', inspirationText: 'Temukan ide baru untuk langkah belajarmu berikutnya.',
    quickLinks: 'Tautan cepat', popularCategories: 'Kategori populer', help: 'Bantuan', helpCenter: 'Pusat bantuan', privacyPolicy: 'Kebijakan privasi', termsConditions: 'Syarat dan ketentuan', addressEmail: 'Alamat email', signup: 'Daftar', footerDescription: 'Platform yang memverifikasi kelayakan anda untuk masuk ke sebuah perusahaan .', copyright: 'Hak cipta dilindungi.',
  },
  en: {
    home: 'Home', about: 'About', instructors: 'Instructors', blog: 'Blog', contact: 'Contact', signIn: 'Sign in', signUp: 'Sign up', language: 'Language',
    heroBadge: 'New! Learn anytime, anywhere', heroTitle: 'Build real skills with courses from experts', heroText: 'Choose a class that fits your goals, learn at your own pace, and earn a certificate when you finish.', learnWay: 'See how it works', onlineCourses: 'Online courses', lifetime: 'Lifetime access', certificate: 'Certificate', afterComplete: 'upon completion', avgRating: 'Average rating',
    categories: 'Categories', topCategories: 'Top categories', allCategories: 'View all categories', students: 'students',
    aboutCompany: 'About us', knowPotential: 'Know your potential. Prepare for your future.', aboutText: 'INOCHECKUP is a learning and career preparation platform that helps you discover your strengths, develop skills, and get ready for the workplace.', knowUs: 'Discover INOCHECKUP',
    discoverPotential: 'Discover your potential', developSkills: 'Build your skills', prepareCareer: 'Prepare for your career',
    availableMajors: 'Available learning paths', allMajors: 'View all learning paths', seeMajor: 'Explore path',
    learningWay: 'How it works', simpleProcess: 'A simple way to learn',
    instructorsTitle: 'Meet world-class instructors', allInstructors: 'View all instructors',
    testimonials: 'What learners across Indonesia are saying', satisfiedStudents: 'Happy learners', completion: 'Completion rate',
    appTitle: 'Download the app and learn anywhere', appText: 'Pick up where you left off on your phone, whenever you have a moment.', appMock: 'App preview',
    latestTips: 'Tips and updates on learning', allNews: 'View all articles',
    backHome: 'Back to home', loginWelcome: 'Welcome back', registerWelcome: 'Start your journey', loginSub: 'Sign in to continue your learning journey.', registerSub: 'Create a free account and discover your potential.', fullName: 'Full name', namePlaceholder: 'Example: Alex Morgan', email: 'Email', password: 'Password', passwordPlaceholder: 'Enter your password', passwordMin: 'At least 8 characters', passwordHint: 'Use at least 8 characters to help keep your account secure.', remember: 'Remember me', forgot: 'Forgot password?', createAccount: 'Create free account', loginAccount: 'Sign in to your account', continueWith: 'or continue with', already: 'Already have an account?', noAccount: "Don't have an account?", loginHere: 'Sign in here', registerFree: 'Sign up free', dataSafe: 'Your personal data is safe and protected', terms: 'By signing up, you agree to our', termsLink: 'Terms & Conditions', privacy: 'Privacy Policy',
    explore: 'Explore INOCHECKUP', findField: 'Find the field that fits you', chooseMajor: 'Choose a path and start growing', exploreText: 'Explore learning categories and paths to help you build skills for the future.', categoriesTab: 'Categories', majorsTab: 'Learning paths', chooseInterest: 'Choose your interests', learningCategories: 'Learning categories', majorAvailable: 'Available learning paths', choices: 'options', learningProgram: 'Learning program', learnMore: 'Learn more',
    learningRoom: 'Learning hub', blogTitle: 'INOCHECKUP Blog', blogSub: 'Ideas, guides, and stories to help you keep growing.', latestArticles: 'Latest articles', articles: 'articles', topBlog: 'TRENDING', topCategoriesTitle: 'Top categories', keepInspired: 'Find more inspiration', inspirationText: 'Discover a new idea for your next learning step.',
    quickLinks: 'Quick links', popularCategories: 'Popular categories', help: 'Help', helpCenter: 'Help center', privacyPolicy: 'Privacy policy', termsConditions: 'Terms and conditions', addressEmail: 'Email address', signup: 'Sign up', footerDescription: 'A platform that verifies your eligibility to join a company.', copyright: 'All rights reserved.',
  },
}

const LanguageContext = createContext({ lang: 'id', setLang: () => {}, t: (key) => translations.id[key] || key })
const STORAGE_KEY = 'inocheckup-language'

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'id' } catch { return 'id' }
  })
  const setLang = (next) => {
    setLangState(next)
    try { localStorage.setItem(STORAGE_KEY, next) } catch { /* storage may be disabled */ }
    document.documentElement.lang = next
    window.dispatchEvent(new Event('inocheckup-language-change'))
  }
  useEffect(() => { document.documentElement.lang = lang }, [lang])
  return <LanguageContext.Provider value={{ lang, setLang, t: (key) => translations[lang][key] || translations.id[key] || key }}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  return useContext(LanguageContext)
}

export function useExternalLanguage() {
  const [lang, setLang] = useState(() => {
    try { return localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'id' } catch { return 'id' }
  })
  useEffect(() => {
    const update = () => {
      try { setLang(localStorage.getItem(STORAGE_KEY) === 'en' ? 'en' : 'id') } catch { setLang('id') }
    }
    window.addEventListener('inocheckup-language-change', update)
    window.addEventListener('storage', update)
    return () => { window.removeEventListener('inocheckup-language-change', update); window.removeEventListener('storage', update) }
  }, [])
  return { lang, t: (key) => translations[lang][key] || translations.id[key] || key }
}
