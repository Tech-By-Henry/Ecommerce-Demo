import { Bike, ReceiptText, Store } from 'lucide-react'
import { formatNaira } from '../../utils/format'

function CheckoutSummaryPanel({
  items,
  subtotal,
  deliveryFee,
  total,
  estimatedWindow,
  title = 'Order Summary',
  footer,
}) {
  return (
    <aside className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-sm">
      <p className="flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-cocoa-500">
        <ReceiptText className="h-4 w-4" strokeWidth={2.1} />
        {title}
      </p>

      <div className="mt-6 space-y-4">
        {items.map((item) => (
          <div className="flex items-start gap-3" key={item.cartItemId}>
            <img
              alt={item.name}
              className="h-16 w-16 rounded-[1rem] object-cover"
              src={item.image}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-ink-900">{item.name}</p>
                  <p className="mt-1 text-sm text-ink-700">
                    {item.quantity} x {item.variant?.label ?? 'Standard'}
                  </p>
                  <p className="mt-1 text-xs text-cocoa-500">
                    {item.extras.length
                      ? item.extras.map((extra) => extra.name).join(', ')
                      : 'No extras'}
                  </p>
                </div>
                <p className="text-sm font-semibold text-ink-900">
                  {formatNaira(item.lineTotal)}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 space-y-3 border-t border-brand-100 pt-5">
        <div className="flex items-center justify-between text-sm text-ink-700">
          <span>Subtotal</span>
          <span>{formatNaira(subtotal)}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-ink-700">
          <span>Delivery fee</span>
          <span>{deliveryFee ? formatNaira(deliveryFee) : 'Free'}</span>
        </div>
        <div className="flex items-start gap-3 rounded-[1.25rem] bg-brand-50 px-4 py-3 text-sm text-brand-700">
          {deliveryFee ? (
            <Bike className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.1} />
          ) : (
            <Store className="mt-0.5 h-4 w-4 shrink-0" strokeWidth={2.1} />
          )}
          {estimatedWindow}
        </div>
        <div className="flex items-center justify-between pt-2">
          <span className="text-sm uppercase tracking-[0.16em] text-cocoa-500">Total</span>
          <span className="text-2xl font-semibold text-ink-900">{formatNaira(total)}</span>
        </div>
      </div>

      {footer ? <div className="mt-5">{footer}</div> : null}
    </aside>
  )
}

export default CheckoutSummaryPanel
