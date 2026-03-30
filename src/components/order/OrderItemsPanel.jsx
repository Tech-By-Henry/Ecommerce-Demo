import { formatNaira } from '../../utils/format'

function OrderItemsPanel({ items }) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-sm">
      <p className="text-sm uppercase tracking-[0.16em] text-cocoa-500">Purchased items</p>
      <div className="mt-5 space-y-4">
        {items.map((item) => (
          <div className="flex gap-4" key={item.cartItemId}>
            <img
              alt={item.name}
              className="h-18 w-18 h-18 rounded-[1rem] object-cover"
              src={item.image}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold text-ink-900">{item.name}</p>
                  <p className="mt-1 text-sm text-ink-700">
                    {item.quantity} x {item.variant?.label ?? 'Standard'}
                  </p>
                  <p className="mt-1 text-xs leading-5 text-cocoa-500">
                    {item.extras.length
                      ? `Extras: ${item.extras.map((extra) => extra.name).join(', ')}`
                      : 'Extras: None'}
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
    </div>
  )
}

export default OrderItemsPanel
