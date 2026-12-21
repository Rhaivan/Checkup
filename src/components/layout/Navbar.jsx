import { useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../../data/content.js'
import Button from '../ui/Button.jsx'

export default function Navbar() {
  const { scrollY } = useScroll()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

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
        <a href="#beranda" className="flex items-center gap-2.5 text-2xl font-extrabold text-forest">
          <motion.span
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.6 }}
            className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-forest text-lg text-lime"
          >
            K
          </motion.span>
          INOCHECKUP
        </a>

        <nav className="hidden items-center gap-7 text-[15px] font-semibold md:flex">
          {navLinks.map((l) => (
            <a key={l.label} href={l.href} className="group relative flex min-h-[44px] items-center hover:text-forest">
              {l.label}
              <span className="absolute bottom-1.5 left-0 h-0.5 w-full origin-left scale-x-0 bg-forest transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a href="#" className="flex min-h-[44px] items-center px-2 text-[15px] font-semibold">Masuk</a>
          <Button href="#kursus">Daftar sekarang</Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={open}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-line md:hidden"
        >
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
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
