import { courses } from '../data/content.js'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import { Stagger, StaggerItem } from '../components/ui/Stagger.jsx'
import Tilt from '../components/ui/Tilt.jsx'

const courseImages = [
  'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=85',
  'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=900&q=85',
]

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
                  <div className="relative h-[170px] overflow-hidden">
                    <img src={courseImages[courses.indexOf(c) % courseImages.length]} alt="" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/45 to-transparent" />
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
