import { ArrowRight, CheckCircle2, ReceiptText, ShoppingBag } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import EmptyState from '../components/common/EmptyState'
import Button from '../components/common/Button'
import OrderItemsPanel from '../components/order/OrderItemsPanel'
import OrderMetaPanel from '../components/order/OrderMetaPanel'
import OrderProgress from '../components/order/OrderProgress'
import { useOrders } from '../hooks/useOrders'

function OrderSuccessPage() {
  const { orderId } = useParams()
  const { getOrderById } = useOrders()
  const order = getOrderById(orderId)

  if (!order) {
    return (
      <div className="pb-8">
        <EmptyState
          actionLabel="View orders"
          actionTo="/orders"
          description="That success link no longer matches a saved order. You can still browse your order history."
          title="Order not found"
        />
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-8">
      <section className="overflow-hidden rounded-[2.5rem] border border-white/70 bg-[linear-gradient(135deg,rgba(239,248,234,0.95),rgba(255,255,255,0.94))] px-6 py-10 shadow-sm sm:px-10">
        <p className="flex items-center gap-2 text-sm uppercase tracking-[0.22em] text-olive-700">
          <CheckCircle2 className="h-4 w-4" strokeWidth={2.1} />
          Order placed
        </p>
        <h1 className="mt-4 font-display text-4xl leading-tight text-ink-900 sm:text-5xl">
          Your order is confirmed.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-8 text-ink-700">
          We’ve received your order and started preparing it for the next step.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" to="/orders" variant="primary">
            <ReceiptText className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
            View all orders
          </Button>
          <Button size="lg" to="/menu" variant="secondary">
            <ShoppingBag className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
            Continue shopping
          </Button>
        </div>
      </section>

      <OrderProgress status={order.orderStatus} />

      <div className="grid gap-8 xl:grid-cols-[1fr,0.95fr]">
        <OrderItemsPanel items={order.items} />
        <OrderMetaPanel order={order} title="Order success summary" />
      </div>

      <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-sm">
        <p className="text-sm uppercase tracking-[0.16em] text-cocoa-500">What’s next</p>
        <p className="mt-3 text-base leading-8 text-ink-700">
          You can check your order details at any time and follow each update as it moves forward.
        </p>
        <Link
          className="mt-4 inline-flex items-center text-sm font-semibold text-brand-700 hover:text-brand-800"
          to={`/orders/${order.id}`}
        >
          Open full order details
          <ArrowRight className="ml-2 h-4.5 w-4.5" strokeWidth={2.1} />
        </Link>
      </div>
    </div>
  )
}

export default OrderSuccessPage
