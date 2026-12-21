import { Facebook, Instagram, Linkedin } from 'lucide-react'
import { instructors } from '../data/content.js'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import { Stagger, StaggerItem } from '../components/ui/Stagger.jsx'
import Tilt from '../components/ui/Tilt.jsx'

const socials = [Facebook, Instagram, Linkedin]

export default function Instructors() {
  return (
    <section id="instruktur" className="container-x pb-6 pt-20">
      <SectionHeader title="Bertemu instruktur kelas dunia" linkLabel="Lihat semua instruktur" />
      <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4" gap={0.1}>
        {instructors.map((p, i) => (
          <StaggerItem key={i}>
            <Tilt className="h-full">
              <article className="group h-full overflow-hidden rounded-3xl border border-line bg-white">
                <div className="relative overflow-hidden">
                  <div className={`flex h-[220px] items-center justify-center font-bold text-forest transition-transform duration-700 group-hover:scale-110 ${p.tone}`}>Foto instruktur</div>
                  <div className="absolute inset-x-0 bottom-0 flex translate-y-full justify-center gap-2 bg-gradient-to-t from-ink/70 to-transparent p-3 transition-transform duration-300 group-hover:translate-y-0">
                    {socials.map((Icon, k) => (
                      <a key={k} href="#" aria-label="Media sosial" className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-forest transition-transform hover:scale-110">
                        <Icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="mb-1 text-lg font-bold">{p.name}</h3>
                  <div className="text-sm text-[#52625b]">{p.role}</div>
                </div>
              </article>
            </Tilt>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
