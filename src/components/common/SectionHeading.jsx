import { cn } from '../../utils/cn'

function SectionHeading({ eyebrow, title, description, align = 'left', className }) {
  return (
    <div
      className={cn(
        'max-w-3xl space-y-4',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      {eyebrow ? (
        <p className="font-display text-[0.78rem] font-semibold uppercase tracking-[0.28em] text-brand-600">
          {eyebrow}
        </p>
      ) : null}
      <h2 className="font-display text-[2.45rem] font-semibold leading-[1.02] text-ink-900 sm:text-[3.2rem]">
        {title}
      </h2>
      {description ? (
        <p className="text-[1.05rem] leading-8 tracking-[0.02em] text-ink-700 sm:text-[1.14rem]">
          {description}
        </p>
      ) : null}
    </div>
  )
}

export default SectionHeading
