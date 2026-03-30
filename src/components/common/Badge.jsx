import { cn } from '../../utils/cn'

function Badge({ children, tone = 'brand', className }) {
  const tones = {
    brand: 'bg-brand-100 text-brand-800',
    olive: 'bg-olive-100 text-olive-700',
    cocoa: 'bg-cocoa-100 text-cocoa-700',
    soft: 'bg-white/80 text-cocoa-700',
    danger: 'bg-rose-100 text-rose-700',
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em]',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  )
}

export default Badge
