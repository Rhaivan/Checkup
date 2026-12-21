import { courses } from '../data/content.js'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import { Stagger, StaggerItem } from '../components/ui/Stagger.jsx'
import Tilt from '../components/ui/Tilt.jsx'

export default function Courses() {
  return (
    <section id="kursus" className="container-x pb-6 pt-20">
      <SectionHeader eyebrow="Kursus populer" title="Pilih kursus dan mulai belajar online" linkLabel="Lihat semua kursus" />
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
        {courses.map((c) => (
          <StaggerItem key={c.title}>
            <Tilt className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[22px] border border-line bg-white">
                <div className="relative overflow-hidden">
                  <div className={`flex h-[150px] items-center justify-center text-[44px] font-extrabold text-forest transition-transform duration-700 group-hover:scale-110 ${c.tone}`}>
                    {c.title[0]}
                  </div>
                  {c.badge && <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-xs font-bold text-lime">{c.badge}</span>}
                </div>
                <div className="flex flex-1 flex-col gap-2.5 p-5">
                  <div className="text-[13px] font-semibold text-[#52625b]">{c.category} · {c.lessons} pelajaran</div>
                  <h3 className="text-[19px] font-bold leading-snug">{c.title}</h3>
                  <div className="text-sm text-[#52625b]">Oleh [Nama instruktur] · Rating [0,0]</div>
                  <div className="mt-auto border-t border-[#eee9dc] pt-3 font-extrabold text-forest">Rp [HARGA]</div>
                </div>
              </article>
            </Tilt>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
