import Magnetic from './Magnetic.jsx'

const styles = {
  primary: 'bg-forest text-white',
  lime: 'bg-lime text-ink animate-ring motion-reduce:animate-none',
  outline: 'border-2 border-white text-white',
  dark: 'bg-ink text-white',
}

/** Tombol dengan efek magnetik dan kilau yang menyapu saat disentuh. */
export default function Button({ href = '#', variant = 'primary', className = '', children }) {
  return (
    <Magnetic>
      <a
        href={href}
        className={`group relative inline-flex min-h-[48px] items-center justify-center gap-2 overflow-hidden rounded-full px-7 text-[15px] font-bold transition-transform duration-200 hover:scale-105 active:scale-95 ${styles[variant]} ${className}`}
      >
        <span className="relative z-10 flex items-center gap-2">{children}</span>
        <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -translate-x-[120%] bg-white/30 group-hover:animate-[shine_.8s_ease]" />
      </a>
    </Magnetic>
  )
}
