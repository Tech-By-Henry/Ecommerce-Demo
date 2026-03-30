import { Link } from 'react-router-dom'
import AdminPageHeader from '../components/AdminPageHeader'
import AdminShellCard from '../components/AdminShellCard'
import { useOrders } from '../../hooks/useOrders'
import { buildCustomerSummaries } from '../utils/admin'
import { formatDateTime, formatNaira } from '../../utils/format'

function AdminCustomersPage() {
  const { orders } = useOrders()
  const customers = buildCustomerSummaries(orders)

  return (
    <div className="space-y-8 pb-8">
      <AdminPageHeader
        eyebrow="Customers"
        title="Customer activity overview"
      />

      {customers.length ? (
        <div className="grid gap-5 xl:grid-cols-2">
          {customers.map((customer) => (
            <AdminShellCard key={customer.id}>
              <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="font-display text-[1.75rem] text-ink-900">{customer.name}</h2>
                  <div className="mt-3 space-y-1.5 text-sm text-ink-700">
                    <p>{customer.phone}</p>
                    {customer.email ? <p>{customer.email}</p> : <p>No email captured yet</p>}
                  </div>
                </div>
                <div className="rounded-[1.3rem] border border-brand-100 bg-brand-50/70 px-4 py-3 text-right">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-cocoa-500">
                    Total spent
                  </p>
                  <p className="mt-1 font-semibold text-ink-900">
                    {formatNaira(customer.totalSpent)}
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-3">
                <div className="rounded-[1.2rem] border border-brand-100 bg-cream-50/70 px-4 py-3">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-cocoa-500">
                    Orders
                  </p>
                  <p className="mt-2 font-semibold text-ink-900">{customer.orderCount}</p>
                </div>
                <div className="rounded-[1.2rem] border border-brand-100 bg-cream-50/70 px-4 py-3">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-cocoa-500">
                    Most recent
                  </p>
                  <p className="mt-2 text-sm text-ink-900">
                    {formatDateTime(customer.recentOrderDate)}
                  </p>
                </div>
                <div className="rounded-[1.2rem] border border-brand-100 bg-cream-50/70 px-4 py-3">
                  <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-cocoa-500">
                    Last order
                  </p>
                  <Link className="mt-2 inline-block text-sm font-semibold text-brand-700 hover:text-brand-800" to={`/admin/orders/${customer.recentOrderId}`}>
                    {customer.recentOrderId}
                  </Link>
                </div>
              </div>
            </AdminShellCard>
          ))}
        </div>
      ) : (
        <div className="rounded-[2rem] border border-dashed border-brand-200 bg-white/70 px-6 py-16 text-center text-ink-700">
          Customer history will appear here after the first saved order.
        </div>
      )}
    </div>
  )
}

export default AdminCustomersPage
