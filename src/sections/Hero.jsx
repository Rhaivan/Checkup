import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Award, Infinity as InfinityIcon, Play } from 'lucide-react'
import Button from '../components/ui/Button.jsx'
import CountUp from '../components/ui/CountUp.jsx'
import Tilt from '../components/ui/Tilt.jsx'
import { ease } from '../components/ui/Reveal.jsx'
import { heroStats } from '../data/content.js'

const words = 'Bangun keterampilan nyata bersama kursus dari para ahli'.split(' ')
const accent = new Set(['keterampilan', 'nyata'])

const wordV = { hidden: { y: '110%' }, show: { y: 0, transition: { duration: 0.8, ease } } }
const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
})

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yBig = useTransform(scrollYProgress, [0, 1], [0, 180])
  const ySmall = useTransform(scrollYProgress, [0, 1], [0, -140])
  const yPanel = useTransform(scrollYProgress, [0, 1], [0, 70])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section id="beranda" ref={ref} className="relative overflow-hidden bg-forest text-white">
      {/* lingkaran dekoratif dengan parallax */}
      <motion.div style={{ y: yBig }} className="absolute -right-36 -top-40 h-[520px] w-[520px] rounded-full bg-forest-700">
        <motion.div animate={{ x: [0, -24, 0], y: [0, 28, 0] }} transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }} className="h-full w-full rounded-full" />
      </motion.div>
      <motion.div style={{ y: ySmall }} className="absolute -bottom-52 right-32 h-[360px] w-[360px] rounded-full bg-lime/90" />

      <div className="container-x relative flex flex-wrap items-center gap-12 pb-24 pt-20">
        <motion.div style={{ opacity: fade }} className="min-w-0 flex-[1_1_520px]">
          <motion.span {...fadeUp(0)} className="inline-block animate-ring rounded-full bg-forest-700 px-4 py-2 text-sm font-bold text-lime motion-reduce:animate-none">
            Baru! Belajar kapan saja, di mana saja
          </motion.span>

          <motion.h1
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } } }}
            className="my-5 text-[clamp(36px,5vw,60px)] font-extrabold leading-[1.08] tracking-tight"
          >
            {words.map((w, i) => (
              <span key={i} className="mr-[.25em] inline-block overflow-hidden align-bottom">
                <motion.span variants={wordV} className={`inline-block ${accent.has(w) ? 'text-lime' : ''}`}>{w}</motion.span>
              </span>
            ))}
          </motion.h1>

          <motion.p {...fadeUp(0.7)} className="mb-8 max-w-[520px] text-lg leading-relaxed text-[#d3e3da]">
            Pilih kelas yang sesuai tujuanmu, belajar sesuai ritmemu, dan dapatkan sertifikat setelah selesai.
          </motion.p>

          <motion.div {...fadeUp(0.85)} className="mb-7 flex flex-wrap gap-3.5">
            <Button href="#kursus" variant="lime">Daftar sekarang</Button>
            <Button href="#cara" variant="outline"><Play className="h-4 w-4" aria-hidden /> Lihat cara belajar</Button>
          </motion.div>

          <motion.div {...fadeUp(1)} className="flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-semibold text-[#d3e3da]">
            <span>Kursus online</span>
            <span>Akses seumur hidup</span>
            <span>Sertifikat</span>
          </motion.div>
        </motion.div>

        <div className="min-w-0 flex-[1_1_380px]">
          <motion.div style={{ y: yPanel }} initial={{ opacity: 0, scale: 0.9, rotate: -3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.9, delay: 0.3, ease }} className="relative">
            {/* Ganti panel ini dengan <img src="..." /> bila sudah punya foto */}
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[28px] bg-forest-600">
              <motion.div animate={{ scale: [1, 1.25, 1] }} transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }} className="absolute -left-10 top-10 h-48 w-48 rounded-full bg-lime/30" />
              <motion.div animate={{ scale: [1.2, 1, 1.2] }} transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }} className="absolute -bottom-10 right-6 h-56 w-56 rounded-full bg-forest-700" />
              <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-lime">Foto pelajar (hero)</div>
            </div>

            <motion.div animate={{ y: [0, -12, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="absolute -left-4 bottom-10 flex items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 text-ink shadow-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-forest"><Award className="h-5 w-5" aria-hidden /></span>
              <span className="text-sm font-bold">Sertifikat<br /><span className="font-medium text-[#52625b]">setelah lulus</span></span>
            </motion.div>
            <motion.div animate={{ y: [0, 12, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="absolute -right-3 top-8 flex items-center gap-3 rounded-2xl bg-white p-3.5 pr-5 text-ink shadow-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-mint text-forest"><InfinityIcon className="h-5 w-5" aria-hidden /></span>
              <span className="text-sm font-bold">Akses<br /><span className="font-medium text-[#52625b]">seumur hidup</span></span>
            </motion.div>
          </motion.div>

          <div className="mt-5 grid grid-cols-3 gap-3">
            {heroStats.map((s, i) => (
              <Tilt key={s.label} max={12}>
                <motion.div {...fadeUp(1.1 + i * 0.12)} className="rounded-[18px] bg-white p-4 text-ink">
                  <div className="text-2xl font-extrabold text-forest"><CountUp to={s.value} suffix={s.suffix} decimals={s.decimals} /></div>
                  <div className="mt-0.5 text-[13px] text-[#4a5a54]">{s.label}</div>
                </motion.div>
              </Tilt>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
