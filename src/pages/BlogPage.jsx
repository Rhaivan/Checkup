import { ArrowUpRight, Clock3, Search, TrendingUp } from 'lucide-react'
import ScrollProgress from '../components/ui/ScrollProgress.jsx'
import TopBar from '../components/layout/TopBar.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import { posts } from '../data/content.js'
import { useExternalLanguage } from '../i18n.jsx'

const topPosts = [
  { category: 'Belajar', title: 'Cara membangun kebiasaan belajar yang konsisten', time: '5 menit baca' },
  { category: 'Karier', title: 'Skill digital yang banyak dicari tahun ini', time: '7 menit baca' },
  { category: 'Panduan', title: 'Mulai belajar coding dari nol dengan langkah sederhana', time: '6 menit baca' },
]

const topics = ['Perkantoran', 'RPL', 'TKJ', 'DKV', 'Pemasaran/Marketing']

export default function BlogPage() {
  const { t, lang } = useExternalLanguage()
  return (
    <div className="overflow-x-clip">
      <ScrollProgress />
      <TopBar />
      <Navbar />
      <main className="pb-20">
        <section className="relative isolate overflow-hidden bg-forest py-12 text-white md:py-16">
          <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-32 h-[340px] w-[340px] rounded-full border-[44px] border-lime/10 md:right-[8%] md:top-1/2 md:-translate-y-1/2" />
          <div aria-hidden="true" className="pointer-events-none absolute right-[15%] top-1/2 hidden h-36 w-36 -translate-y-1/2 rounded-full bg-lime/10 md:block" />
          <div className="container-x relative">
            <div className="max-w-2xl">
              <p className="text-sm font-bold uppercase tracking-[.08em] text-lime">{t('learningRoom')}</p>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight md:text-4xl">{t('blogTitle')}</h2>
              <p className="mt-3 text-base leading-relaxed text-white/75 md:text-lg">{t('blogSub')}</p>
            </div>
          </div>
        </section>

        <div className="container-x pt-10 md:pt-12">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
          <section aria-label="Artikel blog">
            <div className="mb-6 flex items-center justify-between border-b border-line pb-4">
              <h2 className="text-xl font-extrabold">{t('latestArticles')}</h2>
              <span className="text-sm text-[#52625b]">{posts.length} {t('articles')}</span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              {posts.map((post, i) => (
                <a href="#" key={`${post.title}-${i}`} className="group block overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-forest/10">
                  <div className={`h-[190px] ${post.tone}`} />
                  <div className="p-5">
                    <span className="rounded-full bg-mint px-3 py-1 text-xs font-bold text-forest">{post.tag}</span>
                    <h3 className="mt-4 flex items-start justify-between gap-3 text-lg font-bold leading-snug">{post.title}<ArrowUpRight className="mt-1 h-5 w-5 flex-none text-forest" /></h3>
                    <p className="mt-3 text-sm text-[#52625b]">{post.meta}</p>
                  </div>
                </a>
              ))}
            </div>
          </section>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start" aria-label="Sidebar blog">
            <section className="rounded-3xl bg-forest p-6 text-white">
              <h2 className="mb-5 flex items-center gap-2 text-sm font-bold tracking-wide text-lime"><TrendingUp className="h-4 w-4" /> {t('topBlog')}</h2>
              <ol className="space-y-5">
                {topPosts.map((post, i) => (
                  <li key={post.title}>
                    <a href="#" className="group flex gap-3 border-b border-white/15 pb-5 last:border-0 last:pb-0">
                      <span className="text-2xl font-extrabold text-lime/70">0{i + 1}</span>
                      <span><span className="mb-1 block text-xs font-semibold text-white/60">{post.category}</span><span className="block font-bold leading-snug transition-colors group-hover:text-lime">{post.title}</span><span className="mt-2 flex items-center gap-1.5 text-xs text-white/60"><Clock3 className="h-3.5 w-3.5" />{post.time}</span></span>
                    </a>
                  </li>
                ))}
              </ol>
            </section>

            <section className="rounded-3xl border border-line bg-white p-6">
              <h2 className="mb-4 text-lg font-extrabold">{t('topCategoriesTitle')}</h2>
              <div className="flex flex-wrap gap-2">{topics.map((topic) => <a key={topic} href="#" className="rounded-full bg-[#f5f6f1] px-3.5 py-2 text-sm font-semibold text-[#52625b] transition-colors hover:bg-mint hover:text-forest">{topic}</a>)}</div>
            </section>

            <section className="rounded-3xl border border-line bg-[#f5f6f1] p-6">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-white text-forest"><Search className="h-5 w-5" /></div>
              <h2 className="font-extrabold">{t('keepInspired')}</h2>
              <p className="mt-1 text-sm leading-relaxed text-[#52625b]">{t('inspirationText')}</p>
            </section>
          </aside>
        </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
