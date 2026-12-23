import { motion } from 'framer-motion'
import { steps } from '../data/content.js'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import { Stagger, StaggerItem } from '../components/ui/Stagger.jsx'
import { useExternalLanguage } from '../i18n.jsx'

export default function HowItWorks() {
  const { lang, t } = useExternalLanguage()
  return (
    <section id="cara" className="container-x pb-6 pt-20">
      <SectionHeader eyebrow={t('learningWay')} title={t('simpleProcess')} />
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.15}>
        {steps.map((s, i) => (
          <StaggerItem key={s.title}>
            <motion.div whileHover={{ y: -8 }} className="group h-full rounded-3xl bg-mint p-7 transition-shadow hover:shadow-xl hover:shadow-forest/10">
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 160, damping: 12, delay: 0.2 + i * 0.15 }}
                className="flex h-12 w-12 items-center justify-center rounded-full bg-forest text-xl font-extrabold text-lime transition-transform duration-300 group-hover:rotate-[360deg]"
              >
                {i + 1}
              </motion.div>
              <h3 className="mb-2 mt-5 text-xl font-bold">{s.title}</h3>
              <p className="text-[15px] leading-relaxed text-[#3b4d46]">{s.text}</p>
            </motion.div>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
