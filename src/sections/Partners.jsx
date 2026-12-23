import { partners } from '../data/content.js'
import Reveal from '../components/ui/Reveal.jsx'
import Marquee from '../components/ui/Marquee.jsx'

const networkPoints = [
  'left-[4%] top-[25%]', 'left-[12%] top-[68%]', 'left-[21%] top-[38%]',
  'left-[32%] top-[76%]', 'left-[43%] top-[24%]', 'left-[54%] top-[61%]',
  'left-[67%] top-[30%]', 'left-[78%] top-[72%]', 'left-[89%] top-[39%]',
  'left-[96%] top-[16%]', 'left-[7%] top-[83%]', 'left-[38%] top-[18%]',
  'left-[61%] top-[82%]', 'left-[84%] top-[17%]',
]

export default function Partners() {
  return (
    <section className="container-x relative isolate overflow-hidden pb-10 pt-20 text-center md:pb-14 md:pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-32 h-80 w-80 rounded-full bg-forest/5 blur-[100px]" />
        <div className="absolute -bottom-40 right-[12%] h-96 w-96 rounded-full bg-forest/5 blur-[110px]" />
        <svg className="absolute inset-0 h-full w-full opacity-[0.12]" preserveAspectRatio="none" viewBox="0 0 1200 420" fill="none">
          <path d="M0 280 110 190 230 230 340 90 470 170 570 65 710 145 830 55 960 175 1080 95 1200 155M40 40 170 120 280 55 390 190 520 285 650 210 760 335 890 245 1030 320 1160 260M110 190 170 120M230 230 280 55M340 90 390 190M470 170 520 285M570 65 650 210M710 145 760 335M830 55 890 245M960 175 1030 320M1080 95 1160 260" stroke="#3ce58a" strokeWidth="1" />
        </svg>
        {networkPoints.map((position, index) => (
          <span key={position} className={`absolute ${position} h-1.5 w-1.5 rounded-full bg-forest/35 shadow-[0_0_12px_3px_rgba(26,69,59,0.12)] ${index % 3 === 0 ? 'animate-pulse' : ''}`} />
        ))}
      </div>

      <div className="container-x relative">
        <Reveal className="mb-10 text-center md:mb-14">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.28em] text-forest/55">
            Kolaborasi pendidikan
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-ink md:text-[40px]">
            Dipercaya institusi terkemuka
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-ink/60 md:text-base">
            Bersama mitra yang mendukung pendidikan dan pengembangan talenta Indonesia.
          </p>
        </Reveal>

        <Reveal variant="blur">
          <div className="[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
            <Marquee>
              {partners.map((partner) => (
                <article
                  key={partner.name}
                  className="group flex h-36 w-[220px] flex-none flex-col items-center justify-center gap-3 px-5 md:w-[220px]"
                >
                  <div className="flex h-[96px] w-full items-center justify-center">
                    <img
                      src={partner.logo}
                      alt={`Logo ${partner.name}`}
                      loading="lazy"
                      className="max-h-[88px] max-w-[184px] bg-transparent object-contain opacity-90 transition-all duration-300 group-hover:scale-110 group-hover:opacity-100 group-hover:drop-shadow-[0_0_18px_rgba(255,255,255,0.8)]"
                    />
                  </div>
                  <span className="text-xs font-semibold tracking-[0.12em] text-ink/45 transition-colors group-hover:text-forest">
                    {partner.shortName}
                  </span>
                </article>
              ))}
            </Marquee>
          </div>
        </Reveal>
      </div>
    </section>
  )
}