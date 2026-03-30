import {
  ArrowRight,
  ChartColumnBig,
  CircleDollarSign,
  PackageOpen,
  Package,
  PackageCheck,
  ReceiptText,
  ShoppingBasket,
  Sparkles,
  Users,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'
import OrderStatusBadge from '../../components/order/OrderStatusBadge'
import { useOrders } from '../../hooks/useOrders'
import { useProducts } from '../../hooks/useProducts'
import { formatDateTime, formatNaira } from '../../utils/format'
import { buildDashboardMetrics } from '../utils/admin'
import AdminPageHeader from '../components/AdminPageHeader'
import AdminShellCard from '../components/AdminShellCard'
import AdminStatCard from '../components/AdminStatCard'
import MiniBarChart from '../components/MiniBarChart'

function AdminDashboardPage() {
  const { products, toggleProductFeatured } = useProducts()
  const { orders } = useOrders()
  const metrics = buildDashboardMetrics(products, orders)
  const featuredCandidates = products
    .filter((product) => !product.featured)
    .slice(0, 4)

  return (
    <div className="space-y-8 pb-8">
      <AdminPageHeader
        action={
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button to="/admin/products/new" variant="secondary">
              New product
            </Button>
            <Button to="/admin/orders" variant="primary">
              Review orders
            </Button>
          </div>
        }
        eyebrow="Dashboard"
        title="Store performance at a glance"
      />

      <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <AdminStatCard
          helper="Active catalog items across pizzas, pastries, and drinks."
          icon={Package}
          label="Total products"
          tone="brand"
          value={metrics.totalProducts}
        />
        <AdminStatCard
          helper="All saved orders currently tracked in local history."
          icon={ReceiptText}
          label="Total orders"
          tone="cocoa"
          value={metrics.totalOrders}
        />
        <AdminStatCard
          helper="Orders still moving through the kitchen and delivery flow."
          icon={ShoppingBasket}
          label="Pending orders"
          tone="brand"
          value={metrics.pendingOrders}
        />
        <AdminStatCard
          helper="Completed deliveries already closed out successfully."
          icon={PackageCheck}
          label="Delivered"
          tone="olive"
          value={metrics.deliveredOrders}
        />
        <AdminStatCard
          helper="Gross order value across all non-cancelled orders."
          icon={CircleDollarSign}
          label="Total revenue"
          tone="brand"
          value={formatNaira(metrics.totalRevenue)}
        />
        <AdminStatCard
          helper="Unique customers derived from saved order history."
          icon={Users}
          label="Customers"
          tone="cocoa"
          value={metrics.totalCustomers}
        />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.35fr,0.85fr]">
        <AdminShellCard
          className="xl:row-span-2"
          title="Recent orders"
        >
          <div className="space-y-4">
            {metrics.recentOrders.map((order) => (
              <div
                className="rounded-[1.4rem] border border-brand-100 bg-cream-50/70 p-4"
                key={order.id}
              >
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-ink-900">{order.id}</p>
                    <p className="mt-1 text-sm text-ink-700">{order.customerName}</p>
                    <p className="mt-1 text-sm text-cocoa-500">
                      {formatDateTime(order.createdAt)}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <OrderStatusBadge status={order.paymentStatus} type="payment" />
                    <OrderStatusBadge status={order.orderStatus} />
                  </div>
                </div>
                <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="font-semibold text-ink-900">{formatNaira(order.total)}</p>
                  <Link
                    className="inline-flex items-center text-sm font-semibold text-brand-700 hover:text-brand-800"
                    to={`/admin/orders/${order.id}`}
                  >
                    View details
                    <ArrowRight className="ml-2 h-4.5 w-4.5" strokeWidth={2.1} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </AdminShellCard>

        <AdminShellCard
          className="h-full"
          title="Revenue overview"
        >
          <MiniBarChart items={metrics.revenueTrend} valueFormatter={formatNaira} />
        </AdminShellCard>

        <AdminShellCard
          className="h-full"
          title="Order status mix"
        >
          <MiniBarChart items={metrics.statusBreakdown} />
        </AdminShellCard>
      </section>

      <section>
        <AdminShellCard
          title="Featured control"
        >
          <div className="grid gap-5 xl:grid-cols-2">
            <div className="rounded-[1.45rem] border border-brand-100 bg-cream-50/75 p-4">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4.5 w-4.5 text-brand-600" strokeWidth={2.1} />
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Featured now
                </p>
              </div>
              <div className="mt-4 space-y-3">
                {metrics.featuredProducts.length ? (
                  metrics.featuredProducts.map((product) => (
                    <div
                      className="flex flex-col gap-3 rounded-[1.2rem] border border-white/70 bg-white/80 p-3 sm:flex-row sm:items-center"
                      key={product.id}
                    >
                      <img
                        alt={product.name}
                        className="h-16 w-full rounded-[1rem] object-cover sm:h-14 sm:w-14"
                        src={product.image}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-ink-900">{product.name}</p>
                        <p className="text-sm text-cocoa-500">{product.category}</p>
                      </div>
                      <button
                        className="inline-flex justify-center rounded-full border border-brand-100 bg-white px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-cocoa-700 transition hover:border-brand-200 hover:bg-brand-50"
                        onClick={() => toggleProductFeatured(product.id)}
                        type="button"
                      >
                        Unfeature
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-ink-700">No products are featured yet.</p>
                )}
              </div>
            </div>

            <div className="rounded-[1.45rem] border border-brand-100 bg-cream-50/75 p-4">
              <div className="flex items-center gap-2">
                <PackageOpen className="h-4.5 w-4.5 text-brand-600" strokeWidth={2.1} />
                <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Spotlight candidates
                </p>
              </div>
              <div className="mt-4 space-y-3">
                {featuredCandidates.length ? (
                  featuredCandidates.map((product) => (
                    <div
                      className="flex flex-col gap-3 rounded-[1.2rem] border border-white/70 bg-white/80 p-3 sm:flex-row sm:items-center"
                      key={product.id}
                    >
                      <img
                        alt={product.name}
                        className="h-16 w-full rounded-[1rem] object-cover sm:h-14 sm:w-14"
                        src={product.image}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-semibold text-ink-900">{product.name}</p>
                        <p className="text-sm text-cocoa-500">{product.category}</p>
                      </div>
                      <button
                        className="inline-flex justify-center rounded-full bg-brand-500 px-3 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white transition hover:bg-brand-600"
                        onClick={() => toggleProductFeatured(product.id)}
                        type="button"
                      >
                        Feature
                      </button>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-ink-700">
                    Everything in the current shortlist is already featured.
                  </p>
                )}
              </div>
            </div>
          </div>
        </AdminShellCard>
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.78fr,1.02fr]">
        <AdminShellCard
          className="h-full"
          action={
            <Button to="/admin/products" variant="secondary">
              Manage products
            </Button>
          }
          title="Catalog insights"
        >
          <div className="grid gap-5">
            <div className="rounded-[1.45rem] border border-brand-100 bg-cream-50/75 p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                Category spread
              </p>
              <div className="mt-4">
                <MiniBarChart items={metrics.categoryBreakdown} />
              </div>
            </div>

            <div className="rounded-[1.45rem] border border-rose-100 bg-rose-50/80 p-4">
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-rose-700">
                Out of stock
              </p>
              <div className="mt-4 space-y-2">
                {metrics.outOfStockProducts.length ? (
                  metrics.outOfStockProducts.map((product) => (
                    <div className="flex items-center justify-between gap-3" key={product.id}>
                      <span className="text-sm font-medium text-ink-900">{product.name}</span>
                      <span className="text-xs uppercase tracking-[0.14em] text-rose-700">
                        {product.category}
                      </span>
                    </div>
                  ))
                ) : (
                  <p className="text-sm text-rose-700/80">Everything is currently available.</p>
                )}
              </div>
            </div>
          </div>
        </AdminShellCard>

        <AdminShellCard
          className="h-full"
          title="Quick actions"
        >
          <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-2">
            {[
              {
                title: 'Create a new product',
                description: 'Add a fresh menu item with variants and extras.',
                to: '/admin/products/new',
              },
              {
                title: 'Update order statuses',
                description: 'Move active orders forward and watch customer tracking update.',
                to: '/admin/orders',
              },
              {
                title: 'Review customer spend',
                description: 'See repeat customers and highest-value buyers.',
                to: '/admin/customers',
              },
              {
                title: 'Customize store details',
                description: 'Change delivery fee, branding text, and contact info.',
                to: '/admin/settings',
              },
            ].map((item) => (
              <Link
                className="rounded-[1.45rem] border border-white/70 bg-[linear-gradient(135deg,rgba(255,247,239,0.96),rgba(255,255,255,0.94))] p-5 transition hover:-translate-y-1 hover:border-brand-200"
                key={item.title}
                to={item.to}
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-semibold text-ink-900">{item.title}</p>
                    <p className="mt-2 text-sm leading-7 text-ink-700">{item.description}</p>
                  </div>
                  <ChartColumnBig className="mt-1 h-5 w-5 shrink-0 text-brand-600" strokeWidth={2.1} />
                </div>
              </Link>
            ))}
          </div>
        </AdminShellCard>
      </section>
    </div>
  )
}

export default AdminDashboardPage
