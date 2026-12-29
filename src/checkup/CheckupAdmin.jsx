import { useEffect, useState } from 'react'
import { LoaderCircle, Pencil, Plus, Search, Trash2, X } from 'lucide-react'
import { deleteBankQuestion, getAdminResults, getQuestionBank, saveBankQuestion } from './api.js'
import { majors, sections } from './questionBank.js'

const blankQuestion = { major: majors[0], section: sections[0].id, prompt: '', options: ['', '', '', ''], answer: 0, skill: '' }
const inputClass = 'min-h-10 w-full rounded-xl border border-line bg-white px-3 text-xs outline-none focus:border-forest'

export function QuestionBankManager() {
  const [questions, setQuestions] = useState([])
  const [major, setMajor] = useState('')
  const [section, setSection] = useState('')
  const [search, setSearch] = useState('')
  const [form, setForm] = useState(null)
  const [busy, setBusy] = useState(true)
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)

  async function load() {
    setBusy(true); setError('')
    try { setQuestions(await getQuestionBank({ major: major || undefined, section: section || undefined })) }
    catch { setError('Bank soal gagal dimuat.') }
    finally { setBusy(false) }
  }
  useEffect(() => { load() }, [major, section])
  const filtered = questions.filter((item) => `${item.prompt} ${item.skill}`.toLowerCase().includes(search.toLowerCase()))
  function updateOption(index, value) { setForm((current) => ({ ...current, options: current.options.map((option, optionIndex) => optionIndex === index ? value : option) })) }
  async function save(event) {
    event.preventDefault(); setSaving(true); setError('')
    try { await saveBankQuestion({ ...form, answer: Number(form.answer) }); setForm(null); await load() }
    catch { setError('Soal gagal disimpan.') }
    finally { setSaving(false) }
  }
  async function remove(item) {
    if (!window.confirm('Hapus soal ini dari bank demo?')) return
    try { await deleteBankQuestion(item.id); await load() } catch { setError('Soal gagal dihapus.') }
  }

  return <div className="space-y-5">
    <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="text-xs font-semibold text-forest">Check Up</p><h2 className="mt-1 text-2xl font-extrabold tracking-tight">Bank Soal</h2><p className="mt-1 text-xs text-[#7c8982]">Kelola soal untuk setiap jurusan dan bagian tes.</p></div><button onClick={() => setForm({ ...blankQuestion, options: [...blankQuestion.options] })} className="inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-forest px-4 text-xs font-bold text-white"><Plus size={15} />Tambah soal</button></div>
    <section className="overflow-hidden rounded-2xl border border-line bg-white"><div className="grid gap-3 border-b border-line p-4 sm:grid-cols-[1fr_1fr_1.3fr] sm:items-center"><select className={inputClass} value={major} onChange={(event) => setMajor(event.target.value)}><option value="">Semua jurusan</option>{majors.map((item) => <option key={item}>{item}</option>)}</select><select className={inputClass} value={section} onChange={(event) => setSection(event.target.value)}><option value="">Semua bagian</option>{sections.map((item) => <option key={item.id}>{item.id}</option>)}</select><label className="relative"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#87928b]" /><input className={`${inputClass} pl-9`} value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Cari soal atau kompetensi" /></label></div>
      {error && <p role="alert" className="px-4 pt-3 text-xs font-semibold text-[#b44d40]">{error}</p>}
      <div className="overflow-x-auto">{busy ? <div className="grid min-h-48 place-items-center text-xs font-semibold text-forest"><LoaderCircle className="h-5 w-5 animate-spin" /></div> : <table className="admin-table min-w-[760px] w-full text-left"><thead><tr><th>Soal</th><th>Jurusan</th><th>Bagian</th><th>Kunci</th><th className="text-right">Aksi</th></tr></thead><tbody>{filtered.length ? filtered.map((item) => <tr key={item.id}><td className="max-w-[360px]"><strong className="block text-xs font-bold text-ink">{item.prompt}</strong><small className="text-[10px] text-[#87928b]">{item.skill}</small></td><td className="text-xs">{item.major}</td><td className="text-xs">{item.section}</td><td className="text-xs font-bold text-forest">{String.fromCharCode(65 + item.answer)}</td><td><div className="flex justify-end gap-1"><button onClick={() => setForm({ ...item, options: [...item.options] })} className="rounded-lg p-2 text-[#718078] hover:bg-mint" aria-label="Edit soal"><Pencil size={14} /></button><button onClick={() => remove(item)} className="rounded-lg p-2 text-[#718078] hover:bg-[#fff0ed] hover:text-[#a84235]" aria-label="Hapus soal"><Trash2 size={14} /></button></div></td></tr>) : <tr><td colSpan="5" className="py-12 text-center text-xs text-[#87928b]">Tidak ada soal untuk filter ini.</td></tr>}</tbody></table>}</div>
    </section>
    {form && <div className="fixed inset-0 z-[90] grid place-items-center bg-ink/50 p-4"><form onSubmit={save} className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-7"><div className="mb-5 flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-wider text-forest">Bank soal</p><h3 className="mt-1 text-xl font-extrabold">{form.id ? 'Edit soal' : 'Tambah soal'}</h3></div><button type="button" onClick={() => setForm(null)} className="rounded-xl p-2 hover:bg-cream" aria-label="Tutup"><X size={18} /></button></div><div className="grid gap-3 sm:grid-cols-2"><label className="text-xs font-bold">Jurusan<select className={`${inputClass} mt-1`} value={form.major} onChange={(event) => setForm({ ...form, major: event.target.value })}>{majors.map((item) => <option key={item}>{item}</option>)}</select></label><label className="text-xs font-bold">Bagian<select className={`${inputClass} mt-1`} value={form.section} onChange={(event) => setForm({ ...form, section: event.target.value })}>{sections.map((item) => <option key={item.id}>{item.id}</option>)}</select></label></div><label className="mt-3 block text-xs font-bold">Pertanyaan<textarea required rows="3" className={`${inputClass} mt-1 py-2`} value={form.prompt} onChange={(event) => setForm({ ...form, prompt: event.target.value })} /></label><div className="mt-3 grid gap-2 sm:grid-cols-2">{form.options.map((option, index) => <label key={index} className="text-xs font-bold">Pilihan {String.fromCharCode(65 + index)}<input required className={`${inputClass} mt-1`} value={option} onChange={(event) => updateOption(index, event.target.value)} /></label>)}</div><div className="mt-3 grid gap-3 sm:grid-cols-2"><label className="text-xs font-bold">Jawaban benar<select className={`${inputClass} mt-1`} value={form.answer} onChange={(event) => setForm({ ...form, answer: Number(event.target.value) })}>{form.options.map((_, index) => <option key={index} value={index}>{String.fromCharCode(65 + index)}</option>)}</select></label><label className="text-xs font-bold">Kompetensi<input className={`${inputClass} mt-1`} value={form.skill} onChange={(event) => setForm({ ...form, skill: event.target.value })} /></label></div><button disabled={saving} className="mt-5 inline-flex h-10 items-center gap-2 rounded-xl bg-forest px-4 text-xs font-bold text-white disabled:opacity-50">{saving && <LoaderCircle size={14} className="animate-spin" />}{saving ? 'Menyimpan...' : 'Simpan soal'}</button></form></div>}
  </div>
}

