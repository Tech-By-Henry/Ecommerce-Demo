import {
  Clock3,
  MapPinHouse,
  Package,
  ReceiptText,
  UserRound,
} from 'lucide-react'
import { formatDateTime, formatNaira } from '../../utils/format'
import OrderStatusBadge from './OrderStatusBadge'

function OrderMetaPanel({ order, title = 'Order details' }) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-sm">
      <p className="flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-cocoa-500">
        <ReceiptText className="h-4 w-4" strokeWidth={2.1} />
        {title}
      </p>
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-cocoa-500">
            <Package className="h-3.5 w-3.5" strokeWidth={2.1} />
            Order ID
          </p>
          <p className="mt-2 font-semibold text-ink-900">{order.id}</p>
        </div>
        <div>
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-cocoa-500">
            <Clock3 className="h-3.5 w-3.5" strokeWidth={2.1} />
            Placed
          </p>
          <p className="mt-2 text-ink-900">{formatDateTime(order.createdAt)}</p>
        </div>
        <div>
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-cocoa-500">
            <UserRound className="h-3.5 w-3.5" strokeWidth={2.1} />
            Customer
          </p>
          <p className="mt-2 text-ink-900">{order.customerName}</p>
          <p className="text-sm text-ink-700">{order.phone}</p>
          {order.email ? <p className="text-sm text-ink-700">{order.email}</p> : null}
        </div>
        <div>
          <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-cocoa-500">
            <MapPinHouse className="h-3.5 w-3.5" strokeWidth={2.1} />
            Fulfillment
          </p>
          <p className="mt-2 text-ink-900">{order.fulfillmentLabel}</p>
          <p className="text-sm text-ink-700">
            {order.address ||
              `Pickup at ${order.storeName || 'Flame & Flour'}, ${
                order.storeAddress || 'Admiralty Way, Lekki Phase 1, Lagos'
              }`}
          </p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <OrderStatusBadge status={order.paymentStatus} type="payment" />
        <OrderStatusBadge status={order.orderStatus} />
      </div>

      <div className="mt-5 rounded-[1.25rem] bg-brand-50 px-4 py-3 text-sm text-brand-700">
        {order.estimatedWindow}
      </div>

      <div className="mt-5 grid gap-3 rounded-[1.5rem] bg-cocoa-50/60 p-4 text-sm text-ink-800">
        <div className="flex items-center justify-between">
          <span>Subtotal</span>
          <span>{formatNaira(order.subtotal)}</span>
        </div>
        <div className="flex items-center justify-between">
          <span>Delivery fee</span>
          <span>{order.deliveryFee ? formatNaira(order.deliveryFee) : 'Free'}</span>
        </div>
        <div className="flex items-center justify-between border-t border-brand-100 pt-3 font-semibold text-ink-900">
          <span>Total</span>
          <span>{formatNaira(order.total)}</span>
        </div>
      </div>
    </div>
  )
}

export default OrderMetaPanel
