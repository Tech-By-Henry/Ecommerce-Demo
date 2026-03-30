import { ArrowLeft } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import EmptyState from '../../components/common/EmptyState'
import OrderItemsPanel from '../../components/order/OrderItemsPanel'
import OrderMetaPanel from '../../components/order/OrderMetaPanel'
import OrderProgress from '../../components/order/OrderProgress'
import { useOrders } from '../../hooks/useOrders'
import { orderStatusOptions } from '../utils/admin'
import AdminPageHeader from '../components/AdminPageHeader'
import AdminShellCard from '../components/AdminShellCard'

function AdminOrderDetailsPage() {
  const { id } = useParams()
  const { getOrderById, updateOrderStatus } = useOrders()
  const order = getOrderById(id)

  if (!order) {
    return (
      <EmptyState
        actionLabel="Back to orders"
        actionTo="/admin/orders"
        description="That order reference no longer matches the saved admin history."
        title="Order not found"
      />
    )
  }

  return (
    <div className="space-y-8 pb-8">
      <Link
        className="inline-flex items-center gap-2 text-sm font-medium text-cocoa-600 hover:text-brand-700"
        to="/admin/orders"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2.1} />
        Back to orders
      </Link>

      <AdminPageHeader
        eyebrow="Order details"
        title={order.id}
      />

      <AdminShellCard
        action={
          <select
            className="w-full rounded-[1.15rem] border border-brand-100 bg-cream-50 px-4 py-3 text-sm text-ink-900 sm:w-[17rem]"
            onChange={(event) => updateOrderStatus(order.id, event.target.value)}
            value={order.orderStatus}
          >
            {orderStatusOptions.map((status) => (
              <option key={status} value={status}>
                {status.replaceAll('_', ' ')}
              </option>
            ))}
          </select>
        }
        title="Workflow control"
      >
        <OrderProgress status={order.orderStatus} />
      </AdminShellCard>

      <div className="grid gap-8 xl:grid-cols-[1fr,0.95fr]">
        <OrderItemsPanel items={order.items} />
        <OrderMetaPanel order={order} title="Admin order summary" />
      </div>
    </div>
  )
}

export default AdminOrderDetailsPage
