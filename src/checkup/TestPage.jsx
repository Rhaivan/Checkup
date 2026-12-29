import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, Clock3, Flag, LoaderCircle, Send } from 'lucide-react'
import { beginAttempt, getActiveAttempt, getAttempt, getCurrentUser, getParticipantProfile, getQuestionBank, gradeAttempt, saveAttempt } from './api.js'
import { sections } from './questionBank.js'

const slug = (major) => major.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const formatTime = (seconds) => `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`

export default function TestPage({ major }) {
  const [attempt, setAttempt] = useState(null)
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [confirmSubmit, setConfirmSubmit] = useState(false)
  const attemptRef = useRef(null)
  const submittingRef = useRef(false)

  useEffect(() => { attemptRef.current = attempt }, [attempt])

  useEffect(() => {
    let active = true
    async function init() {
      try {
        const next = `${window.location.pathname}${window.location.search}`
        const user = await getCurrentUser()
        if (!user) return window.location.replace(`/masuk?next=${encodeURIComponent(next)}`)
        const profile = await getParticipantProfile(user.email)
        if (!profile) return window.location.replace(`/checkup/data?next=${encodeURIComponent(`${window.location.pathname}${window.location.search}`)}`)
        const bank = await getQuestionBank({ major })
        const attemptId = new URLSearchParams(window.location.search).get('id')
        let saved = attemptId ? await getAttempt(attemptId) : await getActiveAttempt(user.email, major)
        if (saved && saved.email !== user.email) saved = null
        if (!saved) saved = await beginAttempt(major, user, profile)
        if (active) { setQuestions(bank); setAttempt(saved); attemptRef.current = saved }
      } catch (cause) { if (active) setError(cause.message || 'Tes gagal dimuat. Coba muat ulang halaman.') }
      finally { if (active) setLoading(false) }
    }
    init()
    return () => { active = false }
  }, [major])

  async function persist(next) {
    attemptRef.current = next
    setAttempt(next)
    try { await saveAttempt(next) } catch (cause) { setError(cause.message || 'Jawaban belum berhasil disimpan.') }
  }

  async function submitNow() {
    const current = attemptRef.current
    if (!current || submittingRef.current) return
    submittingRef.current = true
    try {
      const result = await gradeAttempt(current)
      window.location.assign(`/checkup/hasil/${encodeURIComponent(result.id)}`)
    } catch (cause) {
      submittingRef.current = false
      setError(cause.message || 'Hasil tes gagal disimpan. Coba lagi.')
    }
  }

  useEffect(() => {
    if (!attempt) return undefined
    const timer = window.setInterval(async () => {
      if (submittingRef.current) return
      const current = attemptRef.current
      if (!current || current.status !== 'in_progress') return
      const section = sections[current.sectionIndex]
      const remaining = current.timeLeft[section.id] || 0
      if (remaining <= 1) {
        if (current.sectionIndex === sections.length - 1) {
          const ended = { ...current, timeLeft: { ...current.timeLeft, [section.id]: 0 } }
          attemptRef.current = ended
          setAttempt(ended)
          submittingRef.current = true
          try {
            await saveAttempt(ended)
            const result = await gradeAttempt(ended)
            window.location.assign(`/checkup/hasil/${encodeURIComponent(result.id)}`)
          } catch (cause) { submittingRef.current = false; setError(cause.message || 'Hasil tes gagal disimpan.') }
          return
        }
        const next = { ...current, sectionIndex: current.sectionIndex + 1, questionIndex: 0, timeLeft: { ...current.timeLeft, [section.id]: 0 } }
        attemptRef.current = next
        setAttempt(next)
        saveAttempt(next).catch(() => setError('Waktu bagian selesai, tetapi progres belum tersimpan.'))
        return
      }
      const next = { ...current, timeLeft: { ...current.timeLeft, [section.id]: remaining - 1 } }
      attemptRef.current = next
      setAttempt(next)
      saveAttempt(next).catch(() => setError('Sisa waktu belum berhasil disimpan.'))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [attempt?.id])

  if (loading) return <main className="grid min-h-[55vh] place-items-center text-sm font-semibold text-forest"><span className="flex items-center gap-2"><LoaderCircle className="h-5 w-5 animate-spin" />Memuat tes...</span></main>
  if (error && !attempt) return <main className="container-x py-14"><div role="alert" className="mx-auto max-w-xl rounded-3xl border border-line bg-white p-8 text-center text-sm font-semibold">{error}<a className="mt-5 block text-forest underline" href="/checkup">Kembali ke Check Up</a></div></main>
  if (!attempt) return null

  const section = sections[attempt.sectionIndex]
  const sectionQuestions = questions.filter((question) => question.section === section.id)
  const question = sectionQuestions[attempt.questionIndex]
  const flagged = attempt.flagged.includes(question?.id)
  const answeredCount = sectionQuestions.filter((item) => attempt.answers[item.id] !== undefined).length
  const unansweredCount = sectionQuestions.length - answeredCount
  const progress = sectionQuestions.length ? Math.round((answeredCount / sectionQuestions.length) * 100) : 0
  const totalAnsweredCount = questions.filter((item) => attempt.answers[item.id] !== undefined).length
  const totalUnansweredCount = questions.length - totalAnsweredCount

  function updateAttempt(patch) { persist({ ...attemptRef.current, ...patch }) }
  function chooseAnswer(answerIndex) { updateAttempt({ answers: { ...attemptRef.current.answers, [question.id]: answerIndex } }) }
  function toggleFlag() {
    const flags = new Set(attemptRef.current.flagged)
    flags.has(question.id) ? flags.delete(question.id) : flags.add(question.id)
    updateAttempt({ flagged: [...flags] })
  }
  function next() {
    if (attempt.questionIndex < sectionQuestions.length - 1) updateAttempt({ questionIndex: attempt.questionIndex + 1 })
    else if (attempt.sectionIndex < sections.length - 1) updateAttempt({ sectionIndex: attempt.sectionIndex + 1, questionIndex: 0 })
    else setConfirmSubmit(true)
  }
  function previous() {
    if (attempt.questionIndex > 0) updateAttempt({ questionIndex: attempt.questionIndex - 1 })
    else if (attempt.sectionIndex > 0) {
      const previousSection = sections[attempt.sectionIndex - 1]
      updateAttempt({ sectionIndex: attempt.sectionIndex - 1, questionIndex: questions.filter((item) => item.section === previousSection.id).length - 1 })
    }
  }

  if (!question) return <main className="container-x py-14"><div className="rounded-3xl border border-line bg-white p-8 text-center"><p className="font-bold">Soal untuk bagian ini belum tersedia.</p><button onClick={submitNow} className="mt-4 rounded-xl bg-forest px-5 py-3 text-sm font-bold text-white">Akhiri tes</button></div></main>

  return <main className="mx-auto w-full max-w-[1280px] flex-1 px-5 py-6 sm:px-8 sm:py-8">
    <p className="mb-6 text-xs text-[#777]">Beranda <span className="px-2">/</span> Area peserta <span className="px-2">/</span> Pengerjaan Soal</p>
    <h1 className="text-3xl font-extrabold tracking-tight text-ink">Pengujian {major} · Level {section.id}</h1><p className="mt-2 text-sm text-[#718078]">Jurusan: {major}</p>
    <section className="mt-6 flex flex-col gap-5 rounded-3xl border border-line bg-white p-4 shadow-sm shadow-forest/[.025] sm:flex-row sm:items-center sm:p-5"><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center justify-between gap-2 text-sm"><strong className="text-ink">Progres pengerjaan</strong><span className="text-xs font-semibold text-[#718078]">{answeredCount} dari {sectionQuestions.length} soal dijawab · {progress}%</span></div><div className="mt-3 h-2 overflow-hidden rounded-full bg-[#e1e9e1]"><div className="h-full rounded-full bg-forest transition-[width]" style={{ width: `${progress}%` }} /></div></div><div className={`min-w-32 rounded-2xl bg-forest px-4 py-2 text-center text-white ${attempt.timeLeft[section.id] < 60 ? 'bg-[#8b3028]' : ''}`}><span className="block text-[9px] font-bold text-white/70">SISA WAKTU</span><strong className="mt-0.5 block text-2xl text-lime">{formatTime(attempt.timeLeft[section.id])}</strong></div></section>
    <div className="mt-5 grid gap-5 lg:grid-cols-[minmax(0,1fr)_348px]">
      <section className="rounded-3xl border border-line bg-white p-5 shadow-sm shadow-forest/[.025] sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><p className="text-xs font-bold text-[#718078]">SOAL {attempt.questionIndex + 1} DARI {sectionQuestions.length}</p><button type="button" onClick={toggleFlag} aria-pressed={flagged} className={`inline-flex items-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold transition-colors ${flagged ? 'border-forest bg-mint text-forest' : 'border-line text-[#52625b] hover:bg-cream'}`}><Flag className="h-4 w-4" />{flagged ? 'Ditandai' : 'Tandai soal'}</button></div>
        <h2 className="text-xl font-extrabold leading-snug text-ink md:text-2xl">{question.prompt}</h2>
        <div className="mt-5 space-y-2">{question.options.map((option, index) => <button key={option} type="button" onClick={() => chooseAnswer(index)} aria-pressed={attempt.answers[question.id] === index} className={`flex min-h-14 w-full items-center gap-3 rounded-2xl border px-3 text-left text-sm transition ${attempt.answers[question.id] === index ? 'border-forest bg-mint font-semibold text-forest' : 'border-line hover:bg-cream'}`}><span className={`grid h-8 w-8 flex-none place-items-center rounded-lg text-xs font-bold ${attempt.answers[question.id] === index ? 'bg-forest text-white' : 'bg-cream text-[#52625b]'}`}>{String.fromCharCode(65 + index)}</span><span className="min-w-0 flex-1">{option}</span>{attempt.answers[question.id] === index && <span className="text-[10px] font-semibold text-forest">Dipilih</span>}</button>)}</div>
        <p className="mt-4 text-xs text-[#718078]">Jawaban tersimpan otomatis.</p>{error && <p role="alert" className="mt-3 text-xs font-semibold text-[#a84235]">{error}</p>}
        <div className="mt-5 flex flex-wrap justify-between gap-3 border-t border-line pt-4"><button type="button" disabled={attempt.sectionIndex === 0 && attempt.questionIndex === 0} onClick={previous} className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-line px-4 text-sm font-semibold text-[#52625b] hover:bg-cream disabled:opacity-40"><ArrowLeft className="h-4 w-4" />Sebelumnya</button><button type="button" onClick={next} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-forest px-5 text-sm font-semibold text-white hover:bg-[#183d33]">{attempt.questionIndex === sectionQuestions.length - 1 && attempt.sectionIndex === sections.length - 1 ? 'Kirim tes' : 'Selanjutnya'} <ArrowRight className="h-4 w-4" /></button></div>
      </section>
      <aside className="rounded-3xl border border-line bg-white p-5 shadow-sm shadow-forest/[.025]"><h2 className="text-lg font-extrabold text-ink">Navigasi soal</h2><div className="mt-4 grid grid-cols-5 gap-2">{sectionQuestions.map((item, index) => <button key={item.id} type="button" onClick={() => updateAttempt({ questionIndex: index })} aria-label={`Buka soal ${index + 1}`} aria-current={index === attempt.questionIndex ? 'step' : undefined} className={`relative aspect-square rounded-xl text-xs font-bold ${index === attempt.questionIndex ? 'bg-forest text-white' : attempt.answers[item.id] !== undefined ? 'border border-forest/20 bg-mint text-forest' : 'border border-line bg-white text-[#52625b] hover:bg-cream'}`}>{String(index + 1).padStart(2, '0')}{attempt.flagged.includes(item.id) && <Flag className="absolute -right-1 -top-1 h-3 w-3 fill-lime text-forest" />}</button>)}</div><div className="mt-4 space-y-1.5 text-[10px] text-[#718078]"><p>{answeredCount} soal sudah dijawab</p><p>{unansweredCount} soal belum dijawab</p><p>Sedang membuka soal {attempt.questionIndex + 1}</p></div><button type="button" disabled={attempt.sectionIndex !== sections.length - 1 || attempt.questionIndex !== sectionQuestions.length - 1} onClick={() => setConfirmSubmit(true)} className="mt-5 min-h-11 w-full rounded-xl border border-line text-sm font-bold text-forest hover:bg-cream disabled:cursor-not-allowed disabled:opacity-40">Selesaikan Tes</button></aside>
    </div>
    {confirmSubmit && <div className="fixed inset-0 z-[90] grid place-items-center bg-ink/55 p-4"><div role="dialog" aria-modal="true" aria-labelledby="submit-title" className="w-full max-w-[590px] rounded-3xl border border-line bg-white p-6 shadow-2xl sm:p-8"><p className="text-[10px] font-bold tracking-[.12em] text-forest">AKHIR TES / PENGUJIAN {major.toUpperCase()}</p><h2 id="submit-title" className="mt-3 text-2xl font-extrabold text-ink">Konfirmasi Pengumpulan</h2><p className="mt-3 text-sm leading-relaxed text-[#52625b]">Pastikan jawaban Anda sudah lengkap. Setelah dikumpulkan, jawaban tidak dapat diubah.</p><div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-2xl border border-line bg-cream p-4"><strong className="text-2xl text-ink">{totalAnsweredCount}</strong><span className="mt-1 block text-xs text-[#718078]">Soal sudah dijawab</span></div><div className="rounded-2xl border border-line bg-mint/50 p-4"><strong className="text-2xl text-ink">{totalUnansweredCount}</strong><span className="mt-1 block text-xs text-[#718078]">Soal belum dijawab</span></div></div>{totalUnansweredCount > 0 && <p className="mt-4 text-xs font-semibold text-[#52625b]">Ada {totalUnansweredCount} soal yang belum dijawab. Tes dapat dikumpulkan dengan jawaban yang tersedia.</p>}<div className="mt-5 flex flex-col-reverse justify-end gap-2 sm:flex-row"><button type="button" onClick={() => setConfirmSubmit(false)} className="min-h-11 rounded-xl border border-line px-4 text-sm font-semibold text-[#52625b]">Kembali Mengerjakan</button><button type="button" onClick={submitNow} className="min-h-11 rounded-xl bg-forest px-4 text-sm font-semibold text-white"><Send className="mr-2 inline h-4 w-4" />Ya, Selesaikan Tes</button></div></div></div>}
  </main>
}
