import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Activity, ArrowRight, ArrowUpRight, Award, BookOpen, Check, ChevronDown, CircleUserRound, FileQuestion, FileText, LayoutDashboard, LogOut, Menu, PanelLeftClose, PanelLeftOpen, Pencil, Plus, Search, SlidersHorizontal, Trash2, UsersRound, X } from 'lucide-react'
import CountUp from '../components/ui/CountUp.jsx'
import BrandLogo from '../components/ui/BrandLogo.jsx'
import LoginSplash from '../components/ui/LoginSplash.jsx'
import { adminStats, initialBlogPosts, majorData, recentRegistrations, registrationData } from './data.js'
import { CheckupResultsManager, QuestionBankManager } from '../checkup/CheckupAdmin.jsx'

const iconMap = { users: UsersRound, book: BookOpen, file: FileText, activity: Activity }

function Sidebar({ page, onNavigate, open, onClose, collapsed, onToggle, logoRef, logoVisible }) {
  const items = [
    { id: 'overview', label: 'Ringkasan', icon: LayoutDashboard },
    { id: 'blog', label: 'Kelola Blog', icon: FileText, badge: '24' },
    { id: 'checkup-bank', label: 'Bank Soal', icon: FileQuestion },
    { id: 'checkup-results', label: 'Hasil Peserta', icon: Award },
  ]
  return <>
    <AnimatePresence>{open && <motion.button aria-label="Tutup menu" className="fixed inset-0 z-40 bg-ink/40 lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} />}</AnimatePresence>
    <motion.aside initial={false} animate={{ x: open ? 0 : undefined }} className={`admin-sidebar fixed inset-y-0 left-0 z-50 flex flex-col bg-forest py-5 text-white transition-[width,transform,padding] duration-300 ease-in-out lg:translate-x-0 ${collapsed ? 'w-64 px-4 lg:w-20 lg:px-2' : 'w-64 px-4'} ${open ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className={`flex items-center justify-between px-2 ${collapsed ? 'lg:flex-col lg:gap-5' : ''}`}>
        <a ref={logoRef} href="/" aria-label="INOCHECKUP" title={collapsed ? 'INOCHECKUP' : undefined} className={`admin-sidebar-brand flex min-h-9 items-center overflow-hidden ${collapsed ? 'lg:mx-auto' : ''}`} style={{ visibility: logoVisible ? 'visible' : 'hidden' }}><BrandLogo showName={!collapsed || window.innerWidth < 1024} /></a>
        <button onClick={open ? onClose : onToggle} className="rounded-lg p-2 text-white/60 transition hover:bg-white/10" aria-label={open ? 'Tutup sidebar' : collapsed ? 'Perbesar sidebar' : 'Ciutkan sidebar'} title={collapsed ? 'Perbesar sidebar' : 'Ciutkan sidebar'}>{open ? <X size={18} className="lg:hidden" /> : null}<span className={open ? 'hidden lg:inline-flex' : 'inline-flex'}>{collapsed ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}</span></button>
      </div>
      <p className={`mb-3 mt-10 px-3 text-[10px] font-bold uppercase tracking-[.16em] text-white/40 ${collapsed ? 'lg:hidden' : ''}`}>Menu utama</p>
      <nav className="space-y-1">{items.map(({ id, label, icon: Icon, badge }) => <button key={id} title={collapsed ? label : undefined} onClick={() => { onNavigate(id); onClose() }} className={`admin-nav-item group relative ${collapsed ? 'lg:justify-center lg:px-0' : ''} ${page === id ? 'active' : ''}`}>
        {page === id && <motion.span layoutId="admin-active-nav" className="absolute inset-0 rounded-xl bg-lime" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
        <Icon size={18} className="relative z-10 flex-none" /><span className={`relative z-10 ${collapsed ? 'lg:hidden' : ''}`}>{label}</span>
        {badge && <><span className={`relative z-10 ml-auto rounded-md bg-white/10 px-2 py-0.5 text-[10px] ${collapsed ? 'lg:hidden' : ''}`}>{badge}</span><span className={`hidden h-1.5 w-1.5 rounded-full bg-lime ${collapsed ? 'lg:block' : ''}`} /></>}
        {collapsed && <span className="admin-nav-tooltip">{label}</span>}
      </button>)}</nav>
      <div className={`mt-auto border-t border-white/10 pt-4 text-center text-[10px] leading-4 text-white/40 ${collapsed ? 'lg:px-0' : 'px-2'}`}>
        <span className={collapsed ? 'lg:hidden' : ''}>© 2026 INOCHECKUP</span>
        <span className="hidden text-xs lg:inline">©</span>
      </div>
    </motion.aside>
  </>
}

function AdminTopbar({ page, onMenu, onLogout }) {
  const pageTitles = { overview: 'Ringkasan', blog: 'Kelola Blog', 'checkup-bank': 'Bank Soal', 'checkup-results': 'Hasil Peserta' }
  const [profileOpen, setProfileOpen] = useState(false)
  const profileRef = useRef(null)
  useEffect(() => {
    if (!profileOpen) return undefined
    const onPointerDown = (event) => { if (!profileRef.current?.contains(event.target)) setProfileOpen(false) }
    const onKeyDown = (event) => { if (event.key === 'Escape') setProfileOpen(false) }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => { document.removeEventListener('pointerdown', onPointerDown); document.removeEventListener('keydown', onKeyDown) }
  }, [profileOpen])
  return <header className="sticky top-0 z-30 flex h-[72px] items-center justify-between border-b border-line bg-white/90 px-4 backdrop-blur sm:px-7 lg:px-9">
    <div className="flex items-center gap-3"><button className="rounded-xl border border-line p-2.5 text-forest lg:hidden" onClick={onMenu} aria-label="Buka menu"><Menu size={19} /></button><div><p className="text-[10px] font-medium text-[#87928b]">Workspace / <span className="text-forest">{pageTitles[page] || 'Ringkasan'}</span></p><h1 className="mt-0.5 text-sm font-extrabold text-ink sm:text-base">{pageTitles[page] || 'Ringkasan'}</h1></div></div>
    <div className="flex items-center gap-2 sm:gap-4">
      <div ref={profileRef} className="relative"><button onClick={() => setProfileOpen((value) => !value)} aria-haspopup="menu" aria-expanded={profileOpen} aria-label="Buka menu profil" className="flex items-center gap-1.5 rounded-full p-1 transition hover:bg-cream"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f2c9ad] text-[11px] font-extrabold text-forest">AD</span><ChevronDown size={14} className={`hidden text-[#7c8982] transition-transform sm:block ${profileOpen ? 'rotate-180' : ''}`} /></button>
        <AnimatePresence>{profileOpen && <motion.div role="menu" initial={{ opacity: 0, y: 8, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 6, scale: .98 }} transition={{ duration: .16 }} className="absolute right-0 top-full z-50 mt-2 w-[230px] overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-xl shadow-ink/10"><div className="border-b border-line px-3 pb-3 pt-2"><p className="text-xs font-extrabold text-ink">Admin Demo</p><p className="mt-1 text-[10px] text-[#87928b]">admin@inocheckup.id</p></div><button role="menuitem" onClick={() => setProfileOpen(false)} className="admin-profile-item mt-2"><CircleUserRound size={16} />Profil</button><button role="menuitem" onClick={() => setProfileOpen(false)} className="admin-profile-item"><SlidersHorizontal size={16} />Pengaturan</button><div className="my-1 border-t border-line" /><button role="menuitem" onClick={onLogout} className="admin-profile-item text-[#b44d40] hover:bg-[#fff2ef]"><LogOut size={16} />Keluar</button></motion.div>}</AnimatePresence>
      </div>
    </div>
  </header>
}

function StatCard({ stat, index }) {
  const Icon = iconMap[stat.icon]
  return <motion.article initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.06 }} className="rounded-2xl border border-line bg-white p-4 shadow-sm shadow-forest/[.025] sm:p-5">
    <div className="flex items-start justify-between"><span className={`flex h-10 w-10 items-center justify-center rounded-xl ${stat.tone === 'lime' ? 'bg-lime/35 text-forest' : stat.tone === 'mint' ? 'bg-mint text-forest' : stat.tone === 'peach' ? 'bg-[#fff0e5] text-[#b26a42]' : 'bg-[#e8f1f5] text-[#4b7388]'}`}><Icon size={19} /></span><span className="inline-flex items-center gap-1 rounded-full bg-[#eef7ec] px-2 py-1 text-[10px] font-bold text-[#45855d]"><ArrowUpRight size={12} />{stat.change}</span></div>
    <p className="mt-5 text-[11px] font-medium text-[#7c8982]">{stat.label}</p><p className="mt-1 text-[25px] font-extrabold tracking-tight text-ink"><CountUp to={stat.value} suffix={stat.suffix} duration={1.5} /></p>
  </motion.article>
}

function ChartTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null
  return <div className="rounded-xl border border-line bg-white px-3 py-2 shadow-lg"><p className="text-[10px] font-semibold text-[#7c8982]">{label}</p>{payload.map((item) => <p key={item.dataKey} className="mt-1 text-xs font-bold text-forest">{item.name}: {item.value.toLocaleString('id-ID')}</p>)}</div>
}

