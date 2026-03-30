import { productSeedData } from '../data/products'
import { defaultStoreSettings } from '../data/settings'

const STORAGE_KEYS = {
  products: 'phase2-food-demo-products-v2',
  cart: 'phase1-food-demo-cart',
  checkoutDraft: 'phase2-food-demo-checkout-draft',
  orders: 'phase2-food-demo-orders',
  settings: 'phase3-food-demo-settings',
  adminSession: 'phase3-food-demo-admin-session',
}

function canUseStorage() {
  return typeof window !== 'undefined' && typeof window.localStorage !== 'undefined'
}

function readJson(key, fallback) {
  if (!canUseStorage()) {
    return fallback
  }

  try {
    const raw = window.localStorage.getItem(key)

    if (!raw) {
      return fallback
    }

    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.setItem(key, JSON.stringify(value))
}

function needsProductRefresh(products) {
  return products.some(
    (product) =>
      typeof product.image === 'string' && product.image.startsWith('/products/'),
  )
}

export function seedProductsIfNeeded() {
  const storedProducts = readJson(STORAGE_KEYS.products, null)

  if (storedProducts?.length) {
    if (needsProductRefresh(storedProducts)) {
      writeJson(STORAGE_KEYS.products, productSeedData)
      return productSeedData
    }

    return storedProducts
  }

  writeJson(STORAGE_KEYS.products, productSeedData)
  return productSeedData
}

export function getStoredProducts() {
  return readJson(STORAGE_KEYS.products, productSeedData)
}

export function saveProducts(products) {
  writeJson(STORAGE_KEYS.products, products)
}

export function getStoredCart() {
  return readJson(STORAGE_KEYS.cart, [])
}

export function saveCart(items) {
  writeJson(STORAGE_KEYS.cart, items)
}

export function clearCartStorage() {
  writeJson(STORAGE_KEYS.cart, [])
}

export function getCheckoutDraft() {
  return readJson(STORAGE_KEYS.checkoutDraft, null)
}

export function saveCheckoutDraft(draft) {
  writeJson(STORAGE_KEYS.checkoutDraft, draft)
}

export function clearCheckoutDraft() {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.removeItem(STORAGE_KEYS.checkoutDraft)
}

export function getOrders() {
  return readJson(STORAGE_KEYS.orders, [])
}

export function saveOrders(orders) {
  writeJson(STORAGE_KEYS.orders, orders)
}

export function getStoredSettings() {
  return {
    ...defaultStoreSettings,
    ...readJson(STORAGE_KEYS.settings, {}),
  }
}

export function saveSettings(settings) {
  writeJson(STORAGE_KEYS.settings, settings)
}

export function getAdminSession() {
  return readJson(STORAGE_KEYS.adminSession, null)
}

export function saveAdminSession(session) {
  writeJson(STORAGE_KEYS.adminSession, session)
}

export function clearAdminSession() {
  if (!canUseStorage()) {
    return
  }

  window.localStorage.removeItem(STORAGE_KEYS.adminSession)
}
