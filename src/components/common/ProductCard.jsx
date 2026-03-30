import { Link } from 'react-router-dom'
import { getBasePrice } from '../../utils/cart'
import { getButtonClasses } from '../../utils/buttonStyles'
import { formatNaira } from '../../utils/format'
import Badge from './Badge'
import Button from './Button'

function ProductCard({ product, onQuickAdd }) {
  const hasOptions = product.variants?.length > 1 || product.extras?.length > 0

  return (
    <article className="group overflow-hidden rounded-[2rem] border border-white/55 bg-white/72 backdrop-blur-2xl shadow-[0_16px_44px_-34px_rgba(42,29,21,0.18)] transition duration-300 hover:-translate-y-1 hover:border-brand-200/70 hover:bg-white/82">
      <div className="relative">
        <img
          alt={product.name}
          className="h-52 w-full object-cover transition duration-500 group-hover:scale-[1.04]"
          src={product.image}
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <Badge tone="soft">{product.category}</Badge>
          {product.featured ? <Badge tone="brand">Featured</Badge> : null}
          {!product.inStock ? <Badge tone="danger">Out of stock</Badge> : null}
        </div>
      </div>

      <div className="space-y-6 px-6 py-6">
        <div className="space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h3 className="font-display text-[1.85rem] font-semibold leading-[1.05] text-ink-900">
                {product.name}
              </h3>
              <p className="mt-3 text-[0.98rem] leading-7 tracking-[0.02em] text-ink-700">
                {product.shortDescription}
              </p>
            </div>
            <div className="shrink-0 rounded-[1.35rem] border border-brand-100/70 bg-brand-50/75 px-3.5 py-2.5 text-right">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.22em] text-brand-700">
                from
              </p>
              <p className="mt-1 text-[0.96rem] font-semibold tracking-[0.02em] text-ink-900">
                {formatNaira(getBasePrice(product))}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {product.tags?.slice(0, 2).map((tag) => (
              <span
                className="rounded-full bg-cocoa-50/85 px-3 py-1.5 text-[0.74rem] font-medium uppercase tracking-[0.16em] text-cocoa-700"
                key={tag}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="flex gap-3 pt-1">
          <Link className={getButtonClasses({ variant: 'secondary', fullWidth: true })} to={`/product/${product.slug}`}>
            View details
          </Link>
          {!hasOptions && product.inStock ? (
            <Button
              className="flex-1"
              onClick={() => onQuickAdd?.(product)}
              variant="primary"
            >
              Add to cart
            </Button>
          ) : null}
        </div>
      </div>
    </article>
  )
}

export default ProductCard
