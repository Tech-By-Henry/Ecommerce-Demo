import { ArrowRight, Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import EmptyState from '../../components/common/EmptyState'
import OrderProgress from '../../components/order/OrderProgress'
import OrderStatusBadge from '../../components/order/OrderStatusBadge'
import { useOrders } from '../../hooks/useOrders'
import { formatDateTime, formatNaira } from '../../utils/format'
import { paymentStatusOptions, orderStatusOptions } from '../utils/admin'
import AdminPageHeader from '../components/AdminPageHeader'
import AdminShellCard from '../components/AdminShellCard'

function AdminOrdersPage() {
  const { orders, updateOrderStatus } = useOrders()
  const [searchValue, setSearchValue] = useState('')
  const [statusValue, setStatusValue] = useState('all')
  const [paymentValue, setPaymentValue] = useState('all')

  const filteredOrders = useMemo(() => {
    const normalizedSearch = searchValue.trim().toLowerCase()

    return [...orders]
      .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
      .filter((order) => {
        const matchesSearch =
          !normalizedSearch ||
          order.id.toLowerCase().includes(normalizedSearch) ||
          order.customerName.toLowerCase().includes(normalizedSearch)
        const matchesStatus =
          statusValue === 'all' || order.orderStatus === statusValue
        const matchesPayment =
          paymentValue === 'all' || order.paymentStatus === paymentValue

        return matchesSearch && matchesStatus && matchesPayment
      })
  }, [orders, paymentValue, searchValue, statusValue])

  return (
    <div className="space-y-8 pb-8">
      <AdminPageHeader
        eyebrow="Orders"
        title="Order management"
      />

      <AdminShellCard title="Filters">
        <div className="grid gap-4 xl:grid-cols-[1.5fr,1fr,1fr]">
          <label className="space-y-2">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
              Search
            </span>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-400" strokeWidth={2.1} />
              <input
                className="w-full rounded-[1.15rem] border border-brand-100 bg-cream-50 py-3 pl-11 pr-4 text-sm text-ink-900"
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search by order ID or customer"
                value={searchValue}
              />
            </div>
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
              Order status
            </span>
            <select
              className="w-full rounded-[1.15rem] border border-brand-100 bg-cream-50 px-4 py-3 text-sm text-ink-900"
              onChange={(event) => setStatusValue(event.target.value)}
              value={statusValue}
            >
              <option value="all">All statuses</option>
              {orderStatusOptions.map((status) => (
                <option key={status} value={status}>
                  {status.replaceAll('_', ' ')}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
              Payment status
            </span>
            <select
              className="w-full rounded-[1.15rem] border border-brand-100 bg-cream-50 px-4 py-3 text-sm text-ink-900"
              onChange={(event) => setPaymentValue(event.target.value)}
              value={paymentValue}
            >
              {paymentStatusOptions.map((status) => (
                <option key={status} value={status}>
                  {status === 'all' ? 'All payment states' : status}
                </option>
              ))}
            </select>
          </label>
        </div>
      </AdminShellCard>

      {filteredOrders.length ? (
        <div className="space-y-5">
          {filteredOrders.map((order) => (
            <AdminShellCard key={order.id}>
              <div className="flex flex-col gap-5 xl:flex-row xl:items-start xl:justify-between">
                <div className="min-w-0 flex-1 space-y-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="font-display text-[1.9rem] text-ink-900">{order.id}</p>
                    <OrderStatusBadge status={order.paymentStatus} type="payment" />
                    <OrderStatusBadge status={order.orderStatus} />
                  </div>
                  <div className="grid gap-4 text-sm text-ink-700 md:grid-cols-3">
                    <p>{order.customerName}</p>
                    <p>{formatDateTime(order.createdAt)}</p>
                    <p>{formatNaira(order.total)}</p>
                  </div>
                  <OrderProgress status={order.orderStatus} />
                </div>

                <div className="flex w-full flex-col gap-3 xl:w-[16rem]">
                  <select
                    className="w-full rounded-[1.15rem] border border-brand-100 bg-cream-50 px-4 py-3 text-sm text-ink-900"
                    onChange={(event) => updateOrderStatus(order.id, event.target.value)}
                    value={order.orderStatus}
                  >
                    {orderStatusOptions.map((status) => (
                      <option key={status} value={status}>
                        {status.replaceAll('_', ' ')}
                      </option>
                    ))}
                  </select>
                  <Link
                    className="inline-flex items-center justify-center rounded-full bg-brand-500 px-5 py-3 text-sm font-medium text-white transition hover:bg-brand-600"
                    to={`/admin/orders/${order.id}`}
                  >
                    Open order
                    <ArrowRight className="ml-2 h-4.5 w-4.5" strokeWidth={2.1} />
                  </Link>
                </div>
              </div>
            </AdminShellCard>
          ))}
        </div>
      ) : (
        <EmptyState
          actionLabel="View dashboard"
          actionTo="/admin"
          description="No orders matched the current search or filter settings."
          title="No matching orders"
        />
      )}
    </div>
  )
}

export default AdminOrdersPage
