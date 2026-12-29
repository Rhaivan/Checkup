import { useEffect, useState } from 'react'
import { ArrowRight, FileText, LoaderCircle, UserRound } from 'lucide-react'
import Reveal from '../components/ui/Reveal.jsx'
import { beginAttempt, getAttempt, getAttempts, getCurrentUser, getParticipantProfile, getQuestionBank, saveParticipantProfile } from './api.js'
import { majors, sections } from './questionBank.js'

const slug = (major) => major.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const internalNext = (value, fallback = '/checkup') => {
  try {
    const parsed = new URL(value || fallback, window.location.origin)
    return parsed.origin === window.location.origin && parsed.pathname.startsWith('/checkup') ? `${parsed.pathname}${parsed.search}${parsed.hash}` : fallback
  } catch { return fallback }
}
const inputClass = 'mt-1.5 min-h-11 w-full rounded-xl border border-line bg-white px-3.5 text-sm text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10'
const labelClass = 'block text-xs font-bold text-[#52625b]'

function PageLoading({ text = 'Memuat data peserta...' }) {
  return <main className="grid min-h-[50vh] place-items-center text-sm font-semibold text-forest"><span className="flex items-center gap-2"><LoaderCircle className="h-5 w-5 animate-spin" />{text}</span></main>
}

function useParticipant() {
  const [state, setState] = useState({ loading: true, user: null, profile: null })
  useEffect(() => {
    let active = true
    async function load() {
      const user = await getCurrentUser()
      if (!user) {
        const next = `${window.location.pathname}${window.location.search}`
        window.location.replace(`/masuk?next=${encodeURIComponent(next)}`)
        return
      }
      const profile = await getParticipantProfile(user.email)
      if (active) setState({ loading: false, user, profile })
    }
    load().catch(() => { if (active) setState({ loading: false, user: null, profile: null }) })
    return () => { active = false }
  }, [])
  return state
}

function FileField({ label, value, onChange, required, error }) {
  return <label className={labelClass}>{label}{required && <span className="text-[#b44d40]"> *</span>}
    <input type="file" accept="application/pdf,.pdf" onChange={onChange} className="mt-1.5 block w-full rounded-xl border border-line bg-white p-2 text-xs file:mr-3 file:rounded-lg file:border-0 file:bg-mint file:px-3 file:py-2 file:text-xs file:font-bold file:text-forest" />
    <span className="mt-1 block text-[11px] font-normal text-[#87928b]">PDF maksimal 2 MB. Demo hanya menyimpan nama file.{value && <span className="block font-semibold text-forest">{value}</span>}</span>
    {error && <span role="alert" className="mt-1 block text-[11px] font-semibold text-[#b44d40]">{error}</span>}
  </label>
}

