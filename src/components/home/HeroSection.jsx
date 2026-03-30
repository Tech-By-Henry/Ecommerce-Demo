import { Link } from 'react-router-dom'
import { useProducts } from '../../hooks/useProducts'
import { useSettings } from '../../hooks/useSettings'
import { getButtonClasses } from '../../utils/buttonStyles'
import { formatNaira } from '../../utils/format'
import Button from '../common/Button'
import Badge from '../common/Badge'

function HeroSection() {
  const { featuredProducts } = useProducts()
  const { settings } = useSettings()
  const spotlight = featuredProducts.slice(0, 5)
  const [primaryFeature, ...secondaryFeatures] = spotlight

  return (
    <section className="grid items-start gap-8 overflow-hidden rounded-[2.9rem] border border-white/55 bg-[linear-gradient(135deg,rgba(255,250,244,0.82),rgba(255,255,255,0.66))] px-7 py-9 backdrop-blur-2xl shadow-[0_20px_60px_-46px_rgba(42,29,21,0.22)] lg:grid-cols-[1.22fr,0.78fr] lg:px-14 lg:py-12">
      <div className="flex flex-col justify-start">
        <Badge className="w-fit" tone="brand">
          Premium comfort food
        </Badge>
        <h1 className="mt-5 max-w-3xl font-display text-[2.3rem] font-semibold leading-[0.99] text-ink-900 sm:text-[3rem] lg:text-[3.55rem]">
          {settings.heroHeadline}
        </h1>
        <p className="mt-5 max-w-2xl text-[1rem] leading-8 tracking-[0.02em] text-ink-700 sm:text-[1.08rem]">
          {settings.heroSubtext}
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button size="lg" to="/menu" variant="primary">
            Explore the menu
          </Button>
          <a className={getButtonClasses({ size: 'lg', variant: 'secondary' })} href="#featured">
            View featured picks
          </a>
        </div>

        <div className="mt-9 grid gap-4 sm:grid-cols-3">
          {[
            ['9', 'Curated products'],
            ['25 min', 'Delivery estimate'],
            ['3', 'Signature categories'],
          ].map(([value, label]) => (
            <div
              className="rounded-[1.75rem] border border-white/70 bg-white/68 p-4.5 backdrop-blur-xl"
              key={label}
            >
              <p className="font-display text-[1.7rem] font-semibold text-ink-900">{value}</p>
              <p className="mt-1 text-[0.92rem] uppercase tracking-[0.16em] text-ink-700">
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {primaryFeature ? (
          <Link
            className="block overflow-hidden rounded-[2.1rem] border border-white/65 bg-white/58 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-brand-200/70"
            to={`/product/${primaryFeature.slug}`}
          >
            <div className="relative">
              <img
                alt={primaryFeature.name}
                className="h-76 w-full object-cover sm:h-72"
                src={primaryFeature.image}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,13,9,0.04),rgba(20,13,9,0.12)_42%,rgba(20,13,9,0.72))]" />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-4">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-full border border-white/16 bg-white/12 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-lg sm:text-[0.66rem] sm:tracking-[0.2em]">
                    Featured {primaryFeature.category}
                  </span>
                  <span className="rounded-full border border-white/16 bg-brand-500/88 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-lg sm:text-[0.66rem] sm:tracking-[0.2em]">
                    Kitchen pick
                  </span>
                </div>
                <h2 className="mt-3 font-display text-[1.72rem] font-semibold leading-[1.04] text-white sm:text-[1.45rem]">
                  {primaryFeature.name}
                </h2>
                <p className="mt-2 max-w-sm text-[0.98rem] leading-7 tracking-[0.02em] text-white/84 sm:text-[0.9rem] sm:leading-6">
                  {primaryFeature.shortDescription}
                </p>
              </div>
            </div>

            <div className="grid gap-3 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-4">
              <div className="space-y-1">
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-cocoa-500 sm:text-[0.64rem] sm:tracking-[0.18em]">
                  Starting from
                </p>
                <p className="font-display text-[1.6rem] font-semibold text-ink-900 sm:text-[1.35rem]">
                  {formatNaira(primaryFeature.basePrice)}
                </p>
              </div>
              <span className={getButtonClasses({ size: 'md', variant: 'secondary' })}>
                View details
              </span>
            </div>
          </Link>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2 sm:gap-3">
          {secondaryFeatures.map((product) => (
            <Link
              className="grid gap-3.5 rounded-[1.85rem] border border-white/65 bg-white/52 p-4.5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-brand-200/70 sm:gap-3 sm:rounded-[1.6rem] sm:p-3.5"
              key={product.id}
              to={`/product/${product.slug}`}
            >
              <img
                alt={product.name}
                className="h-52 w-full rounded-[1.15rem] object-cover sm:h-46 sm:rounded-[1rem]"
                src={product.image}
              />
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-brand-600 sm:text-[0.62rem] sm:tracking-[0.18em]">
                  Featured {product.category}
                </p>
                <h3 className="mt-2 font-display text-[1.2rem] font-semibold leading-[1.08] text-ink-900 sm:mt-1.5 sm:text-[1rem]">
                  {product.name}
                </h3>
                <p className="mt-2 line-clamp-2 text-[0.96rem] leading-6 tracking-[0.02em] text-ink-700 sm:mt-1.5 sm:text-[0.84rem] sm:leading-5">
                  {product.shortDescription}
                </p>
                <p className="mt-2.5 text-[0.8rem] font-semibold uppercase tracking-[0.14em] text-cocoa-800 sm:mt-2 sm:text-[0.72rem]">
                  From {formatNaira(product.basePrice)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}

export default HeroSection
