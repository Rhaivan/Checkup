import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react'
import { footerColumns } from '../../data/content.js'
import { Stagger, StaggerItem } from '../ui/Stagger.jsx'
import { useExternalLanguage } from '../../i18n.jsx'

const socials = [
  { label: 'Facebook', icon: Facebook },
  { label: 'Instagram', icon: Instagram },
  { label: 'LinkedIn', icon: Linkedin },
  { label: 'YouTube', icon: Youtube },
]

export default function Footer() {
  const { t, lang } = useExternalLanguage()
  return (
    <footer id="kontak" className="mt-24 bg-ink text-[#d3e3da]">
      <div className="container-x pb-8 pt-16">
        <Stagger className="flex flex-wrap justify-between gap-10" gap={0.12}>
          <StaggerItem className="min-w-[260px] flex-[1_1_280px]">
            <div className="mb-3 text-2xl font-extrabold text-white">Inocheckup</div>
            <p className="mb-5 max-w-[320px] text-[15px] leading-relaxed">{t('footerDescription')}</p>
            <form className="mb-6 flex flex-wrap gap-2" onSubmit={(e) => e.preventDefault()}>
              <label htmlFor="newsletter" className="sr-only">{t('email')}</label>
              <input id="newsletter" type="email" placeholder={t('addressEmail')} className="min-h-[48px] min-w-0 flex-1 rounded-full border-0 px-5 text-ink outline-none ring-lime focus:ring-2" />
              <button type="submit" className="min-h-[48px] rounded-full bg-lime px-6 font-extrabold text-ink transition-transform hover:scale-105 active:scale-95">{t('signup')}</button>
            </form>
            <div className="flex gap-3">
              {socials.map(({ label, icon: Icon }) => (
                <a key={label} href="#" aria-label={label} className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2a4339] transition-all hover:-translate-y-1 hover:border-lime hover:text-lime">
                  <Icon className="h-5 w-5" />
                </a>
              ))}
            </div>
          </StaggerItem>

          {footerColumns.map((c, index) => (
            <StaggerItem key={c.title} className="min-w-[150px] flex-[1_1_160px]">
              <div className="mb-3.5 font-bold text-white">{[t('quickLinks'), t('popularCategories'), t('help')][index]}</div>
              <ul className="flex flex-col gap-1 text-[15px]">
                {c.links.map((l, linkIndex) => (
                  <li key={l}>
                    <a href={index === 0 ? ['/', '/kategori', '/#instruktur', '/blog'][linkIndex] : index === 2 ? ['/kontak', '#privasi', '#syarat', '/kontak'][linkIndex] : '#'} className="inline-flex min-h-[36px] items-center transition-all hover:translate-x-1.5 hover:text-lime">{index === 0 ? [t('home'), lang === 'en' ? 'Courses' : 'Kursus', t('instructors'), t('blog')][linkIndex] : index === 2 ? [t('contact'), t('privacyPolicy'), t('termsConditions'), t('contact')][linkIndex] : l}</a>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>

        <div className="mt-12 border-t border-[#2a4339] pt-6 text-sm">©2026 Inocheckup. {t('copyright')}</div>
      </div>
    </footer>
  )
}
