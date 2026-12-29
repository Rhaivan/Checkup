import { useEffect, useState } from 'react'
import { getCurrentUser, logoutParticipant } from './api.js'

const navItems = [
  { label: 'Dashboard', href: '/checkup/dashboard', key: 'dashboard' },
  { label: 'Mulai Pengujian', href: '/checkup', key: 'start' },
  { label: 'Riwayat Tes', href: '/checkup/riwayat', key: 'history' },
  { label: 'Profil', href: '/checkup/profil', key: 'profile' },
]

export function CheckupHeader({ compact = false }) {
  const [user, setUser] = useState(null)
  useEffect(() => {
    let active = true
    getCurrentUser().then((current) => { if (active) setUser(current) }).catch(() => {})
    return () => { active = false }
  }, [])
  return <header className="border-b border-line bg-white/95 shadow-sm shadow-forest/5">
    <div className="mx-auto flex min-h-[68px] max-w-[1280px] items-center justify-between gap-2 px-3 sm:min-h-[76px] sm:gap-5 sm:px-8">
      <a href="/checkup" className="flex min-w-0 items-center gap-2.5 text-forest" aria-label="INOTAL Check Up, beranda">
        <span className="grid h-8 w-8 flex-none place-items-center rounded-[10px] bg-forest text-sm font-black text-lime sm:h-10 sm:w-10 sm:text-lg">K</span>
        <strong className="whitespace-nowrap text-xs font-extrabold tracking-wide sm:text-lg">INOCHECKUP</strong>
      </a>
      {!compact && <nav className="hidden items-center gap-8 text-sm font-semibold text-[#52625b] md:flex"><a href="/" className="hover:text-forest">Beranda</a><a href="/checkup" className="text-forest">Jurusan</a><a href="/tentang" className="hover:text-forest">Tentang</a></nav>}
      <div className="min-w-0 text-right">{user ? <><span className="block text-[10px] text-[#718078] sm:text-[11px]">Akun peserta</span><strong className="block max-w-24 truncate text-xs text-forest sm:max-w-40 sm:text-sm">{user.name || user.email}</strong></> : <div className="flex gap-1 text-[10px] sm:gap-2 sm:text-sm"><a className="rounded-full border border-line px-3 py-1.5 font-semibold text-forest sm:py-2" href="/masuk?next=%2Fcheckup">Masuk</a><a className="rounded-full bg-forest px-3 py-1.5 font-semibold text-white sm:py-2" href="/daftar?next=%2Fcheckup">Daftar</a></div>}</div>
    </div>
  </header>
}

export function CheckupFooter() {
  return <footer className="mt-auto border-t border-[#2a4339] bg-ink text-[#d3e3da]"><div className="mx-auto flex min-h-16 max-w-[1280px] items-center justify-between gap-4 px-5 text-[11px] sm:px-8"><strong className="text-white">INOCHECKUP</strong><span className="text-right">Portal pengujian magang dan karyawan</span></div></footer>
}

export function ParticipantShell({ active, children }) {
  async function logout() {
    await logoutParticipant()
    window.location.assign('/masuk')
  }
  return <div className="mx-auto w-full max-w-[1280px] flex-1 px-5 py-6 sm:px-8 sm:py-8">
    <div className="mb-5 text-xs text-[#718078]"><a href="/" className="hover:text-forest">Beranda</a><span className="px-2">/</span><span>Area peserta</span>{active !== 'dashboard' && <><span className="px-2">/</span><span>{navItems.find((item) => item.key === active)?.label || active}</span></>}</div>
    <div className="grid gap-6 lg:grid-cols-[236px_minmax(0,1fr)] lg:gap-9">
      <aside className="flex flex-col rounded-3xl border border-line bg-white p-3 shadow-sm shadow-forest/[.03] lg:min-h-[610px] lg:p-4">
        <p className="px-3 py-3 text-[10px] font-bold tracking-[.12em] text-[#87928b]">AREA PESERTA</p>
        <nav className="grid grid-cols-2 gap-1 sm:grid-cols-4 lg:flex lg:flex-col" aria-label="Navigasi peserta">
          {navItems.map((item) => <a key={item.key} href={item.href} aria-current={active === item.key ? 'page' : undefined} className={`flex min-h-11 items-center rounded-xl px-3 text-xs transition-colors sm:text-sm ${active === item.key ? 'bg-mint font-bold text-forest' : 'text-[#52625b] hover:bg-cream hover:text-forest'}`}>{item.label}</a>)}
        </nav>
        <button type="button" onClick={logout} className="mt-4 flex min-h-11 items-center justify-center rounded-xl border border-line bg-white text-sm font-semibold text-[#52625b] transition-colors hover:bg-cream hover:text-forest lg:mt-auto">Keluar</button>
      </aside>
      <div className="min-w-0">{children}</div>
    </div>
  </div>
}
