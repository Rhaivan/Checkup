import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { BadgeCheck, BookOpen, BriefcaseBusiness, CheckCircle2, Compass, FileSearch, Lightbulb, MessageSquareText, Target } from 'lucide-react'
import { useExternalLanguage } from '../i18n.jsx'

gsap.registerPlugin(ScrollTrigger)

const experiences = {
  id: {
    edu: [
      { icon: Compass, eyebrow: 'LANGKAH 01 · KENALI ARAH', title: 'Pilih tujuan belajarmu', text: 'Kenali minat dan bidang yang ingin kamu tekuni sebelum memilih kelas.', tags: ['Minat', 'Tujuan'] },
      { icon: BookOpen, eyebrow: 'LANGKAH 02 · BELAJAR', title: 'Belajar sesuai ritmemu', text: 'Akses materi kapan saja dan ulangi bagian yang ingin kamu pahami.', tags: ['Materi pilihan', 'Fleksibel'] },
      { icon: Lightbulb, eyebrow: 'LANGKAH 03 · PRAKTIK', title: 'Ubah ilmu jadi kemampuan', text: 'Latihan dan proyek membantumu menerapkan hal yang sudah dipelajari.', tags: ['Latihan', 'Proyek'] },
      { icon: BadgeCheck, eyebrow: 'LANGKAH 04 · BERTUMBUH', title: 'Tunjukkan pencapaianmu', text: 'Selesaikan kelas dan susun hasil belajarmu sebagai bekal langkah berikutnya.', tags: ['Pencapaian', 'Portofolio'] },
    ],
    checkup: [
      { icon: FileSearch, eyebrow: 'TAHAP 01 · PILIH PERAN', title: 'Tentukan posisi yang dituju', text: 'Pilih bidang atau peran kerja agar asesmen sesuai dengan kebutuhan perusahaan.', tags: ['Peran kerja', 'Kriteria'] },
      { icon: CheckCircle2, eyebrow: 'TAHAP 02 · ASESMEN', title: 'Uji kesiapan dan kompetensi', text: 'Kerjakan asesmen kemampuan dasar dan kompetensi yang relevan dengan posisi.', tags: ['Kompetensi', 'Kemampuan dasar'] },
      { icon: MessageSquareText, eyebrow: 'TAHAP 03 · SIMULASI', title: 'Hadapi situasi kerja', text: 'Latih cara berkomunikasi, mengambil keputusan, dan menyelesaikan masalah.', tags: ['Komunikasi', 'Problem solving'] },
      { icon: Target, eyebrow: 'TAHAP 04 · HASIL', title: 'Lihat area yang perlu disiapkan', text: 'Dapatkan ringkasan kesiapan sebagai bahan evaluasi sebelum melamar atau memegang peran.', tags: ['Ringkasan', 'Persiapan karier'] },
    ],
  },
  en: {
    edu: [
      { icon: Compass, eyebrow: 'STEP 01 · FIND DIRECTION', title: 'Choose your learning goal', text: 'Explore your interests and the fields you want to grow in before choosing a course.', tags: ['Interests', 'Goals'] },
      { icon: BookOpen, eyebrow: 'STEP 02 · LEARN', title: 'Learn at your own pace', text: 'Access lessons anytime and revisit the parts you want to understand better.', tags: ['Curated lessons', 'Flexible'] },
      { icon: Lightbulb, eyebrow: 'STEP 03 · PRACTICE', title: 'Turn knowledge into skills', text: 'Exercises and projects help you apply what you have learned.', tags: ['Exercises', 'Projects'] },
      { icon: BadgeCheck, eyebrow: 'STEP 04 · GROW', title: 'Show your progress', text: 'Complete a course and bring your learning outcomes into your next step.', tags: ['Milestones', 'Portfolio'] },
    ],
    checkup: [
      { icon: FileSearch, eyebrow: 'STAGE 01 · CHOOSE A ROLE', title: 'Select a target position', text: 'Choose a career field or role so the assessment matches company expectations.', tags: ['Job role', 'Criteria'] },
      { icon: CheckCircle2, eyebrow: 'STAGE 02 · ASSESS', title: 'Check role readiness', text: 'Complete foundational and role-specific competency assessments.', tags: ['Competencies', 'Core skills'] },
      { icon: MessageSquareText, eyebrow: 'STAGE 03 · SIMULATE', title: 'Work through real scenarios', text: 'Practice communication, decision-making, and problem-solving at work.', tags: ['Communication', 'Problem solving'] },
      { icon: Target, eyebrow: 'STAGE 04 · REVIEW', title: 'See what to prepare next', text: 'Get a readiness summary to help you prepare before applying or taking on a role.', tags: ['Summary', 'Career prep'] },
    ],
  },
}

