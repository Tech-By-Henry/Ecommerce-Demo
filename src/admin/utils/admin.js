import { categoryMeta } from '../../data/products'
import { getOrderStatusMeta } from '../../utils/orders'

export const adminNavItems = [
  { to: '/admin', label: 'Dashboard', id: 'dashboard' },
  { to: '/admin/products', label: 'Products', id: 'products' },
  { to: '/admin/orders', label: 'Orders', id: 'orders' },
  { to: '/admin/customers', label: 'Customers', id: 'customers' },
  { to: '/admin/settings', label: 'Settings', id: 'settings' },
]

export const orderStatusOptions = [
  'pending',
  'confirmed',
  'preparing',
  'out_for_delivery',
  'delivered',
  'cancelled',
]

export const paymentStatusOptions = ['all', 'paid', 'pending', 'failed']

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

function buildStableId(prefix, value, fallback) {
  const slug = slugify(value)
  return slug ? `${prefix}-${slug}` : `${prefix}-${fallback}`
}

export function createEmptyProductDraft() {
  return {
    name: '',
    shortDescription: '',
    description: '',
    category: categoryMeta[0]?.id ?? 'pizza',
    image: '',
    basePrice: '',
    featured: false,
    inStock: true,
    variants: [
      {
        id: 'variant-small',
        name: 'small',
        label: 'Small',
        price: '',
      },
    ],
    extras: [],
  }
}

export function mapProductToDraft(product) {
  return {
    name: product.name,
    shortDescription: product.shortDescription,
    description: product.description,
    category: product.category,
    image: product.image,
    basePrice: String(product.basePrice),
    featured: product.featured,
    inStock: product.inStock,
    variants: product.variants.map((variant) => ({
      ...variant,
      price: String(variant.price),
    })),
    extras: product.extras.map((extra) => ({
      ...extra,
      price: String(extra.price),
    })),
  }
}

export function validateProductDraft(draft) {
  const errors = {}

  if (!draft.name.trim()) {
    errors.name = 'Product name is required.'
  }

  if (!draft.shortDescription.trim()) {
    errors.shortDescription = 'Short description is required.'
  }

  if (!draft.description.trim()) {
    errors.description = 'Full description is required.'
  }

  if (!draft.category) {
    errors.category = 'Choose a category.'
  }

  if (!draft.image.trim()) {
    errors.image = 'Image URL is required.'
  }

  if (!draft.variants.length) {
    errors.variants = 'Add at least one variant.'
  } else if (
    draft.variants.some(
      (variant) => !variant.label.trim() || Number.isNaN(Number(variant.price)) || Number(variant.price) <= 0,
    )
  ) {
    errors.variants = 'Every variant needs a label and valid price.'
  }

  if (
    draft.extras.some(
      (extra) =>
        !extra.name.trim() || Number.isNaN(Number(extra.price)) || Number(extra.price) < 0,
    )
  ) {
    errors.extras = 'Every extra needs a name and valid price.'
  }

  return errors
}

export function normalizeProductDraft(draft, existingProduct) {
  const normalizedVariants = draft.variants.map((variant, index) => ({
    id:
      existingProduct?.variants[index]?.id ??
      buildStableId('variant', variant.label || `option-${index + 1}`, index + 1),
    name: slugify(variant.label || `option-${index + 1}`),
    label: variant.label.trim(),
    price: Number(variant.price),
  }))

  const normalizedExtras = draft.extras.map((extra, index) => ({
    id:
      existingProduct?.extras[index]?.id ??
      buildStableId('extra', extra.name || `extra-${index + 1}`, index + 1),
    name: extra.name.trim(),
    price: Number(extra.price),
  }))

  const minimumVariantPrice = Math.min(...normalizedVariants.map((variant) => variant.price))

  return {
    id:
      existingProduct?.id ??
      buildStableId(draft.category || 'product', draft.name || 'item', Date.now()),
    slug:
      existingProduct?.slug ??
      slugify(draft.name || `item-${Date.now()}`),
    name: draft.name.trim(),
    shortDescription: draft.shortDescription.trim(),
    description: draft.description.trim(),
    category: draft.category,
    image: draft.image.trim(),
    featured: Boolean(draft.featured),
    inStock: Boolean(draft.inStock),
    basePrice: Number(draft.basePrice || minimumVariantPrice || 0),
    tags: existingProduct?.tags ?? [],
    variants: normalizedVariants,
    extras: normalizedExtras,
  }
}

export function buildDashboardMetrics(products, orders) {
  const nonCancelledOrders = orders.filter((order) => order.orderStatus !== 'cancelled')
  const paidOrders = orders.filter((order) => order.paymentStatus === 'paid')
  const customerMap = new Map()

  orders.forEach((order) => {
    const customerKey =
      order.email?.trim().toLowerCase() || `${order.customerName}-${order.phone}`.toLowerCase()
    const current = customerMap.get(customerKey) ?? 0
    customerMap.set(customerKey, current + 1)
  })

  const now = new Date()
  const revenueTrend = Array.from({ length: 6 }).map((_, offset) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (5 - offset), 1)
    const key = `${date.getFullYear()}-${date.getMonth()}`
    const total = paidOrders
      .filter((order) => {
        const createdAt = new Date(order.createdAt)
        return `${createdAt.getFullYear()}-${createdAt.getMonth()}` === key
      })
      .reduce((sum, order) => sum + order.total, 0)

    return {
      label: date.toLocaleString('en-NG', { month: 'short' }),
      value: total,
    }
  })

  const statusBreakdown = orderStatusOptions.map((status) => ({
    status,
    label: getOrderStatusMeta(status).label,
    value: orders.filter((order) => order.orderStatus === status).length,
  }))

  const categoryBreakdown = categoryMeta.map((category) => ({
    label: category.label,
    value: products.filter((product) => product.category === category.id).length,
  }))

  return {
    totalProducts: products.length,
    totalOrders: orders.length,
    pendingOrders: orders.filter((order) =>
      ['pending', 'confirmed', 'preparing', 'out_for_delivery'].includes(order.orderStatus),
    ).length,
    deliveredOrders: orders.filter((order) => order.orderStatus === 'delivered').length,
    totalRevenue: nonCancelledOrders.reduce((sum, order) => sum + order.total, 0),
    totalCustomers: customerMap.size,
    recentOrders: [...orders]
      .sort((left, right) => new Date(right.createdAt) - new Date(left.createdAt))
      .slice(0, 5),
    featuredProducts: products.filter((product) => product.featured).slice(0, 5),
    outOfStockProducts: products.filter((product) => !product.inStock).slice(0, 5),
    revenueTrend,
    statusBreakdown,
    categoryBreakdown,
  }
}

export function buildCustomerSummaries(orders) {
  const grouped = new Map()

  orders.forEach((order) => {
    const key =
      order.email?.trim().toLowerCase() || `${order.customerName}-${order.phone}`.toLowerCase()
    const current = grouped.get(key) ?? {
      id: key,
      name: order.customerName,
      phone: order.phone,
      email: order.email,
      orderCount: 0,
      totalSpent: 0,
      recentOrderDate: order.createdAt,
      recentOrderId: order.id,
    }

    current.orderCount += 1
    current.totalSpent += order.total

    if (new Date(order.createdAt) > new Date(current.recentOrderDate)) {
      current.recentOrderDate = order.createdAt
      current.recentOrderId = order.id
    }

    grouped.set(key, current)
  })

  return [...grouped.values()].sort(
    (left, right) => new Date(right.recentOrderDate) - new Date(left.recentOrderDate),
  )
}
