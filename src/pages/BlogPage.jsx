import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, ClipboardCheck, Clock3, Image as ImageIcon, Search, Tag, TrendingUp } from 'lucide-react'
import ScrollProgress from '../components/ui/ScrollProgress.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import { Stagger, StaggerItem } from '../components/ui/Stagger.jsx'
import TopBar from '../components/layout/TopBar.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import { posts } from '../data/content.js'
import { useExternalLanguage } from '../i18n.jsx'

const pageSize = 4
const fallbackExcerpt = 'Temukan ide dan langkah praktis untuk mendukung perjalanan belajar, mengembangkan keterampilan, serta meraih tujuanmu.'

function PostImage({ post, className = '' }) {
  const [failed, setFailed] = useState(false)
  return <div className={`relative flex items-center justify-center overflow-hidden bg-[#e8eee8] text-forest ${className}`}>
    {post.image && !failed ? <img src={post.image} alt={post.title ? `Gambar artikel: ${post.title}` : ''} loading="lazy" onError={() => setFailed(true)} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /> : <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-[#e8eee8] to-mint/60"><ImageIcon aria-hidden="true" className="h-10 w-10 opacity-45" /></div>}
  </div>
}

function PostMeta({ post, light = false }) {
  return <p className={`mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs ${light ? 'text-white/70' : 'text-[#63716a]'}`}>
    <span>{post.author || post.meta?.split(' · ')[0] || 'Tim INOCHECKUP'}</span><span aria-hidden="true">·</span><span>{post.date || post.meta?.split(' · ')[1] || ''}</span>
  </p>
}

export default function BlogPage() {
  const { t } = useExternalLanguage()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('Semua')
  const [activeTag, setActiveTag] = useState('Semua tag')
  const [page, setPage] = useState(1)
  const [activeSlide, setActiveSlide] = useState(0)
  const [isSliderHovered, setIsSliderHovered] = useState(false)
  const [touchStart, setTouchStart] = useState(null)

  const sortedPosts = useMemo(() => [...posts].sort((a, b) => new Date(b.isoDate || b.date || 0) - new Date(a.isoDate || a.date || 0)), [])
  const categories = useMemo(() => [...new Set(sortedPosts.map((post) => post.tag))], [sortedPosts])
  const tags = categories
  const sliderPosts = sortedPosts.slice(0, 3)
  const featured = sliderPosts[activeSlide]
  const filteredPosts = useMemo(() => sortedPosts.filter((post) => {
    const matchesCategory = category === 'Semua' || post.tag === category
    const matchesTag = activeTag === 'Semua tag' || post.tag === activeTag
    const haystack = `${post.title} ${post.tag} ${post.author || post.meta || ''} ${post.excerpt || ''}`.toLocaleLowerCase('id')
    return matchesCategory && matchesTag && haystack.includes(query.trim().toLocaleLowerCase('id'))
  }), [sortedPosts, category, activeTag, query])
  const pageCount = Math.max(1, Math.ceil(filteredPosts.length / pageSize))
  const currentPage = Math.min(page, pageCount)
  const visiblePosts = filteredPosts.slice((currentPage - 1) * pageSize, currentPage * pageSize)

  useEffect(() => {
    if (page !== currentPage) setPage(currentPage)
  }, [page, currentPage])

  function changeCategory(value) { setCategory(value); setPage(1) }
  function changeQuery(value) { setQuery(value); setPage(1) }
  function changeTag(value) { setActiveTag((current) => current === value ? 'Semua tag' : value); setPage(1) }
  function clearTag() { setActiveTag('Semua tag'); setPage(1) }
  function goToSlide(next) { setActiveSlide((current) => (next + sliderPosts.length) % sliderPosts.length) }

  useEffect(() => {
    if (isSliderHovered || sliderPosts.length < 2) return undefined
    const timer = window.setInterval(() => setActiveSlide((current) => (current + 1) % sliderPosts.length), 5000)
    return () => window.clearInterval(timer)
  }, [isSliderHovered, sliderPosts.length])

  return <div className="overflow-x-clip [&>footer]:mt-12">
    <ScrollProgress />
    <TopBar />
    <Navbar />
    <main className="pb-0">
      <section className="relative isolate overflow-hidden bg-forest py-10 text-white md:py-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full border-[32px] border-lime/5 md:right-[8%] md:top-1/2 md:-translate-y-1/2" />
        <div className="container-x relative"><Reveal className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.08em] text-lime">{t('learningRoom')}</p>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight md:text-[40px]">{t('blogTitle')}</h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 md:text-base">{t('blogSub')}</p>
        </Reveal></div>
      </section>

      <div className="container-x pt-8 md:pt-10">
        {featured && <section aria-label="Artikel unggulan">
          <div className="grid gap-5">
            <Reveal className="w-full">
              <div
                className="group relative h-[380px] touch-pan-y overflow-hidden rounded-3xl bg-forest md:h-[420px]"
                onMouseEnter={() => setIsSliderHovered(true)}
                onMouseLeave={() => setIsSliderHovered(false)}
                onTouchStart={(event) => setTouchStart(event.touches[0]?.clientX ?? null)}
                onTouchEnd={(event) => {
                  if (touchStart === null) return
                  const delta = event.changedTouches[0].clientX - touchStart
                  if (Math.abs(delta) > 45) goToSlide(activeSlide + (delta < 0 ? 1 : -1))
                  setTouchStart(null)
                }}
              >
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div key={featured.title} initial={{ opacity: 0, scale: 1.02 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.55, ease: [0.2, 0.7, 0.2, 1] }} className="absolute inset-0">
                    <PostImage post={featured} className="h-full w-full" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 z-10 p-6 text-white md:p-10">
                      <span className="text-sm font-bold text-lime">{featured.tag}</span>
                      <h2 className="mt-2 max-w-3xl text-2xl font-extrabold leading-tight md:text-4xl">{featured.title}</h2>
                      <p className="mt-2 text-sm text-white/75">{featured.date}</p>
                      <a href="#artikel-terbaru" className="mt-4 inline-flex items-center gap-2 rounded-full bg-lime px-5 py-2.5 text-sm font-bold text-forest transition hover:bg-white">Baca artikel <ArrowRight className="h-4 w-4" /></a>
                    </div>
                  </motion.div>
                </AnimatePresence>
                <button type="button" onClick={() => goToSlide(activeSlide - 1)} aria-label="Artikel unggulan sebelumnya" className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-forest shadow transition hover:bg-lime md:left-5"><ChevronLeft className="h-5 w-5" /></button>
                <button type="button" onClick={() => goToSlide(activeSlide + 1)} aria-label="Artikel unggulan berikutnya" className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-forest shadow transition hover:bg-lime md:right-5"><ChevronRight className="h-5 w-5" /></button>
                <div className="absolute bottom-4 right-6 z-20 flex items-center gap-2 md:right-10">
                  {sliderPosts.map((post, index) => <button key={post.title} type="button" onClick={() => setActiveSlide(index)} aria-label={`Tampilkan artikel ${index + 1}`} aria-current={activeSlide === index ? 'true' : undefined} className={`h-2.5 rounded-full transition-all ${activeSlide === index ? 'w-7 bg-lime' : 'w-2.5 bg-white/65 hover:bg-white'}`} />)}
                </div>
              </div>
            </Reveal>

          </div>
        </section>}

        <Reveal variant="up" className="mt-5 grid min-h-[120px] grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-4 rounded-[20px] border border-line bg-white p-5 sm:p-6 md:grid-cols-[auto_minmax(0,1fr)_auto]">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-forest"><ClipboardCheck className="h-6 w-6" aria-hidden="true" /></span>
          <div>
            <h2 className="text-xl font-extrabold leading-tight text-ink">Sudah siap magang atau kerja?</h2>
            <p className="mt-1 text-sm leading-relaxed text-[#52625b]">Uji kesiapanmu dan lihat apa yang perlu disiapkan.</p>
          </div>
          <a href="/checkup" className="col-span-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-extrabold text-forest transition hover:bg-mint md:col-span-1 md:w-auto">Mulai check up <ArrowRight className="h-4 w-4" /></a>
        </Reveal>

        <section id="artikel-terbaru" className="scroll-mt-24 pt-8 md:pt-10" aria-label="Artikel terbaru">
          <Reveal className="mb-6 flex flex-col gap-5 border-b border-line pb-6 md:flex-row md:items-end md:justify-between">
            <div><p className="text-sm font-bold uppercase tracking-[.08em] text-forest">Jelajahi wawasan</p><h2 className="mt-1 text-2xl font-extrabold md:text-3xl">Artikel terbaru</h2></div>
            <label className="relative block w-full md:max-w-sm"><span className="sr-only">Cari artikel</span><Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#718078]" /><input value={query} onChange={(event) => changeQuery(event.target.value)} type="search" placeholder="Cari artikel..." className="w-full rounded-2xl border border-line bg-white py-3 pl-12 pr-4 text-sm outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/10" /></label>
          </Reveal>
          {activeTag !== 'Semua tag' && <div className="mb-5 flex flex-wrap items-center gap-3 text-sm text-[#52625b]">
            <span>Menampilkan tag: <strong className="text-forest">{activeTag}</strong></span>
            <button type="button" onClick={clearTag} className="font-bold text-forest underline decoration-forest/40 underline-offset-4 hover:text-ink">Lihat semua tag</button>
          </div>}
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-10">
            <div>
              {visiblePosts.length ? <Stagger key={currentPage} className="grid gap-4" gap={0.08}>
                {visiblePosts.map((post) => <StaggerItem key={post.title}>
                  <article className="group grid overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-forest/10 sm:grid-cols-[220px_minmax(0,1fr)]">
                    <PostImage post={post} className="h-52 w-full sm:h-full sm:min-h-[225px]" />
                    <div className="p-5 md:p-6"><span className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-forest">{post.tag}</span><h3 className="mt-3 text-xl font-extrabold leading-snug">{post.title}</h3><PostMeta post={post} /><p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#52625b]">{post.excerpt || fallbackExcerpt}</p><a href="#artikel-terbaru" className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-forest">Baca selengkapnya <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></a></div>
                  </article>
                </StaggerItem>)}
              </Stagger> : <div className="rounded-3xl border border-dashed border-line bg-white p-10 text-center text-sm text-[#52625b]">Tidak ada artikel yang cocok. Coba kata kunci atau kategori lain.<button type="button" onClick={clearTag} className="mx-auto mt-4 block rounded-full bg-forest px-4 py-2 font-bold text-white transition hover:bg-ink">Lihat semua tag</button></div>}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm text-[#63716a]">Menampilkan {filteredPosts.length ? (currentPage - 1) * pageSize + 1 : 0}–{Math.min(currentPage * pageSize, filteredPosts.length)} dari {filteredPosts.length} artikel</p>
                <nav aria-label="Pagination" className="flex items-center gap-2"><button type="button" disabled={currentPage === 1} onClick={() => setPage((current) => Math.max(1, current - 1))} className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-forest transition hover:bg-mint disabled:cursor-not-allowed disabled:opacity-40" aria-label="Halaman sebelumnya"><ChevronLeft className="h-5 w-5" /></button>{Array.from({ length: pageCount }, (_, index) => index + 1).map((number) => <button key={number} type="button" onClick={() => setPage(number)} aria-current={currentPage === number ? 'page' : undefined} className={`h-10 min-w-10 rounded-full px-3 text-sm font-bold transition ${currentPage === number ? 'bg-forest text-white' : 'border border-line text-forest hover:bg-mint'}`}>{number}</button>)}<button type="button" disabled={currentPage === pageCount} onClick={() => setPage((current) => Math.min(pageCount, current + 1))} className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-forest transition hover:bg-mint disabled:cursor-not-allowed disabled:opacity-40" aria-label="Halaman berikutnya"><ChevronRight className="h-5 w-5" /></button></nav>
              </div>
            </div>
            <aside className="space-y-5" aria-label="Sidebar blog">
              <section className="rounded-3xl bg-forest p-6 text-white"><h2 className="mb-5 flex items-center gap-2 text-sm font-bold tracking-wide text-lime"><TrendingUp className="h-4 w-4" /> Artikel terkini</h2><ol className="space-y-5">{sortedPosts.slice(0, 3).map((post, index) => <li key={post.title}><a href="#artikel-terbaru" className="group flex gap-3 border-b border-white/15 pb-5 last:border-0 last:pb-0"><span className="text-2xl font-extrabold text-lime/70">0{index + 1}</span><span><span className="mb-1 block text-xs font-semibold text-white/60">{post.tag}</span><span className="block font-bold leading-snug transition-colors group-hover:text-lime">{post.title}</span><span className="mt-2 flex items-center gap-1.5 text-xs text-white/60"><Clock3 className="h-3.5 w-3.5" />{post.date || 'Artikel terbaru'}</span></span></a></li>)}</ol></section>
              <section className="rounded-3xl border border-line bg-white p-6"><h2 className="mb-4 text-lg font-extrabold">Kategori populer</h2><div className="flex flex-wrap gap-2">{categories.map((item) => <button type="button" key={item} onClick={() => changeCategory(item)} className="rounded-full bg-[#f5f6f1] px-3.5 py-2 text-sm font-semibold text-[#52625b] transition-colors hover:bg-mint hover:text-forest">{item}</button>)}</div></section>
              <section className="rounded-3xl border border-line bg-[#f5f6f1] p-6"><div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-forest"><Tag className="h-5 w-5" /></div><h2 className="font-extrabold">Tag pilihan</h2><div className="mt-4 flex flex-wrap gap-2">{['Semua tag', ...tags].map((item) => <button type="button" key={item} onClick={() => item === 'Semua tag' ? clearTag() : changeTag(item)} aria-pressed={activeTag === item} className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors ${activeTag === item ? 'bg-forest text-white' : 'bg-white text-[#52625b] hover:bg-mint hover:text-forest'}`}>{item === 'Semua tag' ? item : `#${item.toLowerCase().replaceAll(' ', '')}`}</button>)}</div></section>
              <section className="rounded-3xl bg-mint p-6"><p className="text-xs font-bold uppercase tracking-wider text-forest/70">Tumbuh bersama</p><h2 className="mt-2 text-xl font-extrabold">Siap tingkatkan kemampuanmu?</h2><p className="mt-2 text-sm leading-relaxed text-[#52625b]">Temukan kelas yang mendukung langkah belajarmu berikutnya.</p><a href="/jelajahi" className="mt-5 inline-flex items-center gap-2 rounded-full bg-forest px-4 py-2.5 text-sm font-bold text-white transition hover:bg-ink">Jelajahi kelas <ArrowRight className="h-4 w-4" /></a></section>
            </aside>
          </div>
        </section>
      </div>
    </main>
    <Footer />
  </div>
}
