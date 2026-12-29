import { useEffect, useState } from 'react'
import { ArrowRight, BriefcaseBusiness, CheckCircle2, Clock3, FileText, GraduationCap, LoaderCircle } from 'lucide-react'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { beginAttempt, getCurrentUser, getParticipantProfile, getQuestionBank } from './api.js'
import { majors, sections } from './questionBank.js'
import TestPage from './TestPage.jsx'
import { DashboardPage, ParticipantDataPage, ProfilePage } from './ParticipantPages.jsx'
import { ParticipantShell } from './CheckupShell.jsx'
import { CheckupHistory, CheckupInstructions, CheckupResult, CheckupSelection } from './CheckupScreens.jsx'

const slug = (major) => major.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const fromSlug = (value) => majors.find((major) => slug(major) === value)

function Loading() {
  return <div className="grid min-h-[45vh] place-items-center text-sm font-semibold text-forest"><span className="flex items-center gap-2"><LoaderCircle className="h-5 w-5 animate-spin" />Memuat Check Up...</span></div>
}

function ErrorState({ message }) {
  return <div className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-8 text-center"><p className="font-bold text-ink">{message}</p><a href="/checkup" className="mt-5 inline-flex rounded-full bg-forest px-5 py-2.5 text-sm font-bold text-white">Kembali ke Check Up</a></div>
}

function CheckupHome() {
  return <main className="container-x py-10 md:py-16">
    <Reveal className="mx-auto max-w-3xl text-center"><p className="text-xs font-extrabold uppercase tracking-[.15em] text-forest">Persiapan karier INOCHECKUP</p><h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-ink md:text-5xl">Kenali kesiapanmu untuk magang atau bekerja</h1><p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#52625b] md:text-base">Kerjakan tes sesuai jurusan untuk melihat kemampuan yang sudah kuat dan hal yang bisa kamu persiapkan berikutnya.</p></Reveal>
    <div className="mx-auto mt-9 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">{majors.map((major, index) => <Reveal key={major} delay={index * 0.04}><a href={`/checkup/${slug(major)}`} className="group flex min-h-40 flex-col justify-between rounded-3xl border border-line bg-white p-5 transition hover:-translate-y-1 hover:border-forest/30 hover:shadow-lg hover:shadow-forest/10"><span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-mint text-forest"><BriefcaseBusiness className="h-5 w-5" /></span><span className="mt-5 flex items-center justify-between gap-3"><strong className="text-lg font-extrabold text-ink">{major}</strong><ArrowRight className="h-5 w-5 text-forest transition-transform group-hover:translate-x-1" /></span></a></Reveal>)}</div>
    <div className="mx-auto mt-8 max-w-5xl rounded-3xl bg-forest p-5 text-white sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-7"><div><p className="font-extrabold">Tes terdiri dari tiga bagian</p><p className="mt-1 text-sm text-white/70">Dasar, teknis, dan profesional. Hasil bisa kamu lihat setelah selesai.</p></div><a href="/checkup/riwayat" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-lime hover:underline sm:mt-0">Lihat riwayat tes <ArrowRight className="h-4 w-4" /></a></div>
  </main>
}

function InstructionsPage({ major }) {
  const [questionCount, setQuestionCount] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    getQuestionBank({ major }).then((questions) => { if (active) setQuestionCount(questions.length) }).catch(() => { if (active) setError('Petunjuk tes gagal dimuat. Coba muat ulang halaman.') }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [major])

  async function start() {
    const destination = `/checkup/${slug(major)}/tes`
    try {
      const user = await getCurrentUser()
      if (!user) return window.location.assign(`/masuk?next=${encodeURIComponent(destination)}`)
      const profile = await getParticipantProfile(user.email)
      if (!profile) return window.location.assign(`/checkup/data?next=${encodeURIComponent(destination)}`)
      const attempt = await beginAttempt(major, user, profile)
      window.location.assign(`/checkup/${slug(major)}/tes?id=${encodeURIComponent(attempt.id)}`)
    } catch { setError('Tes belum dapat dimulai. Coba lagi beberapa saat.') }
  }

  if (loading) return <Loading />
  return <main className="container-x py-8 md:py-12">
    <a href="/checkup" className="text-sm font-bold text-forest hover:underline">← Pilih jurusan lain</a>
    <Reveal className="mx-auto mt-6 max-w-3xl rounded-3xl border border-line bg-white p-6 sm:p-9">
      <p className="text-xs font-bold uppercase tracking-[.14em] text-forest">Petunjuk tes</p><h1 className="mt-2 text-3xl font-extrabold text-ink md:text-4xl">Check Up {major}</h1>
      <p className="mt-3 text-sm leading-relaxed text-[#52625b]">Tes ini mengukur kesiapan kerja berdasarkan soal pilihan ganda. Kerjakan mandiri dan pilih jawaban yang paling tepat.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-3">{[
        { icon: FileText, title: `${questionCount} soal`, text: 'Satu soal di setiap layar.' },
        { icon: Clock3, title: `${sections.reduce((sum, section) => sum + section.duration, 0)} menit`, text: 'Waktu dibagi per bagian.' },
        { icon: GraduationCap, title: '3 bagian', text: 'Dasar, Teknis, Profesional.' },
      ].map(({ icon: Icon, title, text }) => <div key={title} className="rounded-2xl bg-cream p-4"><Icon className="h-5 w-5 text-forest" /><p className="mt-3 font-extrabold text-ink">{title}</p><p className="mt-1 text-xs text-[#63716a]">{text}</p></div>)}</div>
      <ul className="mt-6 space-y-2 text-sm text-[#52625b]"><li className="flex gap-2"><CheckCircle2 className="h-4 w-4 flex-none text-forest" />Jawaban dan waktu tersimpan otomatis jika halaman dimuat ulang.</li><li className="flex gap-2"><CheckCircle2 className="h-4 w-4 flex-none text-forest" />Bagian akan berpindah otomatis saat waktunya habis.</li><li className="flex gap-2"><CheckCircle2 className="h-4 w-4 flex-none text-forest" />Kamu dapat menandai soal yang ingin diperiksa kembali.</li></ul>
      {error && <p role="alert" className="mt-4 text-sm font-semibold text-[#b44d40]">{error}</p>}
      <button type="button" onClick={start} className="mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 text-sm font-bold text-white transition hover:bg-[#235a4d] sm:w-auto">Mulai tes <ArrowRight className="h-4 w-4" /></button>
    </Reveal>
  </main>
}

