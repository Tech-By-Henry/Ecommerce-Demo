import { ArrowRight, Clock3, ReceiptText } from 'lucide-react'
import { Link } from 'react-router-dom'
import EmptyState from '../components/common/EmptyState'
import PageHero from '../components/common/PageHero'
import OrderProgress from '../components/order/OrderProgress'
import OrderStatusBadge from '../components/order/OrderStatusBadge'
import { useOrders } from '../hooks/useOrders'
import { formatDateTime, formatNaira } from '../utils/format'
import { summarizeOrderItems } from '../utils/orders'

function OrdersPage() {
  const { orders } = useOrders()

  return (
    <div className="space-y-8 pb-8">
      <PageHero
        description="Track your recent orders, check their status, and review the items in each purchase."
        eyebrow="Orders"
        title="Customer order history and tracking"
      />

      {!orders.length ? (
        <EmptyState
          actionLabel="Start with the menu"
          actionTo="/menu"
          description="No orders have been placed yet. Once you complete a purchase, your order history will appear here."
          title="No saved orders yet"
        />
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <article
              className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-sm"
              key={order.id}
            >
              <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                      <ReceiptText className="h-5 w-5" strokeWidth={2.1} />
                    </span>
                    <p className="font-display text-3xl text-ink-900">{order.id}</p>
                    <OrderStatusBadge status={order.paymentStatus} type="payment" />
                    <OrderStatusBadge status={order.orderStatus} />
                  </div>
                  <p className="inline-flex items-center gap-2 text-sm text-ink-700">
                    <Clock3 className="h-4 w-4 text-cocoa-500" strokeWidth={2.1} />
                    {formatDateTime(order.createdAt)}
                  </p>
                  <p className="max-w-3xl text-sm leading-7 text-ink-700">
                    {summarizeOrderItems(order.items)}
                  </p>
                </div>

                <div className="flex flex-col gap-3 lg:items-end">
                  <p className="text-2xl font-semibold text-ink-900">{formatNaira(order.total)}</p>
                  <Link
                    className="inline-flex items-center rounded-full bg-brand-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-brand-600"
                    to={`/orders/${order.id}`}
                  >
                    View details
                    <ArrowRight className="ml-2 h-4.5 w-4.5" strokeWidth={2.1} />
                  </Link>
                </div>
              </div>

              <div className="mt-6">
                <OrderProgress status={order.orderStatus} />
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default OrdersPage
