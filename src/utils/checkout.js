import { getStoredSettings } from './storage'

export const DELIVERY_FEE = 1800

export const fulfillmentOptions = [
  {
    id: 'delivery',
    label: 'Delivery',
    description: 'Delivered to your address with an estimated arrival window.',
  },
  {
    id: 'pickup',
    label: 'Pickup',
    description: 'Collect from the store with zero delivery fee.',
  },
]

export const paymentMethodOptions = [
  {
    id: 'card',
    label: 'Card',
    description: 'Simulate a secure card payment experience.',
  },
  {
    id: 'bank_transfer',
    label: 'Bank transfer',
    description: 'Show a transfer-style payment confirmation flow.',
  },
  {
    id: 'cash_on_delivery',
    label: 'Cash on delivery',
    description: 'Keep payment pending until the order is delivered.',
  },
]

export function getInitialCheckoutDraft() {
  const deliveryFee = getConfiguredDeliveryFee()

  return {
    fullName: '',
    phone: '',
    email: '',
    address: '',
    fulfillmentMethod: 'delivery',
    paymentMethod: 'card',
    step: 'checkout',
    cartItems: [],
    subtotal: 0,
    deliveryFee,
    total: deliveryFee,
    estimatedWindow: '25 - 35 mins',
    updatedAt: null,
  }
}

export function getConfiguredDeliveryFee() {
  return Number(getStoredSettings().defaultDeliveryFee) || DELIVERY_FEE
}

export function getDeliveryFee(fulfillmentMethod, defaultDeliveryFee = getConfiguredDeliveryFee()) {
  return fulfillmentMethod === 'pickup' ? 0 : defaultDeliveryFee
}

export function getEstimatedWindow(fulfillmentMethod) {
  return fulfillmentMethod === 'pickup'
    ? 'Pickup ready in 15 - 20 mins'
    : 'Estimated delivery in 25 - 35 mins'
}

export function getPaymentMethodLabel(paymentMethod) {
  return (
    paymentMethodOptions.find((option) => option.id === paymentMethod)?.label ??
    'Payment'
  )
}

export function getFulfillmentLabel(fulfillmentMethod) {
  return fulfillmentMethod === 'pickup' ? 'Pickup' : 'Delivery'
}

export function validateCheckoutDraft(draft) {
  const errors = {}

  if (!draft.fullName.trim()) {
    errors.fullName = 'Full name is required.'
  }

  if (!draft.phone.trim()) {
    errors.phone = 'Phone number is required.'
  } else if (!/^[0-9+()\-\s]{10,}$/.test(draft.phone.trim())) {
    errors.phone = 'Enter a valid phone number.'
  }

  if (draft.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(draft.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }

  if (draft.fulfillmentMethod === 'delivery' && !draft.address.trim()) {
    errors.address = 'Delivery address is required for delivery orders.'
  }

  if (!draft.paymentMethod) {
    errors.paymentMethod = 'Choose a payment method.'
  }

  return errors
}

export function isCheckoutValid(draft) {
  return Object.keys(validateCheckoutDraft(draft)).length === 0
}

export function buildCheckoutSnapshot({
  draft,
  cartItems,
  subtotal,
  defaultDeliveryFee = getConfiguredDeliveryFee(),
}) {
  const deliveryFee = getDeliveryFee(draft.fulfillmentMethod, defaultDeliveryFee)
  const total = subtotal + deliveryFee

  return {
    ...draft,
    cartItems: cartItems.map((item) => ({
      ...item,
      extras: item.extras.map((extra) => ({ ...extra })),
      variant: item.variant ? { ...item.variant } : null,
    })),
    subtotal,
    deliveryFee,
    total,
    estimatedWindow: getEstimatedWindow(draft.fulfillmentMethod),
    step: 'payment',
    updatedAt: new Date().toISOString(),
  }
}

export function hasCheckoutPaymentAccess(draft) {
  return Boolean(
    draft &&
      draft.step === 'payment' &&
      Array.isArray(draft.cartItems) &&
      draft.cartItems.length > 0 &&
      isCheckoutValid(draft),
  )
}
