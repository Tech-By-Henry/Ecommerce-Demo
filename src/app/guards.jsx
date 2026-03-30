import { Navigate, useLocation } from 'react-router-dom'
import { useAdmin } from '../hooks/useAdmin'
import { useCart } from '../hooks/useCart'
import { useCheckout } from '../hooks/useCheckout'
import { hasCheckoutPaymentAccess } from '../utils/checkout'

export function RequireCartItems({ children }) {
  const { cartItems } = useCart()

  if (!cartItems.length) {
    return <Navigate replace to="/cart" />
  }

  return children
}

export function RequireCheckoutReady({ children }) {
  const { checkoutDraft } = useCheckout()

  if (!hasCheckoutPaymentAccess(checkoutDraft)) {
    return <Navigate replace to="/checkout" />
  }

  return children
}

export function RequireAdminAuth({ children }) {
  const location = useLocation()
  const { isAuthenticated } = useAdmin()

  if (!isAuthenticated) {
    return <Navigate replace state={{ from: location }} to="/admin/login" />
  }

  return children
}

export function RedirectAuthenticatedAdmin({ children }) {
  const { isAuthenticated } = useAdmin()

  if (isAuthenticated) {
    return <Navigate replace to="/admin" />
  }

  return children
}
