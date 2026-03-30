import {
  LayoutDashboard,
  LogOut,
  Menu,
  Package,
  ReceiptText,
  Settings,
  ShoppingBag,
  Users,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom'
import ScrollToTop from '../../components/common/ScrollToTop'
import { useAdmin } from '../../hooks/useAdmin'
import { useSettings } from '../../hooks/useSettings'
import { cn } from '../../utils/cn'

const navIcons = {
  dashboard: LayoutDashboard,
  products: Package,
  orders: ReceiptText,
  customers: Users,
  settings: Settings,
}

const navItems = [
  { to: '/admin', label: 'Dashboard', id: 'dashboard' },
  { to: '/admin/products', label: 'Products', id: 'products' },
  { to: '/admin/orders', label: 'Orders', id: 'orders' },
  { to: '/admin/customers', label: 'Customers', id: 'customers' },
  { to: '/admin/settings', label: 'Settings', id: 'settings' },
]

function AdminLayout() {
  const navigate = useNavigate()
  const { logout, adminSession } = useAdmin()
  const { settings } = useSettings()
  const [menuOpen, setMenuOpen] = useState(false)

  function handleLogout() {
    logout()
    navigate('/admin/login', { replace: true })
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,rgba(255,249,243,0.96),rgba(247,243,239,0.9))]">
      <ScrollToTop />
      <div className="flex min-h-screen w-full gap-5 px-3 py-3 sm:px-5 lg:px-5 xl:px-6 2xl:px-8">
        <aside className="sticky top-3 hidden h-[calc(100vh-1.5rem)] w-[18.5rem] shrink-0 self-start overflow-y-auto rounded-[2.25rem] border border-cocoa-900/35 bg-[linear-gradient(160deg,rgba(24,11,5,0.98),rgba(44,22,13,0.97)_52%,rgba(77,38,20,0.94)_100%)] px-5 py-6 text-white shadow-[0_28px_70px_-44px_rgba(42,29,21,0.55)] lg:flex lg:flex-col">
          <div>
            <Link className="flex items-center gap-3" to="/">
              {settings.logoUrl ? (
                <img
                  alt={settings.storeName}
                  className="h-12 w-12 rounded-2xl object-cover"
                  src={settings.logoUrl}
                />
              ) : (
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500 text-lg font-semibold text-white">
                  {settings.storeName.charAt(0)}
                </span>
              )}
              <div>
                <p className="font-display text-[1.35rem]">{settings.storeName}</p>
                <p className="mt-1 text-[0.68rem] uppercase tracking-[0.2em] text-white/68">
                  Admin control panel
                </p>
              </div>
            </Link>
          </div>

          <nav className="mt-8 flex flex-1 flex-col gap-2">
            {navItems.map((item) => {
              const Icon = navIcons[item.id]

              return (
                <NavLink
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-[1.25rem] px-4 py-3 text-[0.98rem] font-medium tracking-[0.02em] text-white/78 transition hover:bg-white/10 hover:text-white',
                      isActive && 'bg-white/14 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]',
                    )
                  }
                  key={item.to}
                  to={item.to}
                >
                  <Icon className="h-4.5 w-4.5" strokeWidth={2.1} />
                  {item.label}
                </NavLink>
              )
            })}
          </nav>

          <div className="space-y-3 border-t border-white/10 pt-5">
            <div className="rounded-[1.4rem] border border-white/10 bg-white/7 p-4">
              <p className="text-[0.72rem] uppercase tracking-[0.2em] text-white/62">
                Session
              </p>
              <p className="mt-2 text-sm text-white/88">{adminSession?.email}</p>
            </div>
            <Link
              className="flex items-center gap-3 rounded-[1.2rem] border border-white/12 px-4 py-3 text-sm text-white/78 transition hover:bg-white/10 hover:text-white"
              to="/"
            >
              <ShoppingBag className="h-4.5 w-4.5" strokeWidth={2.1} />
              Open storefront
            </Link>
            <button
              className="flex w-full items-center gap-3 rounded-[1.2rem] border border-white/12 px-4 py-3 text-left text-sm text-white/78 transition hover:bg-white/10 hover:text-white"
              onClick={handleLogout}
              type="button"
            >
              <LogOut className="h-4.5 w-4.5" strokeWidth={2.1} />
              Logout
            </button>
          </div>
        </aside>

        <div className="min-w-0 flex-1">
          <div className="rounded-[2rem] border border-white/70 bg-white/82 p-3 shadow-[0_18px_48px_-42px_rgba(42,29,21,0.18)] lg:hidden">
            <div className="flex items-center justify-between gap-3">
              <Link className="flex min-w-0 items-center gap-3" to="/admin">
                {settings.logoUrl ? (
                  <img
                    alt={settings.storeName}
                    className="h-11 w-11 rounded-2xl object-cover"
                    src={settings.logoUrl}
                  />
                ) : (
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-500 text-base font-semibold text-white">
                    {settings.storeName.charAt(0)}
                  </span>
                )}
                <div className="min-w-0">
                  <p className="truncate font-display text-[1.2rem] text-ink-900">
                    {settings.storeName}
                  </p>
                  <p className="mt-1 text-[0.65rem] uppercase tracking-[0.18em] text-cocoa-500">
                    Admin panel
                  </p>
                </div>
              </Link>
              <button
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white text-cocoa-700"
                onClick={() => setMenuOpen((current) => !current)}
                type="button"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" strokeWidth={2.1} />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={2.1} />
                )}
              </button>
            </div>

            {menuOpen ? (
              <div className="mt-3 space-y-2 border-t border-brand-100 pt-3">
                {navItems.map((item) => {
                  const Icon = navIcons[item.id]

                  return (
                    <NavLink
                      className={({ isActive }) =>
                        cn(
                          'flex items-center gap-3 rounded-[1.2rem] px-4 py-3 text-sm font-medium text-cocoa-700 transition hover:bg-brand-50',
                          isActive && 'bg-brand-50 text-brand-700',
                        )
                      }
                      key={item.to}
                      onClick={() => setMenuOpen(false)}
                      to={item.to}
                    >
                      <Icon className="h-4.5 w-4.5" strokeWidth={2.1} />
                      {item.label}
                    </NavLink>
                  )
                })}
                <Link
                  className="flex items-center gap-3 rounded-[1.2rem] px-4 py-3 text-sm font-medium text-cocoa-700 transition hover:bg-brand-50"
                  onClick={() => setMenuOpen(false)}
                  to="/"
                >
                  <ShoppingBag className="h-4.5 w-4.5" strokeWidth={2.1} />
                  Open storefront
                </Link>
                <button
                  className="flex w-full items-center gap-3 rounded-[1.2rem] px-4 py-3 text-left text-sm font-medium text-cocoa-700 transition hover:bg-brand-50"
                  onClick={handleLogout}
                  type="button"
                >
                  <LogOut className="h-4.5 w-4.5" strokeWidth={2.1} />
                  Logout
                </button>
              </div>
            ) : null}
          </div>

          <main className="mt-5 w-full">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  )
}

export default AdminLayout
