import { useSettings } from '../../hooks/useSettings'

function PromoBanner() {
  const { settings } = useSettings()

  return (
    <section className="overflow-hidden rounded-[2.8rem] bg-[linear-gradient(135deg,#402215,#8f3410)] px-7 py-12 text-white shadow-[0_20px_56px_-34px_rgba(42,29,21,0.48)] sm:px-12">
      <div className="grid gap-8 lg:grid-cols-[1fr,0.7fr] lg:items-center">
        <div>
          <p className="text-[0.78rem] uppercase tracking-[0.28em] text-brand-200">House promo</p>
          <h2 className="mt-4 max-w-3xl font-display text-[2.7rem] font-semibold leading-[1.02]">
            {settings.promoBannerText}
          </h2>
          <p className="mt-5 max-w-2xl text-[1.04rem] leading-8 tracking-[0.02em] text-white/75">
            {settings.promoBannerSubtext}
          </p>
        </div>

        <div className="rounded-[2.2rem] border border-white/10 bg-white/8 p-6 backdrop-blur-xl">
          <p className="text-[0.78rem] uppercase tracking-[0.24em] text-brand-200">What’s included</p>
          <ul className="mt-5 space-y-3 text-[0.98rem] leading-8 tracking-[0.02em] text-white/80">
            <li>One medium signature pizza</li>
            <li>One pastry pick from the bakery counter</li>
            <li>One chilled drink to complete the combo</li>
          </ul>
        </div>
      </div>
    </section>
  )
}

export default PromoBanner
