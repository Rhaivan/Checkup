import { useEffect, useLayoutEffect, useState } from 'react'
import { animate, motion, useMotionTemplate, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import BrandLogo from './BrandLogo.jsx'

export default function LoginSplash({ ready, targetRef, onRevealStart, onComplete }) {
  const reduceMotion = useReducedMotion()
  const [phase, setPhase] = useState('center')
  const [introFinished, setIntroFinished] = useState(false)
  const [target, setTarget] = useState({ x: 20, y: 20, width: 36, height: 36 })
  const radius = useMotionValue(0)
  const softness = useMotionValue(0)
  const innerSoftness = useTransform(softness, [0, 120], [0, 70])
  const originX = useMotionValue(38)
  const originY = useMotionValue(38)
  const mask = useMotionTemplate`radial-gradient(circle at ${originX}px ${originY}px, transparent 0px, transparent ${radius}px, rgba(0,0,0,.04) calc(${radius}px + ${innerSoftness}px), #000 calc(${radius}px + ${softness}px))`

  useLayoutEffect(() => {
    let active = true
    document.fonts.ready.then(() => {
      if (!active) return
      const box = targetRef?.current?.getBoundingClientRect()
      if (!box) return
      setTarget({ x: box.left, y: box.top, width: box.width, height: box.height })
      originX.set(box.left + Math.min(box.width / 2, 18))
      originY.set(box.top + box.height / 2)
    })
    return () => { active = false }
  }, [targetRef, originX, originY])

  useEffect(() => {
    const timer = window.setTimeout(() => setIntroFinished(true), 1100)
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (reduceMotion) {
      if (ready) { onRevealStart?.(); onComplete?.() }
      return undefined
    }
    if (!introFinished || !ready || phase !== 'center') return undefined
    setPhase('flight')
    return undefined
  }, [introFinished, ready, phase, reduceMotion, onComplete, onRevealStart])

  const handleLogoAnimationComplete = () => {
    if (phase !== 'flight') return
    onRevealStart?.()
    setPhase('reveal')
  }

  useEffect(() => {
    if (phase !== 'reveal') return undefined
    const maxRadius = Math.ceil(Math.hypot(window.innerWidth, window.innerHeight) + 160)
    const controls = animate(radius, maxRadius, { duration: 1.4, ease: [0.65, 0, 0.35, 1] })
    const edgeControls = animate(softness, 120, { duration: 1.4, ease: [0.65, 0, 0.35, 1] })
    const timer = window.setTimeout(() => {
      setPhase('done')
      onComplete?.()
    }, 1400)
    return () => { controls.stop(); edgeControls.stop(); window.clearTimeout(timer) }
  }, [phase, radius, softness, onComplete])

  if (reduceMotion || phase === 'done') return null
  const flying = phase === 'flight' || phase === 'reveal'
  const scaleY = target.height / 36
  return <div className="login-splash" aria-label="Memuat dashboard admin" role="status">
    <motion.div className="login-splash-mask" style={phase === 'reveal' ? { WebkitMaskImage: mask, maskImage: mask } : { WebkitMaskImage: 'none', maskImage: 'none' }} />
    <motion.div
      className="login-splash-brand"
      initial={{ top: '50%', left: '50%', x: '-50%', y: '-50%', scale: 0.58, rotate: -10 }}
      animate={flying ? { top: target.y, left: target.x, x: 0, y: 0, scale: scaleY, rotate: 0 } : { top: '50%', left: '50%', x: '-50%', y: '-50%', scale: 1.35, rotate: 0 }}
      transition={flying ? { duration: 0.56, ease: [0.2, 0.8, 0.2, 1] } : { duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
      onAnimationComplete={handleLogoAnimationComplete}
    >
      <motion.div className="login-splash-lockup" animate={introFinished && !flying ? { scale: [1, 1.035, 1] } : { scale: 1 }} transition={introFinished && !flying ? { duration: 2.2, repeat: Infinity, ease: 'easeInOut' } : flying ? { duration: 0.12, ease: [0.16, 1, 0.3, 1] } : { duration: 1.1, times: [0, 0.62, 1], ease: [0.16, 1, 0.3, 1] }}>
        <BrandLogo />
      </motion.div>
      <motion.span className="login-splash-caption" animate={{ opacity: flying ? 0 : 0.62, y: flying ? 8 : 0 }} transition={{ duration: 0.25 }}>ADMIN WORKSPACE</motion.span>
    </motion.div>
  </div>
}