const visualContent = {
  id: {
    edu: [
      { icon: Compass, kicker: 'TUJUAN BELAJAR', title: 'Desain digital', note: 'Minat dan arah pilihanmu' },
      { icon: BookOpen, kicker: 'KELAS BERJALAN', title: 'Dasar pengembangan web', note: 'Materi tersimpan, lanjut kapan saja' },
      { icon: Lightbulb, kicker: 'PROYEK PRAKTIK', title: 'Landing page pertamaku', note: '3 bagian · 1 proyek selesai' },
      { icon: BadgeCheck, kicker: 'SERTIFIKAT SELESAI', title: 'Pencapaian belajarmu', note: 'Siap ditambahkan ke portofolio' },
    ],
    checkup: [
      { icon: BriefcaseBusiness, kicker: 'PERAN YANG DITUJU', title: 'Customer Success', note: 'Kriteria perusahaan · 5 kompetensi' },
      { icon: CheckCircle2, kicker: 'ASESMEN KOMPETENSI', title: 'Kemampuan dasar', note: 'Analisis · Ketelitian · Adaptasi' },
      { icon: MessageSquareText, kicker: 'SIMULASI KERJA', title: 'Menangani kebutuhan klien', note: 'Komunikasi dan pemecahan masalah' },
      { icon: Target, kicker: 'RINGKASAN CHECKUP', title: 'Kesiapan peran', note: 'Lihat kekuatan dan area pengembangan' },
    ],
  },
  en: {
    edu: [
      { icon: Compass, kicker: 'LEARNING GOAL', title: 'Digital design', note: 'Your interests and direction' },
      { icon: BookOpen, kicker: 'IN PROGRESS', title: 'Web development basics', note: 'Saved lessons, continue anytime' },
      { icon: Lightbulb, kicker: 'PRACTICE PROJECT', title: 'My first landing page', note: '3 sections · 1 project complete' },
      { icon: BadgeCheck, kicker: 'COURSE COMPLETED', title: 'Your learning milestone', note: 'Ready to add to your portfolio' },
    ],
    checkup: [
      { icon: BriefcaseBusiness, kicker: 'TARGET ROLE', title: 'Customer Success', note: 'Company criteria · 5 competencies' },
      { icon: CheckCircle2, kicker: 'SKILLS ASSESSMENT', title: 'Core capabilities', note: 'Analysis · Accuracy · Adaptability' },
      { icon: MessageSquareText, kicker: 'WORK SIMULATION', title: 'Responding to a client', note: 'Communication and problem-solving' },
      { icon: Target, kicker: 'CHECKUP SUMMARY', title: 'Role readiness', note: 'See your strengths and growth areas' },
    ],
  },
}

function CardVisual({ service, index, lang }) {
  const item = visualContent[lang][service][index]
  const VisualIcon = item.icon
  return (
    <div className={`service-card-visual ${index === 3 ? 'final' : ''}`} aria-hidden="true">
      <div className="service-visual-panel">
        <span className="service-visual-icon"><VisualIcon size={22} /></span>
        <div className="service-visual-copy"><span>{item.kicker}</span><strong>{item.title}</strong><small>{item.note}</small></div>
        {index === 3 && service === 'checkup' && <div className="service-readiness"><strong>82</strong><span>%</span></div>}
        {index === 3 && service === 'edu' && <span className="service-certificate-seal"><BadgeCheck size={23} /></span>}
        {index !== 3 && <span className="service-visual-check"><CheckCircle2 size={18} /></span>}
        <div className="service-visual-lines"><i /><i /><i /></div>
      </div>
    </div>
  )
}

