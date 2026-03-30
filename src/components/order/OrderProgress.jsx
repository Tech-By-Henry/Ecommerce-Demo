import { orderStatusSteps } from '../../utils/orders'
import { cn } from '../../utils/cn'

const labels = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  preparing: 'Preparing',
  out_for_delivery: 'Out for delivery',
  delivered: 'Delivered',
}

function OrderProgress({ status }) {
  if (status === 'cancelled') {
    return (
      <div className="rounded-[1.5rem] border border-rose-200 bg-rose-50/80 px-4 py-4 text-sm text-rose-700">
        This order has been cancelled and is no longer moving through the fulfillment pipeline.
      </div>
    )
  }

  const activeIndex = Math.max(orderStatusSteps.indexOf(status), 0)

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        {orderStatusSteps.map((step, index) => (
          <div className="flex flex-1 items-center gap-2" key={step}>
            <div
              className={cn(
                'flex h-9 w-9 items-center justify-center rounded-full border text-xs font-semibold',
                index <= activeIndex
                  ? 'border-brand-400 bg-brand-500 text-white'
                  : 'border-brand-100 bg-white text-cocoa-400',
              )}
            >
              {index + 1}
            </div>
            {index < orderStatusSteps.length - 1 ? (
              <div
                className={cn(
                  'h-1 flex-1 rounded-full',
                  index < activeIndex ? 'bg-brand-400' : 'bg-brand-100',
                )}
              />
            ) : null}
          </div>
        ))}
      </div>
      <div className="grid gap-2 text-[11px] uppercase tracking-[0.16em] text-cocoa-500 sm:grid-cols-5">
        {orderStatusSteps.map((step) => (
          <span key={step}>{labels[step]}</span>
        ))}
      </div>
    </div>
  )
}

export default OrderProgress
