import { motion, useScroll, useSpring } from 'framer-motion'

/** Bar tipis di atas layar yang memanjang sesuai scroll. */
export default function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25, restDelta: 0.001 })
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-lime" aria-hidden />
}