export default function HowItWorks() {
  const { lang } = useExternalLanguage()
  const en = lang === 'en'
  const [service, setService] = useState('edu')
  const [active, setActive] = useState(0)
  const sectionRef = useRef(null)
  const panelRef = useRef(null)
  const cardRefs = useRef([])
  const progressRef = useRef(0)
  const cards = experiences[lang][service]
  const getCardIndex = (progress) => Math.min(cards.length - 1, Math.floor(progress * (cards.length - 1) + 0.5))
  const changeService = (next) => {
    if (next === service) return
    setService(next)
    setActive(getCardIndex(progressRef.current))
  }
  useLayoutEffect(() => {
    if (!sectionRef.current || !panelRef.current) return undefined
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      const context = gsap.context(() => {
        const stackCards = cardRefs.current.filter(Boolean)
        const updateProgress = (progress) => {
          progressRef.current = progress
          setActive(getCardIndex(progress))
        }
        stackCards.forEach((card, index) => {
          const depth = index
          gsap.set(card, {
            y: depth * 18,
            rotation: depth === 0 ? 0 : (depth % 2 ? 1.5 : -1.5),
            scale: 1 - depth * 0.035,
            opacity: 1,
            transformOrigin: '50% 50%',
            zIndex: stackCards.length - index,
          })
        })
        const timeline = gsap.timeline({
          defaults: { ease: 'power1.inOut' },
          scrollTrigger: {
            trigger: sectionRef.current,
            pin: panelRef.current,
            start: () => `top top+=${window.innerWidth < 768 ? 64 : 72}`,
            end: () => `+=${window.innerHeight * (cards.length - 1)}`,
            scrub: 1,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => updateProgress(self.progress),
            onRefresh: (self) => updateProgress(self.progress),
          },
        })

        for (let outgoing = 0; outgoing < stackCards.length - 1; outgoing += 1) {
          const start = outgoing
          timeline.to(stackCards[outgoing], {
            y: () => -(stackCards[outgoing].offsetHeight + 100),
            rotation: -6,
            scale: 0.96,
            duration: 0.86,
          }, start)
          timeline.to(stackCards[outgoing], { opacity: 0, duration: 0.26 }, start + 0.68)

          for (let next = outgoing + 1; next < stackCards.length; next += 1) {
            const depth = next - outgoing - 1
            timeline.to(stackCards[next], {
              y: depth * 18,
              rotation: depth === 0 ? 0 : (depth % 2 ? 1.5 : -1.5),
              scale: 1 - depth * 0.035,
              opacity: 1,
              duration: 1,
            }, start)
          }
        }
        updateProgress(timeline.scrollTrigger?.progress ?? 0)
      })
      return () => context.revert()
    })
    return () => media.revert()
  }, [])

  useLayoutEffect(() => {
    const refreshFrame = window.requestAnimationFrame(() => ScrollTrigger.refresh())
    return () => window.cancelAnimationFrame(refreshFrame)
  }, [lang, service])


  return (
    <section id="cara" ref={sectionRef} className="service-scroll-section relative bg-[#f5f4ef]">
      <div aria-hidden className="pointer-events-none absolute right-0 top-0 h-full w-full overflow-hidden"><div className="absolute -right-32 top-[20%] h-[520px] w-[520px] rounded-full border border-forest/[.06]" /></div>
      <div ref={panelRef} className="service-scroll-inner container-x relative flex flex-col justify-center py-6 md:py-8">
        <div className="grid items-center gap-8 lg:grid-cols-[.82fr_1.18fr] lg:gap-12">
          <div className="service-left-content">
            <h2 className="mb-4 max-w-md text-4xl font-extrabold leading-[1.05] tracking-tight text-forest md:mb-5 md:text-5xl">{en ? 'How we work' : 'Bagaimana kami bekerja'}</h2>
            <p className="mb-6 max-w-md text-sm leading-6 text-[#52625b] md:mb-8 md:text-base md:leading-7">{service === 'checkup' ? (en ? 'A career-readiness assessment to help you understand how prepared you are for a role in a company.' : 'Asesmen kesiapan karier untuk membantumu memahami kesiapan memegang peran di perusahaan.') : (en ? 'Choose a learning goal, build practical skills, and keep moving toward the work you want.' : 'Pilih tujuan belajar, bangun keterampilan praktis, dan melangkah menuju pekerjaan yang kamu inginkan.')}</p>
            <div className="flex max-w-md flex-wrap gap-3 md:gap-4">
              <button type="button" aria-pressed={service === 'edu'} onClick={() => changeService('edu')} className={`service-choice ${service === 'edu' ? 'active' : ''}`}><BookOpen size={17} /><span className="min-w-0 text-left"><strong>Edu</strong><small>{en ? 'Learn and build skills' : 'Belajar & kembangkan diri'}</small></span></button>
              <button type="button" aria-pressed={service === 'checkup'} onClick={() => changeService('checkup')} className={`service-choice ${service === 'checkup' ? 'active' : ''}`}><BriefcaseBusiness size={17} /><span className="min-w-0 text-left"><strong>Checkup</strong><small>{en ? 'Career readiness' : 'Kesiapan karier'}</small></span></button>
            </div>
          </div>

          <div className="service-stage">
            <div className="service-card-stack">
              {cards.map(({ icon: CardIcon, eyebrow, title, text, tags }, index) => (
                <article key={index} ref={(node) => { cardRefs.current[index] = node }} className={`service-card ${service === 'checkup' ? 'checkup' : ''}`} aria-hidden={active !== index}>
                  <div className="flex items-start justify-between gap-4"><span className="service-card-icon"><CardIcon size={27} /></span><span className="service-card-count">0{index + 1} / 0{cards.length}</span></div>
                  <CardVisual service={service} index={index} lang={lang} />
                  <div className="service-card-body"><p className="service-card-eyebrow">{eyebrow}</p><h3>{title}</h3><p className="service-card-text">{text}</p><div className="service-card-tags">{tags.map((tag) => <span key={tag} className="service-tag">{tag}</span>)}</div></div>
                </article>
              ))}
            </div>
            <div className="service-controls"><div className="flex items-center gap-2" aria-label={en ? 'Scroll progress' : 'Progres scroll'}>{cards.map((card, index) => <span key={card.eyebrow} aria-current={active === index ? 'step' : undefined} className={`service-dot ${active === index ? 'active' : ''}`} />)}</div><span className="text-xs font-bold text-ink">0{active + 1} <span className="px-1 text-ink/30">/</span> 0{cards.length}</span></div>
          </div>
        </div>
      </div>
    </section>
  )
}