export function CheckupResultsManager() {
  const [major, setMajor] = useState('')
  const [rating, setRating] = useState('')
  const [participantType, setParticipantType] = useState('')
  const [results, setResults] = useState([])
  const [selected, setSelected] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  useEffect(() => {
    let active = true
    setLoading(true)
    getAdminResults({ major, rating, participantType }).then((items) => { if (active) setResults(items) }).catch(() => { if (active) setError('Hasil peserta gagal dimuat.') }).finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [major, rating, participantType])
  return <div className="space-y-5"><div><p className="text-xs font-semibold text-forest">Check Up</p><h2 className="mt-1 text-2xl font-extrabold tracking-tight">Hasil Peserta</h2><p className="mt-1 text-xs text-[#7c8982]">Peringkat berdasarkan nilai akhir tes yang sudah dikirim.</p></div>
    <section className="overflow-hidden rounded-2xl border border-line bg-white"><div className="grid gap-3 border-b border-line p-4 sm:grid-cols-3"><select className={inputClass} value={major} onChange={(event) => setMajor(event.target.value)}><option value="">Semua jurusan</option>{majors.map((item) => <option key={item}>{item}</option>)}</select><select className={inputClass} value={rating} onChange={(event) => setRating(event.target.value)}><option value="">Semua rating</option>{[5, 4, 3, 2].map((item) => <option key={item} value={item}>{item} bintang</option>)}</select><select className={inputClass} value={participantType} onChange={(event) => setParticipantType(event.target.value)}><option value="">Magang dan Karyawan</option><option>Magang</option><option>Karyawan</option></select></div>{error && <p role="alert" className="p-4 text-xs font-semibold text-[#b44d40]">{error}</p>}{loading ? <div className="grid min-h-48 place-items-center text-forest"><LoaderCircle className="h-5 w-5 animate-spin" /></div> : results.length ? <div className="overflow-x-auto"><table className="admin-table min-w-[680px] w-full text-left"><thead><tr><th>Peringkat</th><th>Peserta</th><th>Jurusan</th><th>Status</th><th>Nilai</th><th>Rating</th></tr></thead><tbody>{results.map((result, index) => <tr key={result.id} className="cursor-pointer" onClick={() => setSelected(result)}><td className="font-extrabold text-forest">#{index + 1}</td><td><strong className="block text-xs">{result.name}</strong><small className="text-[10px] text-[#87928b]">{result.email}</small></td><td className="text-xs">{result.major}</td><td className="text-xs">{result.participantType}</td><td className="font-extrabold">{result.finalScore}</td><td className="text-xs text-forest">{'★'.repeat(result.rating.stars)}</td></tr>)}</tbody></table></div> : <p className="py-14 text-center text-xs text-[#87928b]">Belum ada hasil yang cocok dengan filter ini.</p>}</section>
    {selected && <div className="fixed inset-0 z-[90] grid place-items-center bg-ink/50 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) setSelected(null) }}><section role="dialog" aria-modal="true" className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-5 shadow-2xl sm:p-7"><div className="flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-wider text-forest">Detail hasil peserta</p><h3 className="mt-1 text-xl font-extrabold">{selected.name}</h3><p className="mt-1 text-xs text-[#718078]">{selected.email} · {selected.major} · {selected.participantType}</p></div><button onClick={() => setSelected(null)} className="rounded-xl p-2 hover:bg-cream" aria-label="Tutup"><X size={18} /></button></div><p className="mt-5 text-3xl font-extrabold text-forest">{selected.finalScore}/100 <span className="text-base">{'★'.repeat(selected.rating.stars)} · {selected.rating.label}</span></p><div className="mt-4 grid gap-2 sm:grid-cols-3">{sections.map((item) => <div key={item.id} className="rounded-xl bg-cream p-3"><p className="text-xs font-bold">{item.id}</p><p className="mt-1 text-lg font-extrabold text-forest">{selected.sectionScores[item.id].score}%</p></div>)}</div><div className="mt-5 grid gap-3 sm:grid-cols-2">{Object.entries(selected.participantData || {}).filter(([key]) => !['consent', 'updatedAt'].includes(key)).map(([key, value]) => <div key={key} className="rounded-xl border border-line p-3"><p className="text-[10px] text-[#87928b]">{key}</p><p className="mt-1 break-words text-xs font-bold">{String(value || '—')}</p></div>)}</div></section></div>}
  </div>
}
