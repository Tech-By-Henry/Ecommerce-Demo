import { useEffect, useState } from 'react'
import { createOrderFromCheckout } from '../utils/orders'
import { getOrders, saveOrders } from '../utils/storage'
import { useSettings } from '../hooks/useSettings'
import { OrderContext } from './order-context'

export function OrderProvider({ children }) {
  const { settings } = useSettings()
  const [orders, setOrders] = useState(() => getOrders())

  useEffect(() => {
    saveOrders(orders)
  }, [orders])

  function createOrder(checkoutDraft) {
    const order = createOrderFromCheckout(checkoutDraft, settings)
    setOrders((current) => [order, ...current])
    return order
  }

  function getOrderById(orderId) {
    return orders.find((order) => order.id === orderId)
  }

  function updateOrderStatus(orderId, status) {
    let updatedOrder = null

    setOrders((current) =>
      current.map((order) => {
        if (order.id !== orderId) {
          return order
        }

        updatedOrder = {
          ...order,
          orderStatus: status,
        }

        return updatedOrder
      }),
    )

    return updatedOrder
  }

  return (
    <OrderContext.Provider
      value={{
        orders,
        createOrder,
        getOrderById,
        updateOrderStatus,
      }}
    >
      {children}
    </OrderContext.Provider>
  )
}