function Overview() {
  return <motion.div key="overview" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5 sm:space-y-6">
    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end"><div><p className="text-xs font-semibold text-forest">Selamat datang kembali 👋</p><h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">Ringkasan platform</h2><p className="mt-1 text-xs text-[#7c8982]">Pantau performa INOCHECKUP hari ini.</p></div><button className="inline-flex h-9 w-fit items-center gap-2 rounded-xl border border-line bg-white px-3 text-[11px] font-semibold text-[#52625b]">12 bulan terakhir <ChevronDown size={14} /></button></div>
    <div className="grid grid-cols-1 gap-3 min-[480px]:grid-cols-2 xl:grid-cols-4">{adminStats.map((stat, index) => <StatCard key={stat.label} stat={stat} index={index} />)}</div>
    <div className="grid gap-4 xl:grid-cols-[1.55fr_1fr]">
      <section className="rounded-2xl border border-line bg-white p-4 sm:p-5"><div className="mb-4 flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-sm font-extrabold text-ink">Pendaftaran</h3><p className="mt-1 text-[10px] text-[#87928b]">Jumlah pendaftar baru per bulan</p></div><div className="flex items-center gap-3 text-[10px] font-semibold text-[#718078]"><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-forest" />2026</span><span className="flex items-center gap-1.5"><i className="h-2 w-2 rounded-full bg-lime" />2025</span></div></div><div className="h-[235px] w-full"><ResponsiveContainer width="100%" height="100%"><AreaChart data={registrationData} margin={{ top: 8, right: 4, left: -22, bottom: 0 }}><defs><linearGradient id="adminRegGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1a453b" stopOpacity={0.18} /><stop offset="95%" stopColor="#1a453b" stopOpacity={0.01} /></linearGradient></defs><CartesianGrid vertical={false} stroke="#f0eee8" strokeDasharray="3 3" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#87928b', fontSize: 10 }} /><YAxis axisLine={false} tickLine={false} tick={{ fill: '#a0aaa4', fontSize: 9 }} /><Tooltip content={<ChartTooltip />} /><Area type="monotone" dataKey="previous" name="2025" stroke="#b5d477" strokeWidth={2} fill="transparent" strokeDasharray="4 4" /><Area type="monotone" dataKey="total" name="2026" stroke="#1a453b" strokeWidth={2.5} fill="url(#adminRegGradient)" activeDot={{ r: 4, fill: '#c8f169', stroke: '#1a453b', strokeWidth: 2 }} /></AreaChart></ResponsiveContainer></div></section>
      <section className="rounded-2xl border border-line bg-white p-4 sm:p-5"><div className="mb-4"><h3 className="text-sm font-extrabold text-ink">Pendaftar per jurusan</h3><p className="mt-1 text-[10px] text-[#87928b]">Program paling diminati</p></div><div className="h-[235px] w-full"><ResponsiveContainer width="100%" height="100%"><BarChart data={majorData} layout="vertical" margin={{ top: 0, right: 6, left: 8, bottom: 0 }}><CartesianGrid horizontal={false} stroke="#f0eee8" /><XAxis type="number" hide /><YAxis type="category" dataKey="name" axisLine={false} tickLine={false} width={84} tick={{ fill: '#718078', fontSize: 9 }} /><Tooltip cursor={{ fill: '#f5f7f1' }} content={<ChartTooltip />} /><Bar dataKey="learners" name="Pendaftar" fill="#1a453b" radius={[0, 5, 5, 0]} barSize={14} background={{ fill: '#f4f5f0', radius: 5 }} /></BarChart></ResponsiveContainer></div></section>
    </div>
    <section className="overflow-hidden rounded-2xl border border-line bg-white"><div className="flex items-center justify-between border-b border-line px-4 py-4 sm:px-5"><div><h3 className="text-sm font-extrabold text-ink">Pendaftar terbaru</h3><p className="mt-1 text-[10px] text-[#87928b]">Aktivitas pendaftaran terkini</p></div><button className="text-[11px] font-bold text-forest hover:underline">Lihat semua <ArrowRight size={13} className="ml-1 inline" /></button></div><div className="overflow-x-auto"><table className="admin-table min-w-[680px] w-full text-left"><thead><tr><th>Nama pendaftar</th><th>Program</th><th>Tanggal daftar</th><th>Status</th></tr></thead><tbody>{recentRegistrations.map((person) => <tr key={person.id}><td><div className="flex items-center gap-3"><span className={`flex h-9 w-9 items-center justify-center rounded-full text-[10px] font-extrabold ${person.color === 'lime' ? 'bg-lime/35 text-forest' : person.color === 'lavender' ? 'bg-[#eeeafa] text-[#6554a3]' : person.color === 'peach' ? 'bg-[#ffede2] text-[#a76740]' : person.color === 'blue' ? 'bg-[#e7f1f5] text-[#4b7388]' : 'bg-[#fce8ee] text-[#aa6279]'}`}>{person.initials}</span><span><strong className="block text-xs font-bold text-ink">{person.name}</strong><small className="mt-0.5 block text-[10px] text-[#87928b]">{person.email}</small></span></div></td><td className="text-xs font-medium text-[#52625b]">{person.program}</td><td className="text-[10px] text-[#87928b]">{person.joined}</td><td><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${person.status === 'Aktif' ? 'bg-[#edf7ef] text-[#49865e]' : 'bg-[#fff5e7] text-[#a77a36]'}`}>{person.status}</span></td></tr>)}</tbody></table></div></section>
  </motion.div>
}

function BlogModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || { title: '', category: 'Panduan', author: 'Tim INOCHECKUP', status: 'Draft' })
  const update = (key) => (event) => setForm((old) => ({ ...old, [key]: event.target.value }))
  const submit = (event) => { event.preventDefault(); onSave({ ...form, date: form.date || '23 Des 2026', views: form.views || 0 }) }
  return <div className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/45 p-4" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}><motion.form initial={{ opacity: 0, y: 14, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} onSubmit={submit} className="w-full max-w-lg rounded-3xl bg-white p-5 shadow-2xl sm:p-7"><div className="mb-5 flex items-start justify-between"><div><p className="text-[10px] font-bold uppercase tracking-[.14em] text-forest">Konten blog</p><h2 className="mt-1 text-xl font-extrabold">{initial ? 'Edit artikel' : 'Tambah artikel'}</h2></div><button type="button" onClick={onClose} className="rounded-xl p-2 text-[#718078] hover:bg-cream" aria-label="Tutup"><X size={18} /></button></div><div className="space-y-4"><label className="admin-field"><span>Judul artikel</span><input autoFocus required value={form.title} onChange={update('title')} placeholder="Masukkan judul artikel" /></label><div className="grid gap-4 sm:grid-cols-2"><label className="admin-field"><span>Kategori</span><select value={form.category} onChange={update('category')}>{['Panduan', 'Karier', 'Teknologi', 'Produktivitas', 'Pendidikan'].map((category) => <option key={category}>{category}</option>)}</select></label><label className="admin-field"><span>Status</span><select value={form.status} onChange={update('status')}><option>Draft</option><option>Terbit</option></select></label></div><label className="admin-field"><span>Penulis</span><input value={form.author} onChange={update('author')} /></label></div><div className="mt-7 flex justify-end gap-2"><button type="button" onClick={onClose} className="h-10 rounded-xl border border-line px-4 text-xs font-bold text-[#52625b]">Batal</button><button className="inline-flex h-10 items-center gap-2 rounded-xl bg-forest px-4 text-xs font-bold text-white"><Check size={15} />Simpan artikel</button></div></motion.form></div>
}

function BlogManager() {
  const [posts, setPosts] = useState(initialBlogPosts)
  const [query, setQuery] = useState('')
  const [modal, setModal] = useState(null)
  const filtered = useMemo(() => posts.filter((post) => `${post.title} ${post.category} ${post.author}`.toLowerCase().includes(query.toLowerCase())), [posts, query])
  const save = (post) => {
    if (post.id) setPosts((items) => items.map((item) => item.id === post.id ? post : item))
    else setPosts((items) => [{ ...post, id: Math.max(0, ...items.map((item) => item.id)) + 1 }, ...items])
    setModal(null)
  }
  const remove = (id) => { if (window.confirm('Hapus artikel ini dari data demo?')) setPosts((items) => items.filter((item) => item.id !== id)) }
  return <motion.div key="blog" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="space-y-5"><div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end"><div><p className="text-xs font-semibold text-forest">Pusat konten</p><h2 className="mt-1 text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">Kelola Blog</h2><p className="mt-1 text-xs text-[#7c8982]">Buat, perbarui, dan atur artikel INOCHECKUP.</p></div><button onClick={() => setModal({ mode: 'create' })} className="inline-flex h-10 w-fit items-center gap-2 rounded-xl bg-forest px-4 text-xs font-bold text-white shadow-sm transition hover:bg-[#235a4d]"><Plus size={16} />Tambah artikel</button></div>
    <section className="overflow-hidden rounded-2xl border border-line bg-white"><div className="flex flex-col gap-3 border-b border-line p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5"><div><h3 className="text-sm font-extrabold">Semua artikel <span className="ml-1 rounded-md bg-cream px-1.5 py-0.5 text-[10px] text-[#718078]">{filtered.length}</span></h3><p className="mt-1 text-[10px] text-[#87928b]">Data contoh lokal untuk dashboard demo</p></div><label className="relative block w-full sm:w-[260px]"><Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9aa59e]" /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari judul, kategori, penulis..." className="h-10 w-full rounded-xl border border-line bg-[#fcfcfa] pl-9 pr-3 text-[11px] outline-none transition focus:border-forest" /></label></div><div className="overflow-x-auto"><table className="admin-table min-w-[760px] w-full text-left"><thead><tr><th>Artikel</th><th>Kategori</th><th>Penulis</th><th>Tanggal</th><th>Status</th><th className="text-right">Aksi</th></tr></thead><tbody>{filtered.length ? filtered.map((post) => <tr key={post.id}><td className="max-w-[320px]"><strong className="block truncate text-xs font-bold text-ink">{post.title}</strong><small className="mt-1 block text-[10px] text-[#87928b]">{post.views.toLocaleString('id-ID')} tayangan</small></td><td><span className="rounded-full bg-mint px-2.5 py-1 text-[10px] font-bold text-forest">{post.category}</span></td><td className="text-xs text-[#52625b]">{post.author}</td><td className="text-[10px] text-[#87928b]">{post.date}</td><td><span className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${post.status === 'Terbit' ? 'bg-[#edf7ef] text-[#49865e]' : 'bg-[#fff5e7] text-[#a77a36]'}`}>{post.status}</span></td><td><div className="flex justify-end gap-1"><button title="Edit artikel" aria-label={`Edit ${post.title}`} onClick={() => setModal(post)} className="rounded-lg p-2 text-[#718078] hover:bg-mint hover:text-forest"><Pencil size={15} /></button><button title="Hapus artikel" aria-label={`Hapus ${post.title}`} onClick={() => remove(post.id)} className="rounded-lg p-2 text-[#718078] hover:bg-[#fff0ee] hover:text-[#b44d40]"><Trash2 size={15} /></button></div></td></tr>) : <tr><td colSpan="6" className="py-14 text-center text-xs text-[#87928b]">Tidak ada artikel yang cocok dengan pencarianmu.</td></tr>}</tbody></table></div><div className="flex items-center justify-between border-t border-line px-4 py-3 text-[10px] text-[#87928b] sm:px-5"><span>Menampilkan {filtered.length} dari {posts.length} artikel</span><button className="rounded-lg border border-line px-3 py-1.5 font-semibold text-[#52625b]">Halaman 1 dari 1</button></div></section>
    {modal && <BlogModal initial={modal.id ? modal : null} onClose={() => setModal(null)} onSave={save} />}
  </motion.div>
}