export default function CheckupApp() {
  const path = decodeURIComponent(window.location.pathname)
  const parts = path.split('/').filter(Boolean)
  let content
  if (path === '/checkup' || path === '/checkup/') content = <CheckupSelection />
  else if (path === '/checkup/dashboard') content = <DashboardPage />
  else if (path === '/checkup/data') content = <ParticipantDataPage />
  else if (path === '/checkup/riwayat') content = <CheckupHistory />
  else if (path === '/checkup/profil') content = <ProfilePage />
  else if (parts[1] === 'hasil' && parts[2]) content = <CheckupResult attemptId={parts[2]} />
  else {
    const major = fromSlug(parts[1] || '')
    if (!major) content = <main className="container-x py-16"><ErrorState message="Jurusan Check Up tidak ditemukan." /></main>
    else if (parts[2] === 'tes') content = <TestPage major={major} />
    else content = <CheckupInstructions major={major} />
  }
  const major = fromSlug(parts[1] || '')
  const active = path === '/checkup/dashboard' ? 'dashboard' : path === '/checkup/riwayat' ? 'history' : path === '/checkup/profil' || path === '/checkup/data' ? 'profile' : parts[1] === 'hasil' ? 'start' : major && parts[2] !== 'tes' ? 'start' : null
  const participantContent = active ? <ParticipantShell active={active}>{content}</ParticipantShell> : content
  return <div className="min-h-screen overflow-x-clip bg-cream text-ink"><Navbar />{participantContent}<Footer /></div>
}
