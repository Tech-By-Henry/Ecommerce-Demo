import { useEffect, useReducer, useState } from 'react'
import { buildCartItem, calculateCartTotals, calculateLineTotal } from '../utils/cart'
import { clearCartStorage, getStoredCart, saveCart } from '../utils/storage'
import { CartContext } from './cart-context'

const initialState = {
  items: getStoredCart(),
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(
        (item) => item.cartItemId === action.payload.cartItemId,
      )

      if (!existingItem) {
        return {
          ...state,
          items: [...state.items, action.payload],
        }
      }

      return {
        ...state,
        items: state.items.map((item) =>
          item.cartItemId === action.payload.cartItemId
            ? {
                ...item,
                quantity: item.quantity + action.payload.quantity,
                lineTotal: item.unitPrice * (item.quantity + action.payload.quantity),
              }
            : item,
        ),
      }
    }

    case 'INCREASE_ITEM':
      return {
        ...state,
        items: state.items.map((item) =>
          item.cartItemId === action.payload
            ? {
                ...item,
                quantity: item.quantity + 1,
                lineTotal: item.unitPrice * (item.quantity + 1),
              }
            : item,
        ),
      }

    case 'DECREASE_ITEM':
      return {
        ...state,
        items: state.items
          .map((item) =>
            item.cartItemId === action.payload
              ? {
                  ...item,
                  quantity: item.quantity - 1,
                  lineTotal: item.unitPrice * (item.quantity - 1),
                }
              : item,
          )
          .filter((item) => item.quantity > 0),
      }

    case 'REMOVE_ITEM':
      return {
        ...state,
        items: state.items.filter((item) => item.cartItemId !== action.payload),
      }

    case 'CLEAR_CART':
      return {
        ...state,
        items: [],
      }

    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)
  const [toast, setToast] = useState(null)
  const totals = calculateCartTotals(state.items)

  useEffect(() => {
    saveCart(state.items)
  }, [state.items])

  useEffect(() => {
    if (!toast) {
      return undefined
    }

    const timeoutId = window.setTimeout(() => {
      setToast(null)
    }, 2600)

    return () => window.clearTimeout(timeoutId)
  }, [toast])

  function addItem(config) {
    const item = buildCartItem(config)
    dispatch({ type: 'ADD_ITEM', payload: item })
    setToast({
      title: 'Added to cart',
      message: `${config.quantity} x ${config.product.name} is ready in your basket.`,
    })
  }

  function increaseQuantity(cartItemId) {
    dispatch({ type: 'INCREASE_ITEM', payload: cartItemId })
  }

  function decreaseQuantity(cartItemId) {
    dispatch({ type: 'DECREASE_ITEM', payload: cartItemId })
  }

  function removeItem(cartItemId) {
    dispatch({ type: 'REMOVE_ITEM', payload: cartItemId })
    setToast({
      title: 'Item removed',
      message: 'The selection was removed from your cart.',
    })
  }

  function clearCart(shouldNotify = true) {
    dispatch({ type: 'CLEAR_CART' })
    clearCartStorage()

    if (shouldNotify) {
      setToast({
        title: 'Cart cleared',
        message: 'Your cart is now empty and ready for a fresh order.',
      })
    }
  }

  return (
    <CartContext.Provider
      value={{
        cartItems: state.items.map((item) => ({
          ...item,
          lineTotal: calculateLineTotal(item),
        })),
        itemCount: totals.itemCount,
        subtotal: totals.subtotal,
        toast,
        addItem,
        increaseQuantity,
        decreaseQuantity,
        removeItem,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}
