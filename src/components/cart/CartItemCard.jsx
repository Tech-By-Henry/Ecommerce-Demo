import { Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { formatNaira } from '../../utils/format'
import QuantitySelector from '../common/QuantitySelector'

function CartItemCard({ item, onIncrease, onDecrease, onRemove }) {
  return (
    <article className="grid gap-4 rounded-[1.9rem] border border-white/70 bg-white/82 p-4 backdrop-blur-2xl shadow-[0_16px_40px_-34px_rgba(42,29,21,0.18)] md:grid-cols-[92px,1fr] md:gap-5 md:p-5">
      <div className="flex items-start gap-4 md:contents">
        <div className="shrink-0 overflow-hidden rounded-[1.15rem] border border-white/70 bg-cocoa-50/60">
          <img
            alt={item.name}
            className="h-22 w-22 object-cover sm:h-24 sm:w-24 md:h-[92px] md:w-[92px]"
            src={item.image}
          />
        </div>

        <div className="min-w-0 flex flex-1 flex-col justify-between gap-4">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="min-w-0">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-brand-600">
                {item.variant ? item.variant.label : 'Standard order'}
              </p>
              <Link
                className="mt-1 block font-display text-[1.35rem] font-semibold leading-[1.08] text-ink-900 hover:text-brand-600"
                to={`/product/${item.slug}`}
              >
                {item.name}
              </Link>
              <div className="mt-2 space-y-1.5 text-[0.9rem] leading-6 tracking-[0.02em] text-ink-700">
                {item.variant ? <p>Variant: {item.variant.label}</p> : null}
                {item.extras.length ? (
                  <p>Extras: {item.extras.map((extra) => extra.name).join(', ')}</p>
                ) : (
                  <p>Extras: None</p>
                )}
              </div>
            </div>

            <div className="shrink-0 rounded-[1.1rem] border border-brand-100/70 bg-brand-50/70 px-3.5 py-3 text-left sm:min-w-[124px] sm:text-right">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-cocoa-500">
                Unit price
              </p>
              <p className="mt-1 text-[1.02rem] font-semibold tracking-[0.02em] text-ink-900">
                {formatNaira(item.unitPrice)}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-t border-brand-100/70 pt-4 sm:flex-row sm:items-center sm:justify-between">
            <QuantitySelector
              onDecrease={() => onDecrease(item.cartItemId)}
              onIncrease={() => onIncrease(item.cartItemId)}
              quantity={item.quantity}
            />

            <div className="flex items-center gap-3 sm:gap-4">
              <button
                className="inline-flex items-center gap-2 text-[0.9rem] font-medium tracking-[0.02em] text-rose-600 transition hover:text-rose-700"
                onClick={() => onRemove(item.cartItemId)}
                type="button"
              >
                <Trash2 className="h-4 w-4" strokeWidth={2.1} />
                Remove
              </button>
              <div className="rounded-full bg-cocoa-900 px-4 py-2 text-[0.86rem] font-semibold uppercase tracking-[0.12em] text-white">
                {formatNaira(item.lineTotal)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default CartItemCard
