import { motion } from 'framer-motion'
import { ease } from './Reveal.jsx'

const item = {
  up: { hidden: { opacity: 0, y: 48 }, show: { opacity: 1, y: 0 } },
  zoom: { hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } },
  left: { hidden: { opacity: 0, x: -60 }, show: { opacity: 1, x: 0 } },
  right: { hidden: { opacity: 0, x: 60 }, show: { opacity: 1, x: 0 } },
}

/** Wadah: anak-anaknya (StaggerItem) muncul bergantian. */
export function Stagger({ className, gap = 0.1, children }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-80px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: gap } } }}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({ className, variant = 'up', children }) {
  const v = item[variant]
  return (
    <motion.div
      className={className}
      variants={{ hidden: v.hidden, show: { ...v.show, transition: { duration: 0.7, ease } } }}
    >
      {children}
    </motion.div>
  )
}
