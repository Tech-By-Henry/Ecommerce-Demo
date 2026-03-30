import { cn } from './cn'

export function getButtonClasses({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
  disabled = false,
}) {
  const variants = {
    primary:
      'bg-brand-500 text-white shadow-[0_18px_42px_-28px_rgba(241,107,22,0.58)] hover:bg-brand-600',
    secondary:
      'border border-brand-200 bg-white/72 text-ink-900 backdrop-blur-xl hover:border-brand-300 hover:bg-brand-50/80',
    ghost: 'bg-transparent text-cocoa-700 hover:bg-brand-50',
    dark: 'bg-cocoa-900 text-white hover:bg-cocoa-800',
  }

  const sizes = {
    sm: 'min-h-11 px-4.5 text-[0.92rem] tracking-[0.03em]',
    md: 'min-h-12 px-5.5 text-[0.96rem] tracking-[0.035em] sm:text-[1rem]',
    lg: 'min-h-14 px-7 text-[1rem] tracking-[0.04em] sm:text-[1.04rem]',
  }

  return cn(
    'inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-55',
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
    disabled && 'pointer-events-none',
    className,
  )
}
