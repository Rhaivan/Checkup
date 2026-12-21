/** Baris yang bergulir tanpa henti; berhenti saat disentuh. */
export default function Marquee({ children }) {
  return (
    <div className="overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex w-max animate-marquee gap-4 pr-4 hover:[animation-play-state:paused] motion-reduce:animate-none">
        {children}
        {children}
      </div>
    </div>
  )
}
