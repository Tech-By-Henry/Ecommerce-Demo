import { ArrowLeft, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Badge from '../components/common/Badge'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import QuantitySelector from '../components/common/QuantitySelector'
import { useCart } from '../hooks/useCart'
import { useProducts } from '../hooks/useProducts'
import { resolveProductById } from '../utils/cart'
import { formatNaira } from '../utils/format'

function ProductPage() {
  const { id } = useParams()
  const { products, loading } = useProducts()
  const product = resolveProductById(products, id)

  if (!loading && !product) {
    return (
      <div className="pb-8">
        <EmptyState
          actionLabel="Back to menu"
          actionTo="/menu"
          description="That product could not be found. Try returning to the menu to browse available items."
          title="Product not found"
        />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="grid gap-8 lg:grid-cols-[0.88fr,1.12fr]">
        <div className="h-[360px] animate-pulse rounded-[2rem] bg-brand-100/60" />
        <div className="space-y-4 rounded-[2rem] bg-white/80 p-6">
          <div className="h-6 w-1/3 animate-pulse rounded-full bg-brand-100" />
          <div className="h-14 w-3/4 animate-pulse rounded-2xl bg-cocoa-100" />
          <div className="h-4 w-full animate-pulse rounded-full bg-cocoa-50" />
          <div className="h-4 w-4/5 animate-pulse rounded-full bg-cocoa-50" />
        </div>
      </div>
    )
  }

  return <ProductDetails key={product.id} product={product} products={products} />
}

function ProductDetails({ product, products }) {
  const { addItem } = useCart()
  const [selectedVariantId, setSelectedVariantId] = useState(
    product.variants?.[0]?.id ?? '',
  )
  const [selectedExtraIds, setSelectedExtraIds] = useState([])
  const [quantity, setQuantity] = useState(1)
  const galleryImages = [
    product.image,
    ...products
      .filter((item) => item.category === product.category && item.id !== product.id)
      .map((item) => item.image),
  ].slice(0, 4)
  const [selectedImage, setSelectedImage] = useState(galleryImages[0])
  const selectedVariant = product.variants?.find(
    (variant) => variant.id === selectedVariantId,
  )
  const selectedExtras = product.extras.filter((extra) =>
    selectedExtraIds.includes(extra.id),
  )
  const extraTotal = selectedExtras.reduce((sum, extra) => sum + extra.price, 0)
  const unitPrice = (selectedVariant?.price ?? product.basePrice) + extraTotal
  const totalPrice = unitPrice * quantity

  function handleToggleExtra(extraId) {
    setSelectedExtraIds((current) =>
      current.includes(extraId)
        ? current.filter((idValue) => idValue !== extraId)
        : [...current, extraId],
    )
  }

  function handleAddToCart() {
    addItem({
      product,
      variant: selectedVariant,
      extras: selectedExtras,
      quantity,
    })
  }

  return (
    <div className="space-y-8 pb-8">
      <Link
        className="inline-flex items-center gap-2 text-sm font-medium text-cocoa-600 hover:text-brand-700"
        to="/menu"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2.1} />
        Back to menu
      </Link>

      <section className="grid gap-8 lg:grid-cols-[0.84fr,1.16fr]">
        <div className="space-y-4">
          <div className="overflow-hidden rounded-[2.25rem] border border-white/60 bg-white/72 backdrop-blur-2xl shadow-[0_16px_44px_-34px_rgba(42,29,21,0.18)]">
            <img
              alt={product.name}
              className="h-[19rem] w-full object-cover sm:h-[24rem] lg:h-[28rem]"
              src={selectedImage}
            />
          </div>

          <div className="grid grid-cols-4 gap-3">
            {galleryImages.map((image, index) => (
              <button
                aria-label={`View image ${index + 1} of ${product.name}`}
                className={`overflow-hidden rounded-[1.35rem] border transition ${
                  selectedImage === image
                    ? 'border-brand-300 ring-2 ring-brand-200'
                    : 'border-white/60 hover:border-brand-200'
                }`}
                key={`${image}-${index}`}
                onClick={() => setSelectedImage(image)}
                type="button"
              >
                <img
                  alt={`${product.name} preview ${index + 1}`}
                  className="h-20 w-full object-cover sm:h-24"
                  src={image}
                />
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-[2.25rem] border border-white/60 bg-white/72 p-6 backdrop-blur-2xl shadow-[0_16px_44px_-34px_rgba(42,29,21,0.18)] sm:p-8">
          <div className="flex flex-wrap gap-2">
            <Badge tone="soft">{product.category}</Badge>
            {product.inStock ? <Badge tone="olive">In stock</Badge> : <Badge tone="danger">Out of stock</Badge>}
            {product.featured ? <Badge tone="brand">Featured</Badge> : null}
          </div>

          <h1 className="mt-5 font-display text-4xl leading-tight text-ink-900 sm:text-5xl">
            {product.name}
          </h1>
          <p className="mt-4 text-base leading-8 text-ink-700">{product.description}</p>

          <div className="mt-8 space-y-6">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                Choose a variant
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {product.variants.map((variant) => (
                  <button
                    className={`rounded-[1.5rem] border px-4 py-4 text-left transition ${
                      selectedVariantId === variant.id
                        ? 'border-brand-300 bg-brand-50'
                        : 'border-brand-100 bg-cream-50 hover:border-brand-200'
                    }`}
                    key={variant.id}
                    onClick={() => setSelectedVariantId(variant.id)}
                    type="button"
                  >
                    <p className="font-semibold text-ink-900">{variant.label}</p>
                    <p className="mt-1 text-sm text-cocoa-600">{formatNaira(variant.price)}</p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                Extras
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {product.extras.map((extra) => {
                  const isSelected = selectedExtraIds.includes(extra.id)

                  return (
                    <button
                      className={`rounded-[1.5rem] border px-4 py-4 text-left transition ${
                        isSelected
                          ? 'border-brand-300 bg-brand-50'
                          : 'border-brand-100 bg-cream-50 hover:border-brand-200'
                      }`}
                      key={extra.id}
                      onClick={() => handleToggleExtra(extra.id)}
                      type="button"
                    >
                      <p className="font-semibold text-ink-900">{extra.name}</p>
                      <p className="mt-1 text-sm text-cocoa-600">+ {formatNaira(extra.price)}</p>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-col gap-5 rounded-[1.75rem] bg-cocoa-50/60 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.16em] text-cocoa-500">Quantity</p>
                <div className="mt-3">
                  <QuantitySelector
                    onDecrease={() => setQuantity((current) => Math.max(1, current - 1))}
                    onIncrease={() => setQuantity((current) => current + 1)}
                    quantity={quantity}
                  />
                </div>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-sm uppercase tracking-[0.16em] text-cocoa-500">Live total</p>
                <p className="mt-2 font-display text-4xl text-ink-900">
                  {formatNaira(totalPrice)}
                </p>
              </div>
            </div>

            <Button
              disabled={!product.inStock}
              fullWidth
              onClick={handleAddToCart}
              size="lg"
              variant="primary"
            >
              {product.inStock ? (
                <>
                  <ShoppingCart className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                  Add to cart
                </>
              ) : (
                'Currently unavailable'
              )}
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ProductPage
