import {
  getFulfillmentLabel,
  getPaymentMethodLabel,
  getEstimatedWindow,
} from './checkout'

export const orderStatusSteps = [
  'pending',
  'confirmed',
  'preparing',
  'out_for_delivery',
  'delivered',
]

export function generateOrderId() {
  const stamp = Date.now().toString(36).toUpperCase()
  const random = Math.random().toString(36).slice(2, 6).toUpperCase()

  return `FF-${stamp}-${random}`
}

export function getOrderStatusMeta(status) {
  const map = {
    pending: { label: 'Pending', tone: 'cocoa' },
    confirmed: { label: 'Confirmed', tone: 'brand' },
    preparing: { label: 'Preparing', tone: 'brand' },
    out_for_delivery: { label: 'Out for delivery', tone: 'olive' },
    delivered: { label: 'Delivered', tone: 'olive' },
    cancelled: { label: 'Cancelled', tone: 'danger' },
  }

  return map[status] ?? map.pending
}

export function getPaymentStatusMeta(status) {
  const map = {
    paid: { label: 'Paid', tone: 'olive' },
    pending: { label: 'Pending', tone: 'cocoa' },
    failed: { label: 'Failed', tone: 'danger' },
  }

  return map[status] ?? map.pending
}

export function createOrderFromCheckout(checkoutDraft, settings) {
  const paymentStatus =
    checkoutDraft.paymentMethod === 'cash_on_delivery' ? 'pending' : 'paid'

  return {
    id: generateOrderId(),
    customerName: checkoutDraft.fullName.trim(),
    phone: checkoutDraft.phone.trim(),
    email: checkoutDraft.email.trim(),
    fulfillmentMethod: checkoutDraft.fulfillmentMethod,
    fulfillmentLabel: getFulfillmentLabel(checkoutDraft.fulfillmentMethod),
    address:
      checkoutDraft.fulfillmentMethod === 'pickup'
        ? ''
        : checkoutDraft.address.trim(),
    items: checkoutDraft.cartItems.map((item) => ({
      ...item,
      extras: item.extras.map((extra) => ({ ...extra })),
      variant: item.variant ? { ...item.variant } : null,
    })),
    subtotal: checkoutDraft.subtotal,
    deliveryFee: checkoutDraft.deliveryFee,
    total: checkoutDraft.total,
    paymentMethod: checkoutDraft.paymentMethod,
    paymentMethodLabel: getPaymentMethodLabel(checkoutDraft.paymentMethod),
    paymentStatus,
    orderStatus: 'confirmed',
    createdAt: new Date().toISOString(),
    estimatedWindow: getEstimatedWindow(checkoutDraft.fulfillmentMethod),
    storeName: settings.storeName,
    storeAddress: settings.businessAddress,
    note:
      checkoutDraft.fulfillmentMethod === 'pickup'
        ? `Pickup from ${settings.storeName}, ${settings.businessAddress}.`
        : 'Please keep your phone close for rider coordination.',
  }
}

export function summarizeOrderItems(items) {
  return items
    .slice(0, 3)
    .map((item) => `${item.quantity}x ${item.name}`)
    .join(', ')
}
