import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal.jsx'

/** Judul bagian + tautan "lihat semua" di kanan. */
export default function SectionHeader({ eyebrow, title, linkLabel, href = '#', className = '' }) {
  return (
    <Reveal variant="left" className={`mb-10 flex flex-wrap items-end justify-between gap-4 ${className}`}>
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h2 className="h2 mt-2 max-w-[640px]">{title}</h2>
      </div>
      {linkLabel && (
        <a href={href} className="group flex min-h-[44px] items-center gap-2 font-bold text-forest">
          {linkLabel}
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-2" aria-hidden />
        </a>
      )}
    </Reveal>
  )
}
