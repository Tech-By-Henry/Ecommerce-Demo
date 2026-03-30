import { Link } from 'react-router-dom'
import { useSettings } from '../hooks/useSettings'

function Footer() {
  const { settings } = useSettings()
  const openingHours = settings.openingHours
    .split('\n')
    .map((entry) => entry.trim())
    .filter(Boolean)

  return (
    <footer className="mt-24 border-t border-white/50 bg-cocoa-900 text-white">
      <div className="mx-auto grid max-w-[100rem] gap-12 px-4 py-16 sm:px-7 md:grid-cols-2 lg:grid-cols-4 lg:px-10">
        <div className="space-y-4">
          <div>
            <p className="font-display text-[1.9rem] font-semibold tracking-[-0.04em]">
              {settings.storeName}
            </p>
            <p className="mt-3 max-w-sm text-[0.98rem] leading-8 tracking-[0.03em] text-white/75">
              Premium comfort food crafted for quick lunches, cozy evenings, and
              easy group orders.
            </p>
          </div>
          <div className="space-y-1.5 text-[0.95rem] tracking-[0.03em] text-white/75">
            <p>{settings.businessAddress}</p>
            <p>{settings.contactEmail}</p>
            <p>{settings.contactPhone}</p>
          </div>
        </div>

        <div>
          <p className="text-[0.75rem] uppercase tracking-[0.26em] text-brand-200">Quick Links</p>
          <div className="mt-4 flex flex-col gap-3 text-[0.98rem] tracking-[0.03em] text-white/75">
            <Link className="hover:text-white" to="/">
              Home
            </Link>
            <Link className="hover:text-white" to="/menu">
              Menu
            </Link>
            <Link className="hover:text-white" to="/cart">
              Cart
            </Link>
            <Link className="hover:text-white" to="/orders">
              Orders
            </Link>
          </div>
        </div>

        <div>
          <p className="text-[0.75rem] uppercase tracking-[0.26em] text-brand-200">Business Hours</p>
          <div className="mt-4 space-y-2.5 text-[0.98rem] tracking-[0.03em] text-white/75">
            {openingHours.map((entry) => (
              <p key={entry}>{entry}</p>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[0.75rem] uppercase tracking-[0.26em] text-brand-200">Social</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {['Instagram', 'WhatsApp', 'TikTok'].map((label) => (
              <a
                className="rounded-full border border-white/15 px-4 py-2.5 text-[0.92rem] tracking-[0.03em] text-white/80 transition hover:border-brand-300 hover:text-white"
                href="#"
                key={label}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
