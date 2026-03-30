import { Navigate, Route, Routes } from 'react-router-dom'
import {
  RedirectAuthenticatedAdmin,
  RequireAdminAuth,
  RequireCartItems,
  RequireCheckoutReady,
} from './guards'
import AdminLayout from '../admin/layout/AdminLayout'
import AdminCustomersPage from '../admin/pages/AdminCustomersPage'
import AdminDashboardPage from '../admin/pages/AdminDashboardPage'
import AdminLoginPage from '../admin/pages/AdminLoginPage'
import AdminOrderDetailsPage from '../admin/pages/AdminOrderDetailsPage'
import AdminOrdersPage from '../admin/pages/AdminOrdersPage'
import AdminProductFormPage from '../admin/pages/AdminProductFormPage'
import AdminProductsPage from '../admin/pages/AdminProductsPage'
import AdminSettingsPage from '../admin/pages/AdminSettingsPage'
import AppLayout from '../layout/AppLayout'
import CartPage from '../pages/CartPage'
import CheckoutPage from '../pages/CheckoutPage'
import HomePage from '../pages/HomePage'
import MenuPage from '../pages/MenuPage'
import OrderDetailsPage from '../pages/OrderDetailsPage'
import OrdersPage from '../pages/OrdersPage'
import OrderSuccessPage from '../pages/OrderSuccessPage'
import PaymentPage from '../pages/PaymentPage'
import ProductPage from '../pages/ProductPage'

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route path="menu" element={<MenuPage />} />
        <Route path="product/:id" element={<ProductPage />} />
        <Route path="cart" element={<CartPage />} />
        <Route
          path="checkout"
          element={
            <RequireCartItems>
              <CheckoutPage />
            </RequireCartItems>
          }
        />
        <Route
          path="payment"
          element={
            <RequireCheckoutReady>
              <PaymentPage />
            </RequireCheckoutReady>
          }
        />
        <Route path="order-success/:orderId" element={<OrderSuccessPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="orders/:orderId" element={<OrderDetailsPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>

      <Route
        path="/admin/login"
        element={
          <RedirectAuthenticatedAdmin>
            <AdminLoginPage />
          </RedirectAuthenticatedAdmin>
        }
      />

      <Route
        path="/admin"
        element={
          <RequireAdminAuth>
            <AdminLayout />
          </RequireAdminAuth>
        }
      >
        <Route index element={<AdminDashboardPage />} />
        <Route path="products" element={<AdminProductsPage />} />
        <Route path="products/new" element={<AdminProductFormPage />} />
        <Route path="products/:id/edit" element={<AdminProductFormPage />} />
        <Route path="orders" element={<AdminOrdersPage />} />
        <Route path="orders/:id" element={<AdminOrderDetailsPage />} />
        <Route path="customers" element={<AdminCustomersPage />} />
        <Route path="settings" element={<AdminSettingsPage />} />
        <Route path="*" element={<Navigate replace to="/admin" />} />
      </Route>
    </Routes>
  )
}

export default AppRouter
