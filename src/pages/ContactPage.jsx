import { useState } from 'react'
import { ArrowRight, Clock3, Mail, MapPin, MessageCircle, Send } from 'lucide-react'
import ScrollProgress from '../components/ui/ScrollProgress.jsx'
import Navbar from '../components/layout/Navbar.jsx'
import Footer from '../components/layout/Footer.jsx'
import { useExternalLanguage } from '../i18n.jsx'

export default function ContactPage() {
  const { lang } = useExternalLanguage()
  const en = lang === 'en'
  const [sent, setSent] = useState(false)
  const cards = [
    { icon: Mail, label: en ? 'Email us' : 'Email kami', value: 'halo@inocheckup.id', href: 'mailto:halo@inocheckup.id', detail: en ? 'For questions and collaboration' : 'Untuk pertanyaan dan kolaborasi' },
    { icon: MessageCircle, label: en ? 'WhatsApp' : 'WhatsApp', value: en ? 'Chat with our team' : 'Chat dengan tim kami', href: 'https://wa.me/', detail: en ? 'For a quicker response' : 'Untuk respons lebih cepat' },
    { icon: Clock3, label: en ? 'Response time' : 'Waktu respons', value: en ? 'Within 1–2 business days' : '1–2 hari kerja', href: null, detail: en ? 'Monday to Friday' : 'Senin sampai Jumat' },
  ]
  return (
    <div className="overflow-x-clip">
      <ScrollProgress /><Navbar />
      <main>
        <section className="bg-forest py-16 text-white md:py-20"><div className="container-x"><p className="text-xs font-bold uppercase tracking-[.16em] text-lime">{en ? 'CONTACT' : 'KONTAK'}</p><h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-5xl">{en ? 'We’re here to help you move forward.' : 'Kami siap membantu langkahmu berikutnya.'}</h1><p className="mt-4 max-w-2xl text-base leading-7 text-white/70">{en ? 'Have a question about learning or working with us? Send a note and our team will get back to you.' : 'Ada pertanyaan seputar belajar atau ingin bekerja sama? Kirim pesan dan tim kami akan segera menghubungimu.'}</p></div></section>
        <section className="container-x grid gap-9 py-12 md:grid-cols-[.85fr_1.15fr] md:gap-14 md:py-16">
          <div><p className="eyebrow">{en ? 'GET IN TOUCH' : 'HUBUNGI KAMI'}</p><h2 className="mt-2 text-2xl font-extrabold">{en ? 'Choose the way that works for you.' : 'Pilih cara yang paling nyaman untukmu.'}</h2><p className="mt-3 text-sm leading-6 text-[#52625b]">{en ? 'We’ll make sure your message reaches the right person.' : 'Kami akan memastikan pesanmu sampai ke tim yang tepat.'}</p>
            <div className="mt-7 space-y-3">{cards.map(({ icon: Icon, label, value, href, detail }) => <article key={label} className="flex gap-3.5 rounded-2xl border border-line bg-white p-4"><span className="flex h-10 w-10 flex-none items-center justify-center rounded-xl bg-mint text-forest"><Icon size={18} /></span><div><p className="text-[11px] font-semibold text-[#718078]">{label}</p>{href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noreferrer' : undefined} className="mt-0.5 block text-sm font-bold text-forest hover:underline">{value}</a> : <p className="mt-0.5 text-sm font-bold">{value}</p>}<p className="mt-1 text-xs text-[#718078]">{detail}</p></div></article>)}</div>
            <div className="mt-5 flex items-start gap-2 text-xs leading-5 text-[#718078]"><MapPin size={15} className="mt-0.5 flex-none text-forest" />{en ? 'Online support, wherever you are.' : 'Layanan online, di mana pun kamu berada.'}</div>
          </div>

          <div className="rounded-[28px] border border-line bg-white p-5 shadow-xl shadow-forest/[.06] sm:p-8"><div className="mb-6"><h2 className="text-xl font-extrabold">{en ? 'Send us a message' : 'Kirim pesan kepada kami'}</h2><p className="mt-1 text-sm text-[#718078]">{en ? 'Tell us a little about what you need.' : 'Ceritakan sedikit apa yang kamu butuhkan.'}</p></div>
            {sent ? <div role="status" className="rounded-2xl bg-mint p-5 text-sm font-semibold text-forest">{en ? 'Thanks! Your email app should open with your message.' : 'Terima kasih! Aplikasi email akan terbuka untuk mengirim pesanmu.'}</div> : <form onSubmit={(event) => { event.preventDefault(); const data = new FormData(event.currentTarget); const subject = encodeURIComponent(`${en ? 'Website inquiry' : 'Pesan dari website'} — ${data.get('topic')}`); const body = encodeURIComponent(`${en ? 'Name' : 'Nama'}: ${data.get('name')}\nEmail: ${data.get('email')}\n\n${data.get('message')}`); window.location.href = `mailto:halo@inocheckup.id?subject=${subject}&body=${body}`; setSent(true) }} className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2"><label className="contact-field"><span>{en ? 'Your name' : 'Nama kamu'}</span><input name="name" autoComplete="name" placeholder={en ? 'Name' : 'Nama'} required /></label><label className="contact-field"><span>{en ? 'Email address' : 'Alamat email'}</span><input name="email" type="email" autoComplete="email" placeholder="nama@email.com" required /></label></div>
              <label className="contact-field"><span>{en ? 'What is this about?' : 'Topik pesan'}</span><select name="topic" defaultValue="" required><option value="" disabled>{en ? 'Choose a topic' : 'Pilih topik'}</option><option>{en ? 'Learning support' : 'Bantuan belajar'}</option><option>{en ? 'Partnership' : 'Kerja sama'}</option><option>{en ? 'Other question' : 'Pertanyaan lainnya'}</option></select></label>
              <label className="contact-field"><span>{en ? 'Message' : 'Pesan'}</span><textarea name="message" rows="5" placeholder={en ? 'How can we help?' : 'Apa yang bisa kami bantu?'} required /></label>
              <p className="text-[11px] leading-5 text-[#718078]">{en ? 'Your details will only be used to respond to your inquiry.' : 'Informasi kamu hanya digunakan untuk menanggapi pesan ini.'}</p>
              <button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-forest px-5 text-sm font-bold text-white transition hover:bg-[#183d33] sm:w-auto">{en ? 'Send message' : 'Kirim pesan'} <Send size={16} /></button>
            </form>}
          </div>
        </section>
        <section className="container-x pb-16"><div className="flex flex-col items-start justify-between gap-5 rounded-3xl bg-[#f4f6f1] p-6 sm:flex-row sm:items-center sm:p-8"><div><p className="text-xs font-bold uppercase tracking-[.12em] text-forest">{en ? 'LOOKING FOR A LEARNING PATH?' : 'SEDANG MENCARI JALUR BELAJAR?'}</p><h2 className="mt-2 text-xl font-extrabold">{en ? 'Explore courses and find a direction.' : 'Jelajahi kursus dan temukan arahmu.'}</h2></div><a href="/jurusan" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-forest/15 bg-white px-5 text-sm font-bold text-forest">{en ? 'Explore learning paths' : 'Jelajahi jurusan'} <ArrowRight size={16} /></a></div></section>
        <section className="container-x pb-20">
          <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-end"><div><p className="eyebrow">{en ? 'FIND US' : 'TEMUKAN KAMI'}</p><h2 className="mt-2 text-2xl font-extrabold">{en ? 'INOCHECKUP location' : 'Lokasi INOCHECKUP'}</h2></div><p className="text-sm text-[#718078]">{en ? 'Bandung, West Java, Indonesia' : 'Bandung, Jawa Barat, Indonesia'}</p></div>
          <div className="overflow-hidden rounded-[28px] border border-line bg-[#eef1eb] shadow-lg shadow-forest/[.06]"><iframe title={en ? 'Map of Bandung, Indonesia' : 'Peta Bandung, Indonesia'} src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.70796600838!2d107.66041917399774!3d-6.925469593074238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e70059521e07%3A0x558918fa1b9178f2!2sPT.%20INOTAL%20SISTEMA%20INTERNASIONAL!5e0!3m2!1sid!2sid!4v1798098347157!5m2!1sid!2sid" className="h-[320px] w-full border-0 sm:h-[400px]" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><div className="flex flex-col justify-between gap-3 bg-white px-5 py-4 sm:flex-row sm:items-center"><p className="text-sm font-semibold text-[#52625b]">{en ? 'Online support across Indonesia' : 'Layanan online untuk seluruh Indonesia'}</p><a href="https://maps.google.com/?q=Bandung%2C+Indonesia" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-forest hover:underline"><MapPin size={16} />{en ? 'Open in Google Maps' : 'Buka di Google Maps'}</a></div></div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
