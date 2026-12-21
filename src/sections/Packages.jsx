import { packages } from '../data/content.js'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import { Stagger, StaggerItem } from '../components/ui/Stagger.jsx'
import Tilt from '../components/ui/Tilt.jsx'
import Button from '../components/ui/Button.jsx'

export default function Packages() {
  return (
    <section className="container-x pb-6 pt-20">
      <SectionHeader title="Jelajahi paket kursus dan belajar lebih hemat" linkLabel="Lihat semua paket" />
      <Stagger className="grid gap-5 md:grid-cols-2 lg:grid-cols-3" gap={0.12}>
        {packages.map((p) => (
          <StaggerItem key={p.title}>
            <Tilt className="h-full" max={6}>
              <article className="flex h-full flex-col gap-3.5 rounded-3xl border border-line bg-white p-7">
                <span className="self-start rounded-full bg-mint px-3.5 py-1.5 text-[13px] font-bold text-forest">Paket hemat</span>
                <h3 className="text-[22px] font-bold leading-tight">{p.title}</h3>
                <div className="text-sm text-[#52625b]">[0] kursus · [00] pelajaran</div>
                <div className="mt-2 text-xl font-extrabold text-forest">Rp [HARGA PAKET]</div>
                <Button href="#" className="mt-1.5 w-full">Lihat paket</Button>
              </article>
            </Tilt>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
