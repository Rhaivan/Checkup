import { motion } from 'framer-motion'
import { categories } from '../data/content.js'
import SectionHeader from '../components/ui/SectionHeader.jsx'
import { Stagger, StaggerItem } from '../components/ui/Stagger.jsx'
import { useExternalLanguage } from '../i18n.jsx'

export default function Categories() {
  const { t } = useExternalLanguage()
  return (
    <section className="container-x pb-6 pt-24">
      <SectionHeader eyebrow={t('categories')} title={t('topCategories')} linkLabel={t('allCategories')} href="/kategori" />
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" gap={0.07}>
        {categories.map(({ name, icon: Icon, tone }) => (
          <StaggerItem key={name} variant="zoom">
            <motion.a
              href="/jurusan"
              whileHover={{ y: -6, boxShadow: '0 16px 32px rgba(26,69,59,.14)' }}
              whileTap={{ scale: 0.97 }}
              className="group flex items-center gap-4 rounded-[20px] border border-line bg-white p-5"
            >
              <span className={`flex h-[52px] w-[52px] flex-none items-center justify-center rounded-2xl text-forest transition-transform duration-300 group-hover:-rotate-12 group-hover:scale-110 ${tone}`}>
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <span>
                <span className="block text-[17px] font-bold">{name}</span>
                <span className="mt-0.5 block text-sm text-[#52625b]">[000] {t('students')}</span>
              </span>
            </motion.a>
          </StaggerItem>
        ))}
      </Stagger>
    </section>
  )
}
