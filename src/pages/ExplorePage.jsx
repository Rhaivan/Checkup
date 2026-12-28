import { useState } from 'react'
import { ArrowRight, BookOpen, GraduationCap } from 'lucide-react'
import ScrollProgress from '../components/ui/ScrollProgress.jsx'
import TopBar from '../components/layout/TopBar.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import { categories, packages } from '../data/content.js'
import { useExternalLanguage } from '../i18n.jsx'

const courseImages = [
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85',
]

export default function ExplorePage({ initialTab = 'kategori' }) {
  const { t, lang } = useExternalLanguage()
  const [activeTab, setActiveTab] = useState(initialTab)
  const showCategoriesFirst = activeTab === 'kategori'
  const showCategories = activeTab === 'kategori'
  const showMajors = activeTab === 'jurusan'
  const selectTab = (event, tab) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    setActiveTab(tab)
    window.history.replaceState(window.history.state, '', tab === 'kategori' ? '/kategori' : '/jurusan')
  }

  return (
    <div className="overflow-x-clip">
      <ScrollProgress />
      <TopBar />
      <Navbar />
      <main className="pb-20">
        <section className="relative isolate overflow-hidden bg-forest py-14 text-white md:py-20">
          <div aria-hidden="true" className="absolute -right-16 -top-24 h-80 w-80 rounded-full border-[42px] border-lime/10 md:right-[12%]" />
          <div className="container-x relative">
            <p className="text-sm font-bold uppercase tracking-[.12em] text-lime">{t('explore')}</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight md:text-5xl">
              {showCategoriesFirst ? t('findField') : t('chooseMajor')}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/75 md:text-lg">
              {t('exploreText')}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="/kategori" onClick={(event) => selectTab(event, 'kategori')} aria-current={showCategories ? 'page' : undefined} className={`rounded-full px-5 py-3 text-sm font-bold ${showCategories ? 'bg-lime text-forest' : 'border border-white/25 text-white transition-colors hover:bg-white/10'}`}>{t('categoriesTab')}</a>
              <a href="/jurusan" onClick={(event) => selectTab(event, 'jurusan')} aria-current={showMajors ? 'page' : undefined} className={`rounded-full px-5 py-3 text-sm font-bold ${showMajors ? 'bg-lime text-forest' : 'border border-white/25 text-white transition-colors hover:bg-white/10'}`}>{t('majorsTab')}</a>
            </div>
          </div>
        </section>

        <div className="grid grid-cols-1">
        <section id="kategori" aria-hidden={!showCategories} className={`container-x scroll-mt-24 row-start-1 col-start-1 pt-12 md:pt-16 ${showCategories ? '' : 'invisible pointer-events-none'}`}>
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{t('chooseInterest')}</p>
              <h2 className="h2 mt-2">{t('learningCategories')}</h2>
            </div>
            <span className="hidden items-center gap-2 text-sm font-semibold text-[#52625b] sm:flex"><BookOpen className="h-4 w-4" />{categories.length} kategori</span>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map(({ name, icon: Icon, tone }, index) => (
              <a key={name} href="/jurusan" className="group flex items-center gap-4 rounded-3xl border border-line bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-forest/20 hover:shadow-xl hover:shadow-forest/10">
                <span className={`flex h-14 w-14 flex-none items-center justify-center rounded-2xl text-forest transition-transform group-hover:rotate-[-6deg] group-hover:scale-105 ${tone}`}><Icon className="h-6 w-6" aria-hidden /></span>
                <span className="min-w-0 flex-1"><span className="block text-lg font-extrabold">{name}</span><span className="mt-1 block text-sm text-[#52625b]">Bidang belajar #{String(index + 1).padStart(2, '0')}</span></span>
                <ArrowRight className="h-5 w-5 flex-none text-forest/50 transition-transform group-hover:translate-x-1 group-hover:text-forest" />
              </a>
            ))}
          </div>
        </section>

        <section id="jurusan" aria-hidden={!showMajors} className={`container-x scroll-mt-24 row-start-1 col-start-1 pt-16 md:pt-20 ${showMajors ? '' : 'invisible pointer-events-none'}`}>
          <div className="mb-7 flex items-end justify-between gap-4">
            <div>
              <p className="eyebrow">{lang === 'en' ? 'Guided learning' : 'Belajar terarah'}</p>
              <h2 className="h2 mt-2">{t('majorAvailable')}</h2>
            </div>
            <span className="hidden items-center gap-2 text-sm font-semibold text-[#52625b] sm:flex"><GraduationCap className="h-4 w-4" />{packages.length} pilihan</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {packages.map((item, index) => (
            <article key={item.title} className="group overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/10">
                <div className="relative h-52 overflow-hidden"><img src={courseImages[index % courseImages.length]} alt={`Ilustrasi ${item.title}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /><span className="absolute bottom-3 left-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-forest backdrop-blur">Program belajar</span></div>
                <div className="p-6"><h3 className="text-xl font-extrabold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-[#52625b]">{lang === 'en' ? 'Build practical skills step by step through guided lessons and projects.' : 'Program untuk membangun keterampilan secara bertahap melalui materi dan praktik.'}</p><a href="#kontak" className="mt-5 inline-flex items-center gap-2 font-bold text-forest">{t('learnMore')} <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" /></a></div>
              </article>
            ))}
          </div>
        </section>
        </div>
      </main>
      <Footer />
    </div>
  )
}
