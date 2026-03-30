import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import EmptyState from '../components/common/EmptyState'
import Button from '../components/common/Button'
import OrderItemsPanel from '../components/order/OrderItemsPanel'
import OrderMetaPanel from '../components/order/OrderMetaPanel'
import OrderProgress from '../components/order/OrderProgress'
import { useOrders } from '../hooks/useOrders'

function OrderDetailsPage() {
  const { orderId } = useParams()
  const { getOrderById } = useOrders()
  const order = getOrderById(orderId)

  if (!order) {
    return (
      <div className="pb-8">
        <EmptyState
          actionLabel="Back to orders"
          actionTo="/orders"
          description="That order reference could not be found in local history."
          title="Invalid order"
        />
      </div>
    )
  }

  return (
    <div className="space-y-8 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.16em] text-cocoa-500">Order details</p>
          <h1 className="mt-2 font-display text-4xl text-ink-900">{order.id}</h1>
        </div>
        <div className="flex gap-3">
          <Button to="/orders" variant="secondary">
            <ArrowLeft className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
            Back to orders
          </Button>
          <Link
            className="inline-flex items-center rounded-full px-4 py-3 text-sm font-medium text-brand-700 hover:bg-brand-50"
            to="/menu"
          >
            <ShoppingBag className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
            Continue shopping
          </Link>
        </div>
      </div>

      <OrderProgress status={order.orderStatus} />

      <div className="grid gap-8 xl:grid-cols-[1fr,0.95fr]">
        <OrderItemsPanel items={order.items} />
        <OrderMetaPanel order={order} />
      </div>
    </div>
  )
}

export default OrderDetailsPage
