import { useEffect, useState } from 'react'
import { ArrowRight, BriefcaseBusiness, Clock3, FileText, GraduationCap } from 'lucide-react'
import { beginAttempt, getAttempt, getAttempts, getCurrentUser, getParticipantProfile, getQuestionBank } from './api.js'
import { majors, sections } from './questionBank.js'

const slug = (major) => major.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const descriptions = {
  Perkantoran: 'Administrasi, pengelolaan dokumen, dan layanan operasional kantor.',
  RPL: 'Logika pemrograman, pengembangan aplikasi, dan basis data.',
  TKJ: 'Perangkat komputer, jaringan, dan pemecahan masalah teknis.',
  DKV: 'Konsep visual, desain grafis, dan penyampaian pesan kreatif.',
  'Pemasaran/Marketing': 'Strategi pemasaran, komunikasi pelanggan, dan penjualan.',
}

export function CheckupSelection() {
  return <main className="mx-auto w-full max-w-[1280px] flex-1 px-5 py-6 sm:px-8 sm:py-8">
    <p className="text-xs text-[#718078]">Beranda <span className="px-2">/</span> Pilih jurusan</p>
    <h1 className="mt-8 text-3xl font-extrabold tracking-tight text-ink">Pilih jurusan Anda</h1><p className="mt-2 text-sm text-[#718078]">Temukan bidang yang sesuai dengan latar belakang atau posisi yang Anda lamar.</p>
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{majors.map((major) => <article key={major} className="flex min-h-[244px] flex-col rounded-3xl border border-line bg-white p-6 shadow-sm shadow-forest/[.025] transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-forest/10"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-mint text-forest"><BriefcaseBusiness size={20} /></span><h2 className="mt-4 text-lg font-extrabold text-ink">{major === 'RPL' ? 'RPL (Rekayasa Perangkat Lunak)' : major === 'TKJ' ? 'TKJ (Teknik Komputer dan Jaringan)' : major === 'DKV' ? 'DKV (Desain Komunikasi Visual)' : major === 'Pemasaran/Marketing' ? 'Pemasaran / Marketing' : major}</h2><p className="mt-3 flex-1 text-sm leading-5 text-[#718078]">{descriptions[major]}</p><a href={`/checkup/${slug(major)}`} className="mt-5 flex min-h-10 items-center justify-center rounded-full bg-forest text-xs font-bold text-white transition hover:bg-[#183d33]">Pilih</a></article>)}</div>
    <p className="mt-8 rounded-2xl bg-mint px-4 py-3 text-xs text-forest">Pilih satu jurusan untuk melanjutkan ke pengujian yang sesuai.</p>
  </main>
}

export function CheckupInstructions({ major }) {
  const [questionCounts, setQuestionCounts] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [accepted, setAccepted] = useState(true)
  useEffect(() => {
    let active = true
    getQuestionBank({ major }).then((questions) => { if (active) setQuestionCounts(Object.fromEntries(sections.map((section) => [section.id, questions.filter((question) => question.section === section.id).length]))) }).catch(() => { if (active) setError('Petunjuk tes gagal dimuat. Coba muat ulang halaman.') }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [major])
  const questionCount = Object.values(questionCounts).reduce((total, count) => total + count, 0)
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
  if (loading) return <main className="grid min-h-[45vh] place-items-center text-sm font-semibold text-forest">Memuat petunjuk tes...</main>
  return <main className="w-full py-1">
    <h1 className="text-3xl font-extrabold tracking-tight text-ink">Instruksi Tes</h1><p className="mt-2 text-sm text-[#718078]">Pelajari ketentuan ujian dan pastikan Anda siap sebelum memulai.</p>
    <section className="mt-6 rounded-3xl border border-line bg-white p-5 shadow-sm shadow-forest/[.025] sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-extrabold text-ink">Pengujian {major} · Level Dasar</h2><p className="mt-1 text-sm text-[#718078]">Jurusan: {major}</p></div><span className="rounded-full bg-forest px-3 py-1.5 text-[10px] font-bold text-white">TAHAP 1 DARI 3</span></div>
      <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">{[{ icon: FileText, title: 'Jumlah soal', value: `${questionCount} soal` }, { icon: Clock3, title: 'Durasi tes', value: `${sections.reduce((total, section) => total + section.duration, 0)} menit` }, { icon: GraduationCap, title: 'Jenis soal', value: 'Pilihan ganda' }, { icon: BriefcaseBusiness, title: 'Tahap pengujian', value: `${sections.length} bagian` }].map(({ icon: Icon, title, value }) => <div key={title} className="rounded-2xl bg-cream p-3.5"><div className="flex items-center gap-2 text-xs text-[#718078]"><Icon size={15} className="text-forest" />{title}</div><p className="mt-1 font-bold text-ink">{value}</p></div>)}</div>
      <div className="mt-5 flex flex-wrap items-end justify-between gap-2"><h3 className="text-lg font-extrabold text-ink">Tahapan evaluasi</h3><span className="text-xs text-[#718078]">Bagian dikerjakan berurutan dalam satu tes</span></div>
      <div className="mt-3 grid gap-3 md:grid-cols-3">{sections.map((section, index) => <article key={section.id} className={`rounded-2xl border border-line p-4 ${index === 0 ? 'bg-mint/50' : 'bg-white'}`}><span className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-bold ${index === 0 ? 'bg-forest text-white' : 'bg-cream text-[#52625b]'}`}>{index === 0 ? 'Siap dimulai' : 'Berikutnya'}</span><h4 className="mt-2 font-extrabold text-ink">0{index + 1} {section.id}</h4><p className="mt-1 text-xs leading-5 text-[#718078]">{index === 0 ? 'Pengetahuan bidang, logika dasar, budaya kerja, dan materi pembelajaran.' : index === 1 ? 'Keterampilan praktis sesuai posisi magang dan bidang yang dipilih.' : 'Studi kasus, pemecahan masalah, manajemen waktu, dan etika kerja.'}</p><p className="mt-2 text-[10px] font-semibold text-[#63716a]">{questionCounts[section.id] || 0} soal · {section.duration} menit</p></article>)}</div>
      <h3 className="mt-5 text-lg font-extrabold text-ink">Aturan pengerjaan</h3><ul className="mt-3 space-y-2 text-xs leading-5 text-[#52625b]"><li>01&nbsp; Baca instruksi sebelum memulai.</li><li>02&nbsp; Kerjakan secara mandiri dan pilih satu jawaban untuk setiap soal.</li><li>03&nbsp; Jawaban dan sisa waktu tersimpan otomatis.</li><li>04&nbsp; Timer berjalan setelah tes dimulai. Bagian berpindah otomatis saat waktunya habis.</li><li>05&nbsp; Kamu dapat menandai soal untuk diperiksa kembali. Hasil tes tersimpan di riwayat peserta.</li></ul>
      <label className="mt-4 flex min-h-11 items-center gap-2 rounded-xl bg-cream px-3 text-xs font-semibold text-ink"><input type="checkbox" checked={accepted} onChange={(event) => setAccepted(event.target.checked)} className="h-4 w-4 accent-forest" />Saya telah membaca dan menyetujui aturan pengerjaan tes.</label>
      {error && <p role="alert" className="mt-3 text-sm font-semibold text-[#a84235]">{error}</p>}
      <div className="mt-3 flex flex-col-reverse gap-2 sm:flex-row sm:justify-between"><a href="/checkup/dashboard" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-4 text-sm font-semibold text-[#52625b] transition hover:bg-cream">Kembali ke Dashboard</a><button disabled={!accepted} type="button" onClick={start} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-forest px-5 text-sm font-bold text-white transition hover:bg-[#183d33] disabled:cursor-not-allowed disabled:opacity-40">Mulai Tes <ArrowRight className="h-4 w-4" /></button></div>
    </section>
  </main>
}

function useCheckupUser() {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => { let active = true; getCurrentUser().then((value) => { if (active) setUser(value) }).catch(() => {}).finally(() => { if (active) setLoading(false) }); return () => { active = false } }, [])
  return { user, loading }
}

export function CheckupHistory() {
  const { user, loading } = useCheckupUser()
  const [attempts, setAttempts] = useState([])
  const [failed, setFailed] = useState(false)
  useEffect(() => { if (user) getAttempts(user.email).then(setAttempts).catch(() => setFailed(true)) }, [user])
  if (loading) return <main className="min-h-48 py-5 text-sm text-[#777]">Memuat riwayat tes...</main>
  if (!user) return null
  const latest = attempts[0]
  return <main className="w-full py-1"><h1 className="text-3xl font-extrabold tracking-tight text-ink">Riwayat Tes</h1><p className="mt-2 text-sm text-[#718078]">Lihat pengujian yang telah Anda ikuti dan status setiap bagian.</p>
    <section className="mt-6 rounded-3xl border border-line bg-white p-5 shadow-sm shadow-forest/[.025] sm:p-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-lg font-extrabold text-ink">Riwayat pengujian Anda</h2><p className="mt-1 text-xs text-[#718078]">Tes dan progres yang tersimpan di akun Anda.</p></div><a href="/checkup" className="inline-flex min-h-10 items-center rounded-full border border-line px-4 text-xs font-semibold text-forest">Semua jurusan</a></div>
      {failed && <p role="alert" className="mt-4 text-sm text-[#a84235]">Riwayat tes gagal dimuat.</p>}
      <div className="mt-4 overflow-x-auto"><table className="w-full min-w-[680px] border-collapse text-left text-xs"><thead className="bg-cream text-[#718078]"><tr>{['No.', 'Nama pengujian', 'Jurusan', 'Tanggal', 'Nilai', 'Status', 'Aksi'].map((item) => <th key={item} className="px-3 py-3 font-semibold">{item}</th>)}</tr></thead><tbody>{attempts.length ? attempts.map((attempt, index) => <tr key={attempt.id} className="border-b border-line"><td className="px-3 py-4">{String(index + 1).padStart(2, '0')}</td><td className="px-3 py-4 font-semibold text-ink">Pengujian {attempt.major}</td><td className="px-3 py-4">{attempt.major}</td><td className="px-3 py-4">{new Date(attempt.startedAt).toLocaleDateString('id-ID')}</td><td className="px-3 py-4 font-bold">{attempt.status === 'submitted' ? `${attempt.finalScore} / 100` : '—'}</td><td className="px-3 py-4"><span className="rounded-full bg-mint px-2.5 py-1 text-[10px] font-bold text-forest">{attempt.status === 'submitted' ? attempt.rating.label : 'Berlangsung'}</span></td><td className="px-3 py-4"><a className="inline-flex min-h-9 items-center rounded-full border border-line px-3 font-semibold text-forest" href={attempt.status === 'submitted' ? `/checkup/hasil/${encodeURIComponent(attempt.id)}` : `/checkup/${slug(attempt.major)}/tes?id=${encodeURIComponent(attempt.id)}`}>{attempt.status === 'submitted' ? 'Detail' : 'Lanjutkan'}</a></td></tr>) : <tr><td colSpan="7" className="px-3 py-9 text-center text-[#718078]">Belum ada pengujian.</td></tr>}</tbody></table></div><p className="mt-4 text-xs text-[#718078]">Menampilkan {attempts.length} pengujian</p>
    </section>
    <section className="mt-5 rounded-3xl border border-line bg-white p-5 shadow-sm shadow-forest/[.025] sm:p-6"><h2 className="text-lg font-extrabold text-ink">Status tahapan evaluasi</h2><div className="mt-4 grid gap-3 md:grid-cols-3">{sections.map((section, index) => { const score = latest?.sectionScores?.[section.id]?.score; const label = latest?.status === 'submitted' ? 'Selesai' : latest?.status === 'in_progress' && index <= latest.sectionIndex ? 'Berlangsung' : 'Belum tersedia'; return <article key={section.id} className="rounded-2xl border border-line bg-cream p-4"><h3 className="font-bold text-ink">0{index + 1} {section.id}</h3><span className="mt-2 inline-flex rounded-full bg-mint px-2.5 py-1 text-[10px] font-bold text-forest">{label}</span><p className="mt-2 text-xs text-[#718078]">{score === undefined ? 'Hasil bagian belum tersedia.' : `Nilai bagian ${score}%.`}</p></article> })}</div></section>
  </main>
}

export function CheckupResult({ attemptId }) {
  const { user, loading } = useCheckupUser()
  const [attempt, setAttempt] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => { if (!user) return; getAttempt(attemptId).then((item) => { if (!item || item.email !== user.email || item.status !== 'submitted') setError('Hasil tidak ditemukan untuk akun ini.'); else setAttempt(item) }).catch(() => setError('Hasil tes gagal dimuat.')) }, [attemptId, user])
  if (loading || (user && !attempt && !error)) return <main className="min-h-48 py-5 text-sm text-[#777]">Memuat hasil pengujian...</main>
  if (!user) return null
  if (error) return <main className="rounded-3xl border border-line bg-white p-6 text-sm font-semibold">{error}<a href="/checkup/riwayat" className="mt-4 block font-bold text-forest underline">Buka riwayat tes</a></main>
  const total = sections.reduce((n, section) => n + (attempt.sectionScores[section.id]?.total || 0), 0)
  const correct = sections.reduce((n, section) => n + (attempt.sectionScores[section.id]?.correct || 0), 0)
  const answered = Object.keys(attempt.answers || {}).length
  const stats = [['Nilai akhir', `${attempt.finalScore} / 100`, 'Nilai pengujian'], ['Jawaban benar', correct, `Dari ${total} soal`], ['Jawaban salah', Math.max(0, answered - correct), `Dari ${total} soal`], ['Tidak dijawab', Math.max(0, total - answered), `Dari ${total} soal`]]
  return <main className="w-full py-1"><h1 className="text-3xl font-extrabold tracking-tight text-ink">Hasil Pengujian</h1><p className="mt-2 text-sm text-[#718078]">Lihat nilai dan status pengujian yang telah Anda selesaikan.</p>
    <section className="mt-6 rounded-3xl border border-line bg-white p-5 shadow-sm shadow-forest/[.025] sm:p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-extrabold text-ink">Pengujian {attempt.major}</h2><p className="mt-1 text-sm text-[#718078]">Tes selesai dan jawaban telah dikumpulkan.</p></div><span className="rounded-full bg-forest px-3 py-1.5 text-[10px] font-bold text-white">{attempt.rating.label.toUpperCase()}</span></div><dl className="mt-5 grid gap-4 sm:grid-cols-3"><div><dt className="text-xs text-[#718078]">Nama peserta</dt><dd className="mt-1 text-sm font-bold text-ink">{attempt.name || user.name}</dd></div><div><dt className="text-xs text-[#718078]">Jurusan</dt><dd className="mt-1 text-sm font-bold text-ink">{attempt.major}</dd></div><div><dt className="text-xs text-[#718078]">Tanggal tes</dt><dd className="mt-1 text-sm font-bold text-ink">{new Date(attempt.submittedAt || attempt.startedAt).toLocaleDateString('id-ID')}</dd></div></dl><div className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-4">{stats.map(([label, value, note]) => <div key={label} className="rounded-2xl border border-line bg-cream p-4"><p className="text-xs text-[#718078]">{label}</p><p className="mt-2 text-2xl font-extrabold text-ink">{value}</p><p className="mt-1 text-[10px] text-[#718078]">{note}</p></div>)}</div><p className="mt-5 text-xs text-[#718078]">Nilai akhir dihitung dari poin tiap soal; bobot poin dapat berbeda antarbagiannya.</p></section>
    <section className="mt-5 rounded-3xl border border-line bg-cream p-5"><h2 className="text-lg font-extrabold text-ink">Ringkasan bagian pengujian</h2><div className="mt-4 grid gap-3 md:grid-cols-3">{sections.map((section) => { const score = attempt.sectionScores[section.id]?.score || 0; return <article key={section.id} className="rounded-2xl border border-line bg-white p-4"><div className="flex justify-between gap-3"><h3 className="font-bold text-ink">{section.id}</h3><strong className="text-forest">{score}%</strong></div><p className="mt-2 text-xs text-[#718078]">{attempt.sectionScores[section.id]?.correct || 0} dari {attempt.sectionScores[section.id]?.total || 0} jawaban benar</p><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#e2e9e2]"><div className="h-full rounded-full bg-forest" style={{ width: `${score}%` }} /></div></article> })}</div></section>
    <section className="mt-5 grid gap-3 md:grid-cols-2"><article className="rounded-3xl border border-line bg-white p-5"><h2 className="font-extrabold text-ink">Kelebihan</h2><p className="mt-2 text-sm text-[#52625b]">{attempt.strengths?.length ? attempt.strengths.join(', ') : 'Terus latih fondasi di setiap bagian.'}</p></article><article className="rounded-3xl border border-line bg-white p-5"><h2 className="font-extrabold text-ink">Hal yang perlu dilatih</h2><p className="mt-2 text-sm text-[#52625b]">{attempt.improvements?.length ? attempt.improvements.join(', ') : 'Pertahankan konsistensi dan terus kembangkan kemampuan.'}</p></article></section>
    <section className="mt-5 rounded-3xl border border-line bg-white p-5"><h2 className="font-extrabold text-ink">Saran belajar berikutnya</h2><p className="mt-2 text-sm text-[#52625b]">{attempt.courseSuggestion}</p><a href="/kategori" className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-forest underline">Jelajahi kursus <ArrowRight size={15} /></a></section>
    <div className="mt-5 flex flex-wrap justify-between gap-3"><a href="/checkup/dashboard" className="inline-flex min-h-11 items-center justify-center rounded-xl bg-forest px-5 text-sm font-bold text-white">Kembali ke Dashboard</a><a href="/checkup/riwayat" className="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-5 text-sm font-bold text-forest">Lihat Riwayat Tes</a></div>
  </main>
}
