import { Minus, Plus } from 'lucide-react'

function QuantitySelector({ quantity, onDecrease, onIncrease }) {
  return (
    <div className="inline-flex items-center rounded-full border border-white/70 bg-white/72 p-1.5 backdrop-blur-xl shadow-[0_12px_32px_-24px_rgba(42,29,21,0.2)]">
      <button
        aria-label="Decrease quantity"
        className="flex h-10 w-10 items-center justify-center rounded-full text-lg text-cocoa-700 transition hover:bg-brand-50"
        onClick={onDecrease}
        type="button"
      >
        <Minus className="h-4 w-4" strokeWidth={2.3} />
      </button>
      <span className="min-w-11 text-center text-[0.95rem] font-semibold tracking-[0.03em] text-ink-900">
        {quantity}
      </span>
      <button
        aria-label="Increase quantity"
        className="flex h-10 w-10 items-center justify-center rounded-full text-lg text-cocoa-700 transition hover:bg-brand-50"
        onClick={onIncrease}
        type="button"
      >
        <Plus className="h-4 w-4" strokeWidth={2.3} />
      </button>
    </div>
  )
}

export default QuantitySelector
