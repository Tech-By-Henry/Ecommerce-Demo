import { AdminProvider } from '../context/AdminContext'
import { CheckoutProvider } from '../context/CheckoutContext'
import { CartProvider } from '../context/CartContext'
import { OrderProvider } from '../context/OrderContext'
import { ProductProvider } from '../context/ProductContext'
import { SettingsProvider } from '../context/SettingsContext'

function AppProviders({ children }) {
  return (
    <SettingsProvider>
      <AdminProvider>
        <ProductProvider>
          <OrderProvider>
            <CheckoutProvider>
              <CartProvider>{children}</CartProvider>
            </CheckoutProvider>
          </OrderProvider>
        </ProductProvider>
      </AdminProvider>
    </SettingsProvider>
  )
}

export default AppProviders
