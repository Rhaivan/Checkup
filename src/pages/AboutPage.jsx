import { ArrowRight, BookOpenCheck, Compass, HeartHandshake, Lightbulb, Target, UsersRound } from 'lucide-react'
import ScrollProgress from '../components/ui/ScrollProgress.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import { useExternalLanguage } from '../i18n.jsx'

export default function AboutPage() {
  const { lang } = useExternalLanguage()
  const en = lang === 'en'
  const values = en ? [
    { icon: Compass, title: 'Clarity', text: 'We make it easier to understand your options and choose a meaningful next step.' },
    { icon: Lightbulb, title: 'Practical growth', text: 'Learning should build skills you can use in real situations.' },
    { icon: HeartHandshake, title: 'Support', text: 'Everyone deserves encouragement and useful guidance along the way.' },
  ] : [
    { icon: Compass, title: 'Arah yang jelas', text: 'Kami membantu kamu memahami pilihan dan menentukan langkah berikutnya.' },
    { icon: Lightbulb, title: 'Belajar yang berguna', text: 'Proses belajar sebaiknya membangun keterampilan yang bisa diterapkan.' },
    { icon: HeartHandshake, title: 'Tumbuh bersama', text: 'Setiap orang berhak mendapat dukungan dan panduan yang bermanfaat.' },
  ]
  return (
    <div className="overflow-x-clip">
      <ScrollProgress /><Navbar />
      <main>
        <section className="relative isolate overflow-hidden bg-forest py-20 text-white md:py-28">
          <div aria-hidden className="absolute -right-28 -top-48 h-[520px] w-[520px] rounded-full border border-white/10" />
          <div aria-hidden className="absolute -right-8 -top-28 h-[370px] w-[370px] rounded-full border border-white/10" />
          <div className="container-x relative grid items-end gap-10 md:grid-cols-[1.1fr_.9fr]">
            <div><p className="text-xs font-bold uppercase tracking-[.16em] text-lime">{en ? 'ABOUT INOCHECKUP' : 'TENTANG INOCHECKUP'}</p><h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">{en ? 'Helping you take your next step with confidence.' : 'Membantumu mengambil langkah berikutnya dengan percaya diri.'}</h1></div>
            <p className="max-w-xl pb-1 text-base leading-7 text-white/70 md:text-lg">{en ? 'We bring learning and career preparation together so you can discover your strengths, build practical skills, and move toward work that fits you.' : 'Kami menghubungkan proses belajar dan persiapan karier agar kamu bisa mengenali potensi, membangun keterampilan, dan bersiap menuju pekerjaan yang sesuai.'}</p>
          </div>
        </section>

        <section className="container-x grid gap-12 py-16 md:grid-cols-[.8fr_1.2fr] md:py-24">
          <div><p className="eyebrow">{en ? 'OUR PURPOSE' : 'TUJUAN KAMI'}</p><h2 className="h2 mt-3">{en ? 'Make the path from learning to work feel clearer.' : 'Membuat perjalanan dari belajar ke dunia kerja terasa lebih jelas.'}</h2></div>
          <div className="space-y-5 text-base leading-7 text-[#52625b]"><p>{en ? 'Choosing what to learn and where to go next can feel overwhelming. INOCHECKUP is here to make those choices easier to explore.' : 'Menentukan apa yang perlu dipelajari dan ke mana harus melangkah bisa terasa membingungkan. INOCHECKUP hadir agar pilihan tersebut lebih mudah dijelajahi.'}</p><p>{en ? 'We provide learning resources and career guidance in one place, helping students and job seekers prepare one practical step at a time.' : 'Kami menyediakan materi belajar dan panduan karier dalam satu tempat, agar pelajar dan pencari kerja bisa bersiap melalui langkah-langkah yang nyata.'}</p><a href="/jurusan" className="inline-flex items-center gap-2 pt-2 font-bold text-forest hover:gap-3">{en ? 'Explore learning paths' : 'Jelajahi jalur belajar'} <ArrowRight size={17} /></a></div>
        </section>

        <section className="container-x pb-16 md:pb-24">
          <div className="about-story-grid overflow-hidden rounded-[32px] bg-[#eaf0e5]">
            <div className="relative flex min-h-[340px] flex-col justify-between overflow-hidden bg-[#d8e5ce] p-7 sm:p-10 md:min-h-[440px]">
              <div aria-hidden className="about-orbit about-orbit-one" /><div aria-hidden className="about-orbit about-orbit-two" />
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl bg-forest text-lime"><BookOpenCheck size={27} /></span>
              <div className="relative z-10 max-w-sm"><p className="text-xs font-bold uppercase tracking-[.14em] text-forest/60">{en ? 'LEARN WITH PURPOSE' : 'BELAJAR DENGAN TUJUAN'}</p><p className="mt-3 text-3xl font-extrabold leading-tight text-forest">{en ? 'Every new skill can open a new door.' : 'Setiap keterampilan baru bisa membuka kesempatan.'}</p></div>
              <span className="absolute bottom-8 right-8 flex h-20 w-20 items-center justify-center rounded-full bg-lime text-forest shadow-lg"><Target size={32} /></span>
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 md:p-12"><p className="eyebrow">{en ? 'WHY WE STARTED' : 'KENAPA KAMI MEMULAI'}</p><h2 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{en ? 'Potential is everywhere. Opportunity should be easier to reach.' : 'Potensi ada di mana-mana. Kesempatan seharusnya lebih mudah dijangkau.'}</h2><p className="mt-5 text-sm leading-7 text-[#52625b]">{en ? 'People often know they want to grow, but are unsure which skills to learn first or how to prepare for work. We bring useful learning and career direction together, so the next step feels possible.' : 'Banyak orang ingin berkembang, tetapi belum yakin keterampilan apa yang perlu dipelajari atau bagaimana mempersiapkan diri untuk bekerja. Kami menyatukan pembelajaran yang berguna dan arahan karier agar langkah berikutnya terasa lebih mungkin.'}</p><div className="mt-7 flex flex-wrap gap-3"><span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-forest"><UsersRound size={15} />{en ? 'Built around learners' : 'Berpusat pada pelajar'}</span><span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-forest"><Target size={15} />{en ? 'Focused on real progress' : 'Fokus pada kemajuan nyata'}</span></div></div>
          </div>
        </section>

        <section className="bg-forest py-14 text-white md:py-16">
          <div className="container-x grid gap-8 md:grid-cols-[.8fr_1.2fr] md:items-center"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-lime">{en ? 'OUR COMMITMENT' : 'KOMITMEN KAMI'}</p><h2 className="mt-3 text-3xl font-extrabold">{en ? 'Make progress feel possible.' : 'Buat kemajuan terasa mungkin.'}</h2></div><div className="grid gap-5 sm:grid-cols-3">{(en ? [['01','Start with you'],['02','Learn by doing'],['03','Keep moving']] : [['01','Mulai dari dirimu'],['02','Belajar sambil praktik'],['03','Terus melangkah']]).map(([num, label]) => <div key={num} className="border-l border-white/20 pl-4"><p className="text-xs font-bold text-lime">{num}</p><p className="mt-2 text-sm font-bold">{label}</p></div>)}</div></div>
        </section>

        <section className="bg-[#f4f6f1] py-16 md:py-20">
          <div className="container-x"><div className="max-w-2xl"><p className="eyebrow">{en ? 'WHAT GUIDES US' : 'PEGANGAN KAMI'}</p><h2 className="h2 mt-3">{en ? 'Useful guidance. Progress you can feel.' : 'Panduan yang berguna. Kemajuan yang terasa.'}</h2></div>
            <div className="mt-9 grid gap-4 md:grid-cols-3">{values.map(({ icon: Icon, title, text }, i) => <article key={title} className="rounded-3xl border border-line bg-white p-6 md:p-7"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-mint text-forest"><Icon size={23} /></span><p className="mt-7 text-xs font-bold tracking-[.12em] text-forest">0{i + 1}</p><h3 className="mt-2 text-xl font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-[#52625b]">{text}</p></article>)}</div>
          </div>
        </section>

        <section className="container-x py-16 md:py-20"><div className="flex flex-col items-start justify-between gap-6 rounded-[28px] bg-forest p-7 text-white md:flex-row md:items-center md:p-10"><div><p className="text-xs font-bold uppercase tracking-[.14em] text-lime">{en ? 'LET’S MOVE FORWARD' : 'MARI MELANGKAH'}</p><h2 className="mt-2 text-2xl font-extrabold md:text-3xl">{en ? 'Your next step starts here.' : 'Langkah berikutnya dimulai di sini.'}</h2></div><a href="/kontak" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-lime px-6 text-sm font-extrabold text-forest">{en ? 'Talk to our team' : 'Hubungi tim kami'} <ArrowRight size={17} /></a></div></section>
      </main>
      <Footer />
    </div>
  )
}