export default function AdminApp() {
  const [page, setPage] = useState('overview')
  const [drawerOpen, setDrawerOpen] = useState(() => window.innerWidth < 1024 && sessionStorage.getItem('inocheckup-admin-splash') === 'pending')
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('inocheckup-admin-sidebar') === 'mini')
  const [authorized, setAuthorized] = useState(false)
  const [showSplash, setShowSplash] = useState(() => sessionStorage.getItem('inocheckup-admin-splash') === 'pending')
  const [sidebarLogoVisible, setSidebarLogoVisible] = useState(() => sessionStorage.getItem('inocheckup-admin-splash') !== 'pending')
  const [dashboardVisible, setDashboardVisible] = useState(() => sessionStorage.getItem('inocheckup-admin-splash') !== 'pending')
  const [dashboardReady, setDashboardReady] = useState(false)
  const logoRef = useRef(null)
  const collapsedRef = useRef(collapsed)
  useEffect(() => {
    sessionStorage.removeItem('inocheckup-admin-splash')
    if (sessionStorage.getItem('inocheckup-admin-demo-session') === 'active') setAuthorized(true)
    else window.location.replace('/masuk?next=%2Fadmin')
  }, [])
  useEffect(() => {
    let secondFrame
    const firstFrame = window.requestAnimationFrame(() => {
      secondFrame = window.requestAnimationFrame(() => setDashboardReady(true))
    })
    return () => {
      window.cancelAnimationFrame(firstFrame)
      if (secondFrame) window.cancelAnimationFrame(secondFrame)
    }
  }, [])
  const startDashboard = useCallback(() => setDashboardVisible(true), [])
  const finishSplash = useCallback(() => {
    setDashboardVisible(true)
    setShowSplash(false)
    setSidebarLogoVisible(true)
    setDrawerOpen(false)
  }, [])
  const toggleSidebar = useCallback(() => {
    const next = !collapsedRef.current
    collapsedRef.current = next
    setCollapsed(next)
    localStorage.setItem('inocheckup-admin-sidebar', next ? 'mini' : 'wide')
  }, [])
  const logout = useCallback(() => {
    sessionStorage.removeItem('inocheckup-admin-demo-session')
    sessionStorage.removeItem('inocheckup-admin-splash')
    window.location.assign('/masuk')
  }, [])
  if (!authorized) return <div className="grid min-h-screen place-items-center bg-cream text-sm font-semibold text-forest">Mengalihkan ke halaman masuk admin…</div>
  return <>
    <div className="min-h-screen bg-cream">
      <Sidebar page={page} onNavigate={setPage} open={drawerOpen} onClose={() => setDrawerOpen(false)} collapsed={collapsed} onToggle={toggleSidebar} logoRef={logoRef} logoVisible={sidebarLogoVisible} />
      <motion.div initial={false} animate={{ scale: dashboardVisible ? 1 : 0.98, opacity: dashboardVisible ? 1 : 0.92 }} transition={{ duration: 1.4, ease: [0.65, 0, 0.35, 1] }} className={`min-h-screen origin-center transition-[padding] duration-300 ease-in-out ${collapsed ? 'lg:pl-20' : 'lg:pl-64'}`}>
        {dashboardVisible && <><AdminTopbar page={page} onMenu={() => setDrawerOpen(true)} onLogout={logout} /><main className="mx-auto max-w-[1440px] p-4 sm:p-6 lg:p-9">{page === 'overview' ? <Overview /> : page === 'blog' ? <BlogManager /> : page === 'checkup-bank' ? <QuestionBankManager /> : <CheckupResultsManager />}<footer className="mt-9 border-t border-line pt-4 text-[10px] text-[#9aa59e]">© 2026 INOCHECKUP · Dashboard admin demo</footer></main></>}
      </motion.div>
    </div>
    {showSplash && <LoginSplash ready={dashboardReady} targetRef={logoRef} onRevealStart={startDashboard} onComplete={finishSplash} />}
  </>
}
