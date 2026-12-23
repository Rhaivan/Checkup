import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Reveal from '../components/ui/Reveal.jsx'
import Button from '../components/ui/Button.jsx'
import { useExternalLanguage } from '../i18n.jsx'

export default function AppPromo() {
  const { t } = useExternalLanguage()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8])
  const y = useTransform(scrollYProgress, [0, 1], [60, -60])

  return (
    <section ref={ref} className="container-x pb-6 pt-20">
      <div className="flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[32px] bg-mint p-8 md:p-12">
        <Reveal variant="left" className="min-w-0 flex-[1_1_420px]">
          <h2 className="mb-3 text-3xl font-extrabold leading-tight md:text-[34px]">{t('appTitle')}</h2>
          <p className="mb-6 text-base leading-relaxed text-[#3b4d46]">{t('appText')}</p>
          <div className="flex flex-wrap gap-3">
            <Button href="#" variant="dark">App Store</Button>
            <Button href="#" variant="dark">Google Play</Button>
          </div>
        </Reveal>
        <motion.div style={{ rotate, y }} className="relative aspect-[3/4] w-[280px] flex-none">
          <motion.div animate={{ y: [0, -14, 0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="flex h-full w-full items-center justify-center rounded-[28px] bg-lime font-bold text-forest shadow-2xl">
            {t('appMock')}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
