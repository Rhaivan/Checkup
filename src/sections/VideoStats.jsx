import { Play } from 'lucide-react'
import { motion } from 'framer-motion'
import { bigStats } from '../data/content.js'
import Reveal from '../components/ui/Reveal.jsx'
import CountUp from '../components/ui/CountUp.jsx'
import { Stagger, StaggerItem } from '../components/ui/Stagger.jsx'

export default function VideoStats() {
  return (
    <section className="container-x pb-6 pt-20">
      <Reveal variant="zoom" className="flex flex-wrap items-center gap-10 rounded-[32px] bg-ink p-8 text-white md:p-10">
        <div className="relative aspect-video min-w-0 flex-[1_1_380px] overflow-hidden rounded-[20px] bg-[#1f3a31]">
          <div className="absolute inset-0 flex items-center justify-center text-sm font-bold text-lime">Thumbnail video pengantar</div>
          <motion.a
            href="#"
            aria-label="Putar video"
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.95 }}
            className="absolute left-1/2 top-1/2 flex h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 animate-ring items-center justify-center rounded-full bg-lime text-ink motion-reduce:animate-none"
          >
            <Play className="h-7 w-7 translate-x-0.5" aria-hidden />
          </motion.a>
        </div>
        <Stagger className="grid min-w-0 flex-[1_1_380px] grid-cols-2 gap-7" gap={0.12}>
          {bigStats.map((s) => (
            <StaggerItem key={s.label} variant="zoom">
              <div className="text-4xl font-extrabold text-lime"><CountUp to={s.value} suffix={s.suffix} decimals={s.decimals} /></div>
              <div className="mt-1 text-[15px] text-[#d3e3da]">{s.label}</div>
            </StaggerItem>
          ))}
        </Stagger>
      </Reveal>
    </section>
  )
}
