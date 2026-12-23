import { Quote, Star } from 'lucide-react'
import { motion } from 'framer-motion'
import { reviews, testimonialStats } from '../data/content.js'
import Reveal from '../components/ui/Reveal.jsx'
import CountUp from '../components/ui/CountUp.jsx'
import { useExternalLanguage } from '../i18n.jsx'

export default function Testimonials() {
  const { t } = useExternalLanguage()
  return (
    <section className="container-x pb-6 pt-20">
      <Reveal variant="zoom" className="flex flex-wrap gap-10 rounded-[32px] bg-forest p-8 text-white md:p-12">
        <Reveal variant="left" delay={0.2} className="min-w-0 flex-[1_1_320px]">
          <h2 className="h2 mb-4 leading-tight">{t('testimonials')}</h2>
          <div className="mt-7 flex gap-8">
            {testimonialStats.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-extrabold text-lime"><CountUp to={s.value} suffix={s.suffix} /></div>
                <div className="text-sm text-[#d3e3da]">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
        <div className="grid min-w-0 flex-[2_1_460px] gap-5 sm:grid-cols-2">
          {reviews.map((r, i) => (
            <Reveal key={i} variant={i % 2 ? 'right' : 'left'} delay={0.3 + i * 0.15}>
              <motion.figure whileHover={{ y: -6, rotate: i % 2 ? 1 : -1 }} className="flex h-full flex-col gap-4 rounded-[22px] bg-white p-6 text-ink">
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-[#e8a317]" aria-label="Rating bintang">
                    {[0, 1, 2, 3, 4].map((k) => (
                      <motion.span key={k} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 0.6 + k * 0.08, type: 'spring' }}>
                        <Star className="h-4 w-4 fill-current" aria-hidden />
                      </motion.span>
                    ))}
                  </div>
                  <Quote className="h-6 w-6 text-mint" fill="currentColor" aria-hidden />
                </div>
                <blockquote className="text-base leading-relaxed">{r.text}</blockquote>
                <figcaption className="text-sm font-bold text-forest">{r.author} · {r.course}</figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </Reveal>
    </section>
  )
}
