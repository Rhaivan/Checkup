export default function BrandLogo({ className = '', showName = true }) {
  return <span className={`inline-flex items-center gap-2.5 text-white ${className}`}>
    <span className="flex h-9 w-9 flex-none items-center justify-center rounded-xl bg-lime text-lg font-black text-forest">K</span>
    {showName && <span className="whitespace-nowrap text-[15px] font-extrabold tracking-wide">INOCHECKUP</span>}
  </span>
}
