import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getBasePrice } from '../../utils/cart'
import { getButtonClasses } from '../../utils/buttonStyles'
import { formatNaira } from '../../utils/format'

function MenuProductCard({ product }) {
  return (
    <article className="group relative min-h-[24.5rem] overflow-hidden rounded-[2.1rem] border border-white/50 bg-cocoa-900 shadow-[0_20px_54px_-36px_rgba(42,29,21,0.28)]">
      <img
        alt={product.name}
        className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
        src={product.image}
      />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,13,9,0.04)_0%,rgba(20,13,9,0.12)_28%,rgba(20,13,9,0.3)_52%,rgba(20,13,9,0.72)_72%,rgba(20,13,9,0.96)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[62%] bg-[radial-gradient(circle_at_bottom,rgba(0,0,0,0.3),transparent_62%)]" />

      <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
        <div className="p-1 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-2">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                <span className="rounded-full border border-white/20 bg-black/18 px-3 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-white/92 backdrop-blur-lg">
                  {product.category}
                </span>
                {product.featured ? (
                  <span className="rounded-full border border-white/18 bg-brand-500/90 px-3 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-white backdrop-blur-lg">
                    Featured
                  </span>
                ) : null}
              </div>
              <div>
                <h3 className="font-display text-[1.38rem] font-semibold leading-[1.04] text-white [text-shadow:0_10px_28px_rgba(0,0,0,0.62)] sm:text-[1.52rem]">
                  {product.name}
                </h3>
                <p className="mt-2 text-[0.8rem] font-semibold uppercase tracking-[0.16em] text-white/88 [text-shadow:0_8px_20px_rgba(0,0,0,0.55)]">
                  From {formatNaira(getBasePrice(product))}
                </p>
              </div>
            </div>

            {!product.inStock ? (
              <span className="rounded-full border border-white/18 bg-black/28 px-3 py-1 text-[0.64rem] font-semibold uppercase tracking-[0.16em] text-white/92 backdrop-blur-lg">
                Out of stock
              </span>
            ) : null}
          </div>

          <div className="mt-3 h-px w-full bg-white/12" />

          <div className="pt-3">
            <p className="line-clamp-2 max-w-md text-[0.9rem] leading-6 tracking-[0.02em] text-white/88 [text-shadow:0_8px_20px_rgba(0,0,0,0.58)] transition-all duration-500 group-hover:line-clamp-none group-hover:text-white">
              {product.shortDescription}
            </p>
          </div>

          <div className="grid transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:grid-rows-[0fr] md:opacity-0 group-hover:md:grid-rows-[1fr] group-hover:md:opacity-100">
            <div className="overflow-hidden">
              <div className="space-y-4 pt-4">
                <div className="flex flex-wrap gap-2">
                  {product.tags?.slice(0, 2).map((tag) => (
                    <span
                      className="rounded-full bg-black/18 px-3 py-1 text-[0.64rem] font-medium uppercase tracking-[0.18em] text-white/86 backdrop-blur-md"
                      key={tag}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-1">
                  <Link
                    className={getButtonClasses({
                      variant: 'secondary',
                      fullWidth: true,
                      className:
                        '!border-white/18 !bg-white/12 !text-white backdrop-blur-xl hover:!bg-white/18',
                    })}
                    to={`/product/${product.slug}`}
                  >
                    View details
                    <ArrowUpRight className="ml-2 h-4.5 w-4.5" strokeWidth={2.1} />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default MenuProductCard
