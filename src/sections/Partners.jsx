import { partners } from '../data/content.js'
import Reveal from '../components/ui/Reveal.jsx'
import Marquee from '../components/ui/Marquee.jsx'

export default function Partners() {
  return (
    <section className="container-x pb-6 pt-20 text-center">
      <Reveal as="h2" className="mb-7 text-[28px] font-extrabold">Dipercaya oleh merek-merek terkemuka</Reveal>
      <Reveal variant="blur">
        <Marquee>
          {partners.map((b) => (
            <div key={b} className="flex h-16 w-[180px] flex-none items-center justify-center rounded-[14px] border border-dashed border-[#c9c4b3] text-sm font-bold text-[#52625b] transition-all hover:-translate-y-1 hover:border-forest hover:bg-mint">
              {b}
            </div>
          ))}
        </Marquee>
      </Reveal>
    </section>
  )
}
