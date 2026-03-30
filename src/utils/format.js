import { getStoredSettings } from './storage'

export function formatNaira(value) {
  const settings = getStoredSettings()

  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: settings.currencyCode || 'NGN',
    maximumFractionDigits: 0,
  }).format(value)
}

export function formatDateTime(value) {
  return new Intl.DateTimeFormat('en-NG', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(value))
}
