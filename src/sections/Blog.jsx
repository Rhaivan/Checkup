import { ArrowUpRight } from 'lucide-react'
import { posts } from '../data/content.js'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import { Stagger, StaggerItem } from '../components/ui/Stagger.jsx'
import { useExternalLanguage } from '../i18n.jsx'

export default function Blog() {
  const { t } = useExternalLanguage()
  return (
    <section id="blog" className="container-x pb-6 pt-20">
      <SectionHeader title={t('latestTips')} linkLabel={t('allNews')} href="/blog" />
      <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" gap={0.12}>
        {posts.slice(0, 3).map((p, i) => (
          <StaggerItem key={i}>
            <a href="/blog" className="group block h-full overflow-hidden rounded-3xl border border-line bg-white transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-forest/10">
              <div className="overflow-hidden"><div className={`h-[180px] transition-transform duration-700 group-hover:scale-110 ${p.tone}`} /></div>
              <div className="flex flex-col gap-2.5 p-[22px]">
                <span className="text-[13px] font-bold text-forest">{p.tag}</span>
                <h3 className="flex items-start justify-between gap-3 text-[19px] font-bold leading-snug">{p.title}<ArrowUpRight className="mt-1 h-5 w-5 flex-none -translate-x-2 translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden /></h3>
                <div className="text-sm text-[#52625b]">{p.meta}</div>
              </div>
            </a>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
