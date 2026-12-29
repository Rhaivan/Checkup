import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/content.js'
import Button from '../ui/Button.jsx'
import { useLanguage } from '../../i18n.jsx'

export default function Navbar() {
  const { lang, setLang, t } = useLanguage()
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [participant, setParticipant] = useState(null)

  useEffect(() => {
    let active = true
    const loadParticipant = () => {
      try { if (active) setParticipant(JSON.parse(localStorage.getItem('inocheckup-checkup-session')) || null) }
      catch { if (active) setParticipant(null) }
    }
    loadParticipant()
    window.addEventListener('inocheckup-participant-change', loadParticipant)
    return () => { active = false; window.removeEventListener('inocheckup-participant-change', loadParticipant) }
  }, [])

  async function signOutParticipant() {
    localStorage.removeItem('inocheckup-checkup-session')
    window.dispatchEvent(new Event('inocheckup-participant-change'))
    setParticipant(null)
    window.location.assign('/checkup')
  }

  // sembunyi saat scroll turun, muncul lagi saat scroll naik
  useMotionValueEvent(scrollY, 'change', (v) => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 240 && !open)
    setScrolled(v > 20)
  })

  return (
    <motion.header
      animate={{ y: hidden ? '-100%' : 0 }}
      transition={{ duration: 0.3, ease: 'easeInOut' }}
      className={`sticky top-0 z-50 border-b border-line bg-white/90 backdrop-blur transition-shadow ${scrolled ? 'shadow-lg shadow-forest/10' : ''}`}
    >
      <div className="container-x flex items-center justify-between gap-4 py-3.5">
        <a href="/" className="flex items-center gap-2.5 text-2xl font-extrabold text-forest">
          <motion.span
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-forest text-lg text-lime"
          >
            K
          </motion.span>
          INOCHECKUP
        </a>

        <nav className="hidden items-center gap-5 text-sm font-semibold lg:flex">
          {navLinks.map((l, i) => (
            <a key={l.label} href={l.href} className="group relative flex min-h-[44px] items-center hover:text-forest">
              {[t('home'), t('about'), t('instructors'), t('blog'), t('contact')][i]}
              <span className="absolute bottom-1.5 left-0 h-0.5 w-full origin-left scale-x-0 bg-forest transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <div className="language-switch" role="group" aria-label={t('language')}>
            <button type="button" onClick={() => setLang('en')} aria-pressed={lang === 'en'} className={lang === 'en' ? 'active' : ''}>EN</button>
            <span aria-hidden="true" />
            <button type="button" onClick={() => setLang('id')} aria-pressed={lang === 'id'} className={lang === 'id' ? 'active' : ''}>ID</button>
          </div>
          {participant ? <div className="flex items-center gap-3 text-xs"><span className="max-w-28 truncate font-bold text-forest">{participant.name || participant.email}</span><a href="/checkup/riwayat" className="font-semibold hover:text-forest">Riwayat tes</a><a href="/checkup/profil" className="font-semibold hover:text-forest">Profil</a><button type="button" onClick={signOutParticipant} className="font-bold text-[#9b473e]">Keluar</button></div> : <><a href="/masuk" className="flex min-h-[44px] items-center px-2 text-sm font-semibold">{t('signIn')}</a><Button href="/daftar">{t('signUp')}</Button></>}
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          className={`flex h-11 items-center justify-center gap-2 rounded-full border border-line px-3 md:hidden ${participant ? 'w-auto' : 'w-11'}`}
        >
          {participant && <span className="max-w-28 truncate text-xs font-bold text-forest">{participant.name || participant.email}</span>}
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-line bg-white md:hidden"
          >
            <div className="container-x flex flex-col py-3">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex min-h-[48px] items-center text-lg font-semibold"
                >
                  {l.label}
                </motion.a>
              ))}
              <div className="mt-2 flex items-center justify-between border-t border-line pt-3">
                <span className="text-sm font-semibold text-[#52625b]">{t('language')}</span>
                <div className="language-switch" role="group" aria-label={t('language')}>
                  <button type="button" onClick={() => setLang('en')} aria-pressed={lang === 'en'} className={lang === 'en' ? 'active' : ''}>EN</button>
                  <span aria-hidden="true" />
                  <button type="button" onClick={() => setLang('id')} aria-pressed={lang === 'id'} className={lang === 'id' ? 'active' : ''}>ID</button>
                </div>
              </div>
              <div className="mt-3 flex gap-3 border-t border-line pt-3">
                {participant ? <><a onClick={() => setOpen(false)} href="/checkup/riwayat" className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-line text-sm font-semibold">Riwayat tes</a><a onClick={() => setOpen(false)} href="/checkup/profil" className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-line text-sm font-semibold">Profil</a><button type="button" onClick={signOutParticipant} className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-forest text-sm font-semibold text-white">Keluar</button></> : <><a href="/masuk" className="flex min-h-11 flex-1 items-center justify-center rounded-full border border-line text-sm font-semibold">{t('signIn')}</a><a href="/daftar" className="flex min-h-11 flex-1 items-center justify-center rounded-full bg-forest text-sm font-semibold text-white">{t('signUp')}</a></>}
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
