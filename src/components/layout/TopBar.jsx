import { motion } from 'framer-motion'

export default function TopBar() {
  return (
    <motion.div initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="bg-ink text-[13px] text-[#e8efe9]">
      <div className="container-x flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5">
        <span>Penawaran terbatas: diskon hingga 30% untuk kursus pilihan.</span>
        <span className="flex gap-5">
          <span>halo@kelasku.id</span>
          <span>Bahasa: Indonesia</span>
        </span>
      </div>
    </motion.div>
  )
}
