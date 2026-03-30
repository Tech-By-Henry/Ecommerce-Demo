export function getBasePrice(product) {
  if (product.variants?.length) {
    return Math.min(...product.variants.map((variant) => variant.price))
  }

  return product.basePrice
}

export function sortExtras(extras) {
  return [...extras].sort((left, right) => left.id.localeCompare(right.id))
}

export function buildCartItemId(productId, variantId, extras) {
  const extrasKey = sortExtras(extras)
    .map((extra) => extra.id)
    .join('-')

  return [productId, variantId || 'base', extrasKey || 'no-extras'].join('__')
}

export function buildCartItem({ product, variant, extras = [], quantity = 1 }) {
  const sortedExtras = sortExtras(extras)
  const extrasTotal = sortedExtras.reduce((sum, extra) => sum + extra.price, 0)
  const unitPrice = (variant?.price ?? product.basePrice) + extrasTotal

  return {
    cartItemId: buildCartItemId(product.id, variant?.id, sortedExtras),
    productId: product.id,
    slug: product.slug,
    name: product.name,
    image: product.image,
    quantity,
    variant: variant
      ? {
          id: variant.id,
          name: variant.name,
          label: variant.label,
          price: variant.price,
        }
      : null,
    extras: sortedExtras.map((extra) => ({
      id: extra.id,
      name: extra.name,
      price: extra.price,
    })),
    unitPrice,
    lineTotal: unitPrice * quantity,
  }
}

export function calculateLineTotal(item) {
  return item.unitPrice * item.quantity
}

export function calculateCartTotals(items) {
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = items.reduce((sum, item) => sum + calculateLineTotal(item), 0)

  return {
    itemCount,
    subtotal,
  }
}

export function resolveProductById(products, productIdOrSlug) {
  return products.find(
    (product) => product.id === productIdOrSlug || product.slug === productIdOrSlug,
  )
}
