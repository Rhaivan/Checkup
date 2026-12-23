import { packages } from '../data/content.js'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import { Stagger, StaggerItem } from '../components/ui/Stagger.jsx'
import Tilt from '../components/ui/Tilt.jsx'
import Button from '../components/ui/Button.jsx'
import { useExternalLanguage } from '../i18n.jsx'

const packageDetails = [
  {
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80',
    description: 'Pelajari pemrograman web dari dasar hingga membangun proyek yang siap masuk portofolio.',
  },
  {
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
    description: 'Asah kreativitas lewat desain grafis, UI/UX, dan animasi untuk kebutuhan digital.',
  },
  {
    image: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80',
    description: 'Bangun fondasi belajar dengan materi pilihan untuk mengembangkan keterampilan baru.',
  },
]

export default function Packages() {
  const { t, lang } = useExternalLanguage()
  return (
    <section className="container-x pb-6 pt-20">
      <SectionHeader title={t('availableMajors')} linkLabel={t('allMajors')} href="/jurusan" />
      <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" gap={0.12}>
        {packages.map((p, index) => (
          <StaggerItem key={p.title}>
            <Tilt className="h-full" max={6}>
              <article className="flex h-full flex-col gap-3.5 rounded-3xl border border-line bg-white p-7">
                <img
                  src={packageDetails[index]?.image}
                  alt={`Foto jurusan ${p.title}`}
                  className="h-44 w-full rounded-2xl object-cover"
                  loading="lazy"
                />
                <h3 className="text-[22px] font-bold leading-tight">{p.title}</h3>
                <p className="text-sm leading-relaxed text-[#52625b]">{packageDetails[index]?.description}</p>
                <Button href="/jurusan" className="mt-1.5 w-full">{t('seeMajor')}</Button>
              </article>
            </Tilt>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