export function ParticipantDataPage() {
  const { loading, user, profile } = useParticipant()
  const search = new URLSearchParams(window.location.search)
  const next = internalNext(search.get('next'), '/checkup')
  const nextMajorSlug = new URL(next, window.location.origin).pathname.split('/')[2]
  const initialMajor = majors.find((major) => slug(major) === nextMajorSlug) || ''
  const [form, setForm] = useState({ participantType: 'Magang', name: '', email: '', whatsapp: '', city: '', major: initialMajor, schoolName: '', classSemester: '', internshipStart: '', internshipEnd: '', schoolLetterFilename: '', internshipCvFilename: '', lastEducation: '', graduationYear: '', appliedPosition: '', workExperience: '', availableDate: '', employeeCvFilename: '', portfolioFilename: '', consent: false })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [fileErrors, setFileErrors] = useState({})

  useEffect(() => {
    if (user) setForm((current) => ({ ...current, ...(profile || {}), email: user.email, name: profile?.name || user.name || '' }))
  }, [user, profile])

  if (loading) return <PageLoading />
  if (!user) return null
  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.type === 'checkbox' ? event.target.checked : event.target.value }))
  const fileChange = (key) => (event) => {
    const file = event.target.files?.[0]
    if (!file) return
    const message = file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf') ? 'Pilih file PDF.' : file.size > 2 * 1024 * 1024 ? 'Ukuran file maksimal 2 MB.' : ''
    setFileErrors((current) => ({ ...current, [key]: message }))
    if (!message) setForm((current) => ({ ...current, [key]: file.name }))
    else event.target.value = ''
  }
  async function submit(event) {
    event.preventDefault()
    setError('')
    const requiredAttachment = form.participantType === 'Magang' ? form.schoolLetterFilename : form.employeeCvFilename
    if (!requiredAttachment) return setError(form.participantType === 'Magang' ? 'Surat pengantar sekolah wajib dilampirkan.' : 'CV wajib dilampirkan.')
    if (!form.consent) return setError('Persetujuan penggunaan data perlu dicentang.')
    if (form.participantType === 'Magang' && new Date(form.internshipEnd) < new Date(form.internshipStart)) return setError('Tanggal selesai magang harus setelah tanggal mulai.')
    setSaving(true)
    try {
      await saveParticipantProfile(user.email, { ...form, email: user.email })
      window.location.assign(next)
    } catch (cause) { setError(cause.message || 'Data belum berhasil disimpan.') }
    finally { setSaving(false) }
  }

  return <main className="container-x py-7 md:py-10"><div className="mx-auto max-w-3xl">
    <a href="/checkup" className="text-sm font-bold text-forest hover:underline">← Kembali ke Check Up</a>
    <Reveal className="mt-5 rounded-3xl border border-line bg-white p-5 sm:p-8"><p className="text-xs font-bold uppercase tracking-[.14em] text-forest">Data peserta</p><h1 className="mt-1 text-2xl font-extrabold text-ink sm:text-3xl">Lengkapi profil sebelum tes</h1><p className="mt-2 text-sm text-[#63716a]">Informasi ini membantu menampilkan riwayat tes dan hasilmu.</p>
      <form onSubmit={submit} className="mt-6 space-y-6">
        <fieldset><legend className="text-sm font-extrabold text-ink">Status peserta</legend><div className="mt-3 grid grid-cols-2 gap-3">{['Magang', 'Karyawan'].map((type) => <label key={type} className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3 text-sm font-bold ${form.participantType === type ? 'border-forest bg-mint/40 text-forest' : 'border-line text-[#52625b]'}`}><input type="radio" name="participantType" value={type} checked={form.participantType === type} onChange={update('participantType')} className="accent-[#1a453b]" />{type}</label>)}</div></fieldset>
        <section><h2 className="mb-3 text-sm font-extrabold text-ink">Data umum</h2><div className="grid gap-3 sm:grid-cols-2"><label className={labelClass}>Nama lengkap<input className={inputClass} required value={form.name} onChange={update('name')} autoComplete="name" /></label><label className={labelClass}>Email<input className={`${inputClass} bg-cream/70`} required type="email" value={user.email} readOnly /></label><label className={labelClass}>Nomor WhatsApp<input className={inputClass} required type="tel" value={form.whatsapp} onChange={update('whatsapp')} placeholder="08xxxxxxxxxx" /></label><label className={labelClass}>Kota<input className={inputClass} required value={form.city} onChange={update('city')} /></label><label className={`${labelClass} sm:col-span-2`}>Jurusan<select className={inputClass} required value={form.major} onChange={update('major')}><option value="">Pilih jurusan</option>{majors.map((major) => <option key={major}>{major}</option>)}</select></label></div></section>
        {form.participantType === 'Magang' ? <section className="border-t border-line pt-5"><h2 className="mb-3 text-sm font-extrabold text-ink">Informasi magang</h2><div className="grid gap-3 sm:grid-cols-2"><label className={labelClass}>Nama sekolah/kampus<input className={inputClass} required value={form.schoolName} onChange={update('schoolName')} /></label><label className={labelClass}>Kelas/semester<input className={inputClass} required value={form.classSemester} onChange={update('classSemester')} /></label><label className={labelClass}>Tanggal mulai<input className={inputClass} type="date" required value={form.internshipStart} onChange={update('internshipStart')} /></label><label className={labelClass}>Tanggal selesai<input className={inputClass} type="date" required value={form.internshipEnd} onChange={update('internshipEnd')} /></label><FileField label="Surat pengantar sekolah" required value={form.schoolLetterFilename} error={fileErrors.schoolLetterFilename} onChange={fileChange('schoolLetterFilename')} /><FileField label="CV" value={form.internshipCvFilename} error={fileErrors.internshipCvFilename} onChange={fileChange('internshipCvFilename')} /></div></section> : <section className="border-t border-line pt-5"><h2 className="mb-3 text-sm font-extrabold text-ink">Informasi karyawan</h2><div className="grid gap-3 sm:grid-cols-2"><label className={labelClass}>Pendidikan terakhir<input className={inputClass} required value={form.lastEducation} onChange={update('lastEducation')} /></label><label className={labelClass}>Tahun lulus<input className={inputClass} required type="number" min="1950" max={new Date().getFullYear()} value={form.graduationYear} onChange={update('graduationYear')} /></label><label className={labelClass}>Posisi dilamar<input className={inputClass} required value={form.appliedPosition} onChange={update('appliedPosition')} /></label><label className={labelClass}>Pengalaman kerja<input className={inputClass} required value={form.workExperience} onChange={update('workExperience')} placeholder="Contoh: belum ada / 1 tahun" /></label><label className={`${labelClass} sm:col-span-2`}>Tanggal bisa mulai<input className={inputClass} type="date" required value={form.availableDate} onChange={update('availableDate')} /></label><FileField label="CV" required value={form.employeeCvFilename} error={fileErrors.employeeCvFilename} onChange={fileChange('employeeCvFilename')} /><FileField label="Portofolio" value={form.portfolioFilename} error={fileErrors.portfolioFilename} onChange={fileChange('portfolioFilename')} /></div></section>}
        <label className="flex items-start gap-3 border-t border-line pt-5 text-xs leading-relaxed text-[#52625b]"><input type="checkbox" checked={form.consent} onChange={update('consent')} className="mt-0.5 h-4 w-4 accent-[#1a453b]" /><span>Saya menyetujui penggunaan data ini untuk menyimpan hasil dan riwayat Check Up saya.</span></label>
        {error && <p role="alert" className="rounded-xl bg-[#fff0ed] px-3 py-2 text-xs font-semibold text-[#a84235]">{error}</p>}
        <button disabled={saving} className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 text-sm font-bold text-white disabled:opacity-60 sm:w-auto">{saving ? <LoaderCircle className="h-4 w-4 animate-spin" /> : null}{saving ? 'Menyimpan...' : 'Simpan dan lanjutkan'} <ArrowRight className="h-4 w-4" /></button>
      </form>
    </Reveal>
  </div></main>
}

export function HistoryPage() {
  const { loading, user } = useParticipant()
  const [attempts, setAttempts] = useState([])
  const [error, setError] = useState('')
  const [historyLoading, setHistoryLoading] = useState(true)
  useEffect(() => { if (user) getAttempts(user.email).then(setAttempts).catch(() => setError('Riwayat tes gagal dimuat.')).finally(() => setHistoryLoading(false)) }, [user])
  if (loading || historyLoading) return <PageLoading text="Memuat riwayat tes..." />
  if (!user) return null
  return <main className="container-x py-8 md:py-12"><div className="mx-auto max-w-4xl"><Reveal><p className="text-xs font-bold uppercase tracking-[.14em] text-forest">Peserta</p><h1 className="mt-1 text-3xl font-extrabold">Riwayat tes</h1></Reveal>{error && <p role="alert" className="mt-4 text-sm text-[#a84235]">{error}</p>}<div className="mt-6 space-y-3">{attempts.length ? attempts.map((attempt) => <article key={attempt.id} className="flex flex-col justify-between gap-4 rounded-2xl border border-line bg-white p-4 sm:flex-row sm:items-center"><div className="flex items-start gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-forest"><FileText className="h-5 w-5" /></span><div><h2 className="font-extrabold">{attempt.major}</h2><p className="mt-1 text-xs text-[#63716a]">{attempt.status === 'submitted' ? `Nilai ${attempt.finalScore} · ${attempt.rating.label}` : 'Tes belum selesai'} · {new Date(attempt.startedAt).toLocaleDateString('id-ID')}</p></div></div><a href={attempt.status === 'submitted' ? `/checkup/hasil/${encodeURIComponent(attempt.id)}` : `/checkup/${slug(attempt.major)}/tes?id=${encodeURIComponent(attempt.id)}`} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-xl bg-forest px-4 text-xs font-bold text-white">{attempt.status === 'submitted' ? 'Lihat hasil' : 'Lanjutkan tes'} <ArrowRight className="h-4 w-4" /></a></article>) : <div className="rounded-3xl border border-dashed border-line bg-white p-10 text-center text-sm text-[#63716a]">Belum ada tes di riwayatmu.<a href="/checkup" className="mt-3 block font-bold text-forest">Pilih jurusan untuk mulai</a></div>}</div></div></main>
}

export function DashboardPage() {
  const { loading, user, profile } = useParticipant()
  const [attempts, setAttempts] = useState([])
  const [questionCount, setQuestionCount] = useState(0)
  useEffect(() => { if (user) getAttempts(user.email).then(setAttempts).catch(() => {}) }, [user])
  useEffect(() => { if (profile?.major) getQuestionBank({ major: profile.major }).then((questions) => setQuestionCount(questions.length)).catch(() => {}) }, [profile?.major])
  if (loading) return <PageLoading text="Memuat dashboard peserta..." />
  if (!user) return null
  const latest = attempts[0]
  if (!profile) return <main><h1 className="text-3xl font-extrabold tracking-tight text-ink">Selamat datang, {user.name || 'Peserta'}!</h1><p className="mt-2 text-sm text-[#718078]">Lengkapi profil peserta untuk memulai pengujian.</p><a href={`/checkup/data?next=${encodeURIComponent('/checkup/dashboard')}`} className="mt-6 inline-flex min-h-11 items-center rounded-xl bg-forest px-5 text-sm font-bold text-white">Lengkapi Profil</a></main>
  return <main>
    <h1 className="text-3xl font-extrabold tracking-tight text-ink">Selamat datang, {profile.name || user.name}!</h1><p className="mt-2 text-sm text-[#718078]">Siapkan diri Anda untuk mengikuti pengujian sesuai jurusan.</p>
    <section className="mt-9 rounded-3xl border border-line bg-white p-5 shadow-sm shadow-forest/[.025] sm:p-6"><div className="flex items-center justify-between gap-3"><h2 className="text-lg font-extrabold text-ink">Informasi profil</h2><span className="rounded-full bg-mint px-3 py-2 text-xs font-semibold text-forest">Peserta {profile.participantType?.toLowerCase() || 'magang'}</span></div><dl className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">{[['Nama lengkap', profile.name], ['Email', profile.email || user.email], ['Asal sekolah', profile.schoolName || profile.city], ['Username', user.email?.split('@')[0]]].map(([label, value]) => <div key={label}><dt className="text-xs text-[#87928b]">{label}</dt><dd className="mt-1 break-words text-sm font-semibold text-ink">{value || '—'}</dd></div>)}</dl></section>
    <div className="mt-5 grid gap-4 md:grid-cols-2"><section className="rounded-3xl border border-line bg-cream p-5"><p className="text-xs text-[#718078]">Status pengujian</p><h2 className="mt-3 text-2xl font-extrabold text-ink">{latest ? latest.status === 'submitted' ? 'Selesai' : 'Sedang berlangsung' : 'Belum dimulai'}</h2><p className="mt-2 text-sm text-[#718078]">{latest ? latest.status === 'submitted' ? `Nilai terakhir ${latest.finalScore} / 100.` : 'Anda dapat melanjutkan pengujian.' : 'Anda belum mengikuti pengujian.'}</p></section><section className="rounded-3xl border border-line bg-cream p-5"><p className="text-xs text-[#718078]">Jurusan pilihan</p><h2 className="mt-3 text-2xl font-extrabold text-ink">{profile.major || 'Belum dipilih'}</h2><p className="mt-2 text-sm text-[#718078]">{profile.schoolName || profile.appliedPosition || 'Jurusan pengujian peserta'}</p></section></div>
    <section className="mt-5 rounded-3xl border border-line bg-white p-5 shadow-sm shadow-forest/[.025] sm:p-6"><h2 className="text-lg font-extrabold text-ink">Informasi pengujian</h2><p className="mt-2 text-sm text-[#718078]">Tes akan disesuaikan dengan jurusan yang Anda pilih.</p><div className="mt-5 grid items-end gap-5 sm:grid-cols-2 xl:grid-cols-[1fr_1fr_1fr_1.2fr]"><div><p className="text-xs text-[#718078]">Jumlah soal</p><p className="mt-1 text-sm font-semibold text-ink">{questionCount} soal</p></div><div><p className="text-xs text-[#718078]">Durasi</p><p className="mt-1 text-sm font-semibold text-ink">{sections.reduce((total, section) => total + section.duration, 0)} menit</p></div><div><p className="text-xs text-[#718078]">Bentuk tes</p><p className="mt-1 text-sm font-semibold text-ink">Pilihan ganda</p></div><a href={`/checkup/${slug(profile.major || '')}`} className="flex min-h-12 items-center justify-center rounded-xl bg-forest px-4 text-sm font-bold text-white hover:bg-[#183d33]">Mulai Pengujian</a></div><p className="mt-5 rounded-xl bg-mint px-3 py-3 text-[11px] text-forest">Pastikan koneksi internet stabil dan kerjakan tes secara mandiri.</p></section>
  </main>
}

export function ProfilePage() {
  const { loading, user, profile } = useParticipant()
  if (loading) return <PageLoading text="Memuat profil..." />
  if (!user) return null
  if (!profile) return <ParticipantDataPage />
  const entries = [
    ['Status', profile.participantType], ['Nomor WhatsApp', profile.whatsapp], ['Kota', profile.city], ['Jurusan', profile.major],
    ...(profile.participantType === 'Magang' ? [['Sekolah/kampus', profile.schoolName], ['Kelas/semester', profile.classSemester], ['Tanggal magang', `${profile.internshipStart} – ${profile.internshipEnd}`], ['Surat pengantar', profile.schoolLetterFilename]] : [['Pendidikan terakhir', profile.lastEducation], ['Tahun lulus', profile.graduationYear], ['Posisi dilamar', profile.appliedPosition], ['Pengalaman', profile.workExperience], ['Tanggal bisa mulai', profile.availableDate], ['CV', profile.employeeCvFilename]]),
  ]
  return <main className="container-x py-8 md:py-12"><div className="mx-auto max-w-3xl"><Reveal className="rounded-3xl border border-line bg-white p-6 sm:p-8"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-forest"><UserRound className="h-6 w-6" /></span><h1 className="mt-4 text-3xl font-extrabold">Profil peserta</h1><p className="mt-1 text-sm text-[#63716a]">{profile.name} · {user.email}</p><div className="mt-6 grid gap-3 sm:grid-cols-2">{entries.map(([label, value]) => <div key={label} className="rounded-xl bg-cream p-3"><p className="text-[11px] text-[#87928b]">{label}</p><p className="mt-1 break-words text-sm font-bold text-ink">{value || '—'}</p></div>)}</div><div className="mt-6 flex flex-wrap gap-3"><a href={`/checkup/data?next=${encodeURIComponent('/checkup/profil')}`} className="rounded-xl bg-forest px-4 py-3 text-sm font-bold text-white">Ubah data</a><a href="/checkup/riwayat" className="rounded-xl border border-line px-4 py-3 text-sm font-bold text-forest">Riwayat tes</a></div></Reveal></div></main>
}

export function ResultPage({ attemptId }) {
  const { loading, user } = useParticipant()
  const [attempt, setAttempt] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    if (!user) return
    getAttempt(attemptId).then((item) => {
      if (!item || item.email !== user.email || item.status !== 'submitted') setError('Hasil tidak ditemukan untuk akun ini.')
      else setAttempt(item)
    }).catch(() => setError('Hasil tes gagal dimuat.'))
  }, [attemptId, user])
  if (loading || (user && !attempt && !error)) return <PageLoading text="Memuat hasil tes..." />
  if (!user) return null
  if (error) return <main className="container-x py-14"><div className="mx-auto max-w-lg rounded-3xl border border-line bg-white p-8 text-center text-sm font-semibold">{error}<a href="/checkup/riwayat" className="mt-4 block text-forest underline">Buka riwayat tes</a></div></main>
  const coursePath = '/kategori'
  return <main className="container-x py-8 md:py-12"><div className="mx-auto max-w-4xl"><Reveal className="rounded-3xl bg-forest p-6 text-white sm:p-9"><p className="text-xs font-bold uppercase tracking-[.14em] text-lime">Hasil Check Up</p><h1 className="mt-2 text-3xl font-extrabold">{attempt.major}</h1><div className="mt-6 flex flex-wrap items-end gap-4"><p className="text-6xl font-extrabold">{attempt.finalScore}<span className="text-2xl text-white/60">/100</span></p><div className="pb-2"><p className="text-2xl text-lime">{'★'.repeat(attempt.rating.stars)}{'☆'.repeat(5 - attempt.rating.stars)}</p><p className="font-bold">{attempt.rating.label}</p></div></div></Reveal>
    <div className="mt-5 grid gap-4 md:grid-cols-3">{sections.map((section) => <section key={section.id} className="rounded-2xl border border-line bg-white p-5"><div className="flex justify-between"><h2 className="font-extrabold">{section.id}</h2><span className="text-sm font-extrabold text-forest">{attempt.sectionScores[section.id].score}%</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-cream"><div className="h-full rounded-full bg-forest" style={{ width: `${attempt.sectionScores[section.id].score}%` }} /></div><p className="mt-2 text-xs text-[#63716a]">Bobot {Math.round(section.weight * 100)}% · {attempt.sectionScores[section.id].correct}/{attempt.sectionScores[section.id].total} benar</p></section>)}</div>
    <div className="mt-5 grid gap-4 md:grid-cols-2"><section className="rounded-2xl border border-line bg-white p-5"><h2 className="font-extrabold">Kelebihan</h2><p className="mt-2 text-sm text-[#52625b]">{attempt.strengths.length ? attempt.strengths.join(', ') : 'Terus latih fondasi di setiap bagian.'}</p></section><section className="rounded-2xl border border-line bg-white p-5"><h2 className="font-extrabold">Hal yang perlu dilatih</h2><p className="mt-2 text-sm text-[#52625b]">{attempt.improvements.length ? attempt.improvements.join(', ') : 'Pertahankan konsistensi dan terus kembangkan kemampuan.'}</p></section></div>
    <section className="mt-5 rounded-2xl border border-line bg-white p-5"><p className="text-xs font-bold uppercase tracking-[.12em] text-forest">Saran belajar berikutnya</p><h2 className="mt-2 text-lg font-extrabold">{attempt.courseSuggestion}</h2><p className="mt-1 text-sm text-[#63716a]">Kursus ini dapat membantu memperkuat kemampuan yang relevan dengan jurusanmu.</p><a href={coursePath} className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-forest">Jelajahi kursus <ArrowRight className="h-4 w-4" /></a></section>
    <div className="mt-5 flex flex-wrap gap-3"><a href="/checkup/riwayat" className="rounded-xl bg-forest px-5 py-3 text-sm font-bold text-white">Riwayat tes</a><a href="/checkup/profil" className="rounded-xl border border-line bg-white px-5 py-3 text-sm font-bold text-forest">Profil peserta</a></div>
  </div></main>
}
