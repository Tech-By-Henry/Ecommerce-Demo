import { useState } from 'react'
import { House, Menu, ReceiptText, ShoppingBag, UtensilsCrossed, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useCart } from '../hooks/useCart'
import { useSettings } from '../hooks/useSettings'
import { cn } from '../utils/cn'

const navItems = [
  { to: '/', label: 'Home', icon: House },
  { to: '/menu', label: 'Menu', icon: UtensilsCrossed },
  { to: '/orders', label: 'Orders', icon: ReceiptText },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { itemCount } = useCart()
  const { settings } = useSettings()

  function handleCloseMenu() {
    setIsOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-cream-50/70 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-[100rem] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-10">
        <Link className="flex items-center gap-3" to="/">
          {settings.logoUrl ? (
            <img
              alt={settings.storeName}
              className="h-10 w-10 rounded-2xl object-cover shadow-lg shadow-brand-500/20 sm:h-11 sm:w-11"
              src={settings.logoUrl}
            />
          ) : (
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-500 text-base text-white shadow-lg shadow-brand-500/20 sm:h-11 sm:w-11 sm:text-lg">
              {settings.storeName.charAt(0)}
            </div>
          )}
          <div className="min-w-0">
            <p className="font-display text-[1rem] font-semibold leading-none text-ink-900 sm:text-[1.08rem]">
              {settings.storeName}
            </p>
            <p className="mt-1 hidden text-[0.66rem] uppercase tracking-[0.22em] text-cocoa-500 sm:block">
              {settings.storeTagline}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1.5 rounded-full border border-white/60 bg-white/55 p-1.5 backdrop-blur-xl md:flex">
          {navItems.map((item) => {
            const Icon = item.icon

            return (
            <NavLink
              className={({ isActive }) =>
                cn(
                  'inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[0.9rem] font-medium tracking-[0.03em] text-cocoa-600 transition-all duration-300 hover:bg-brand-50/80 hover:text-brand-700',
                  isActive && 'bg-white text-ink-900 shadow-[0_10px_30px_-24px_rgba(42,29,21,0.35)]',
                )
              }
              key={item.to}
              to={item.to}
            >
              <Icon className="h-4 w-4" strokeWidth={2.1} />
              {item.label}
            </NavLink>
            )
          })}
        </nav>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            className="relative inline-flex h-11 items-center justify-center gap-2 rounded-full bg-cocoa-900 px-3.5 text-[0.92rem] font-semibold tracking-[0.03em] text-white transition-all duration-300 hover:bg-cocoa-800 sm:h-12 sm:px-5 sm:text-[0.95rem]"
            to="/cart"
          >
            <ShoppingBag className="h-4.5 w-4.5" strokeWidth={2.1} />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-400 px-1 text-xs font-bold text-white sm:ml-1">
              {itemCount}
            </span>
          </Link>

          <button
            aria-expanded={isOpen}
            aria-label="Toggle mobile menu"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/70 bg-white/70 text-cocoa-700 backdrop-blur-xl transition-all duration-300 md:hidden"
            onClick={() => setIsOpen((current) => !current)}
            type="button"
          >
            <span className={cn('transition-transform duration-300', isOpen && 'rotate-90')}>
              {isOpen ? (
                <X className="h-5.5 w-5.5" strokeWidth={2.2} />
              ) : (
                <Menu className="h-5.5 w-5.5" strokeWidth={2.2} />
              )}
            </span>
          </button>
        </div>
      </div>

      <div
        className={cn(
          'grid overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden',
          isOpen ? 'grid-rows-[1fr] border-t border-brand-100/80 opacity-100' : 'grid-rows-[0fr] opacity-0',
        )}
      >
        <div className="min-h-0">
          <div
            className={cn(
              'mx-auto max-w-[100rem] space-y-2 bg-white/80 px-4 py-4 backdrop-blur-2xl transition-all duration-500 sm:px-7',
              isOpen ? 'translate-y-0' : '-translate-y-3',
            )}
          >
            {navItems.map((item) => {
              const Icon = item.icon

              return (
              <NavLink
                className={({ isActive }) =>
                  cn(
                    'flex items-center gap-3 rounded-[1.25rem] px-4 py-3 text-[0.96rem] font-medium tracking-[0.03em] text-cocoa-700 transition-all duration-300 hover:bg-brand-50/80 hover:text-brand-700',
                    isActive && 'bg-white text-ink-900 shadow-[0_10px_30px_-24px_rgba(42,29,21,0.35)]',
                  )
                }
                key={item.to}
                onClick={handleCloseMenu}
                to={item.to}
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={2.1} />
                {item.label}
              </NavLink>
              )
            })}
            <Link
              className="flex items-center gap-3 rounded-[1.25rem] border border-brand-100/80 px-4 py-3 text-[0.96rem] font-medium tracking-[0.03em] text-cocoa-700 transition-all duration-300 hover:bg-brand-50/80 hover:text-brand-700"
              onClick={handleCloseMenu}
              to="/cart"
            >
              <ShoppingBag className="h-4.5 w-4.5" strokeWidth={2.1} />
              Cart
              <span className="ml-auto inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-brand-400 px-1 text-xs font-bold text-white">
                {itemCount}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
