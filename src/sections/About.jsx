import { ArrowUpRight, BriefcaseBusiness, Lightbulb, Target } from 'lucide-react'
import Reveal from '../components/ui/Reveal.jsx'
import { Stagger, StaggerItem } from '../components/ui/Stagger.jsx'
import { useExternalLanguage } from '../i18n.jsx'

const pillars = [
  { icon: Lightbulb, title: ['Kenali potensimu', 'Discover your potential'], text: ['Pahami kemampuan dan minat sebagai langkah awal menentukan arah.', 'Understand your strengths and interests as the first step toward finding your direction.'] },
  { icon: Target, title: ['Kembangkan keterampilan', 'Build your skills'], text: ['Belajar lewat materi dan jurusan yang dekat dengan kebutuhan dunia kerja.', 'Learn through courses and paths that connect with real workplace needs.'] },
  { icon: BriefcaseBusiness, title: ['Siapkan langkah karier', 'Prepare for your career'], text: ['Bangun bekal dan rasa percaya diri untuk melangkah ke perusahaan.', 'Build the skills and confidence to take your next career step.'] },
]

export default function About() {
  const { t, lang } = useExternalLanguage()
  return (
    <section id="tentang" className="container-x py-20">
      <div className="grid gap-8 lg:grid-cols-[.9fr_1.1fr] lg:gap-14">
        <Reveal variant="left" className="rounded-[28px] bg-forest p-7 text-white md:p-10">
          <p className="text-sm font-bold uppercase tracking-[.08em] text-lime">{t('aboutCompany')}</p>
          <h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{t('knowPotential')}</h2>
          <p className="mt-5 leading-relaxed text-white/75">{t('aboutText')}</p>
          <a href="#kontak" className="mt-7 inline-flex min-h-[44px] items-center gap-2 font-bold text-lime transition-colors hover:text-white">{t('knowUs')} <ArrowUpRight className="h-4 w-4" /></a>
          <div aria-hidden="true" className="mt-8 h-1.5 w-24 rounded-full bg-lime" />
        </Reveal>

        <Stagger className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1" gap={0.1}>
          {pillars.map(({ icon: Icon, title, text }) => (
            <StaggerItem key={title[0]}>
              <article className="flex h-full items-start gap-4 rounded-3xl border border-line bg-white p-5 md:p-6">
                <span className="flex h-12 w-12 flex-none items-center justify-center rounded-2xl bg-mint text-forest"><Icon className="h-6 w-6" aria-hidden /></span>
                <div><h3 className="font-extrabold">{title[lang === 'en' ? 1 : 0]}</h3><p className="mt-1.5 text-sm leading-relaxed text-[#52625b]">{text[lang === 'en' ? 1 : 0]}</p></div>
              </article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
