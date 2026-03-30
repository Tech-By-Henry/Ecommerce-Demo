import { ArrowRight, UtensilsCrossed } from 'lucide-react'
import Button from './Button'

function EmptyState({ title, description, actionLabel, actionTo }) {
  return (
    <div className="rounded-[2.3rem] border border-dashed border-brand-200/80 bg-white/60 px-6 py-16 text-center backdrop-blur-2xl shadow-[0_16px_44px_-34px_rgba(42,29,21,0.16)] sm:px-10">
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand-700">
        <UtensilsCrossed className="h-7 w-7" strokeWidth={2.1} />
      </div>
      <h3 className="font-display text-[2rem] font-semibold text-ink-900">{title}</h3>
      <p className="mx-auto mt-4 max-w-xl text-[1.02rem] leading-8 tracking-[0.02em] text-ink-700">
        {description}
      </p>
      {actionLabel && actionTo ? (
        <div className="mt-8">
          <Button size="lg" to={actionTo} variant="primary">
            <span className="inline-flex items-center">
              {actionLabel}
              <ArrowRight className="ml-2 h-4.5 w-4.5" strokeWidth={2.1} />
            </span>
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export default EmptyState
