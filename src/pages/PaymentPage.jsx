import {
  ArrowLeft,
  CalendarClock,
  CircleX,
  CreditCard,
  ShieldCheck,
  UserRound,
} from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import PageHero from '../components/common/PageHero'
import CheckoutSummaryPanel from '../components/checkout/CheckoutSummaryPanel'
import { useCart } from '../hooks/useCart'
import { useCheckout } from '../hooks/useCheckout'
import { useOrders } from '../hooks/useOrders'
import { getFulfillmentLabel, getPaymentMethodLabel } from '../utils/checkout'
import { formatDateTime } from '../utils/format'

function PaymentPage() {
  const navigate = useNavigate()
  const { clearCart } = useCart()
  const { createOrder } = useOrders()
  const { checkoutDraft, clearCheckoutDraft } = useCheckout()
  const [processingMode, setProcessingMode] = useState(null)
  const [failed, setFailed] = useState(false)

  async function simulateSuccess() {
    setFailed(false)
    setProcessingMode('success')
    await new Promise((resolve) => window.setTimeout(resolve, 1100))

    const order = createOrder(checkoutDraft)
    clearCart(false)
    clearCheckoutDraft()
    navigate(`/order-success/${order.id}`)
  }

  async function simulateFailure() {
    setProcessingMode('failure')
    await new Promise((resolve) => window.setTimeout(resolve, 900))
    setProcessingMode(null)
    setFailed(true)
  }

  return (
    <div className="space-y-8 pb-8">
      <PageHero
        description="Review your payment details and complete your order securely."
        eyebrow="Payment"
        title="Complete your payment"
      />

      <div className="grid gap-8 xl:grid-cols-[1.02fr,0.98fr]">
        <section className="space-y-6">
          <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-sm">
            <p className="flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-cocoa-500">
              <CreditCard className="h-4 w-4" strokeWidth={2.1} />
              Transaction summary
            </p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-cocoa-500">
                  <UserRound className="h-3.5 w-3.5" strokeWidth={2.1} />
                  Customer
                </p>
                <p className="mt-2 font-semibold text-ink-900">{checkoutDraft.fullName}</p>
                <p className="text-sm text-ink-700">{checkoutDraft.phone}</p>
              </div>
              <div>
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-cocoa-500">
                  <CreditCard className="h-3.5 w-3.5" strokeWidth={2.1} />
                  Payment method
                </p>
                <p className="mt-2 font-semibold text-ink-900">
                  {getPaymentMethodLabel(checkoutDraft.paymentMethod)}
                </p>
                <p className="text-sm text-ink-700">{getFulfillmentLabel(checkoutDraft.fulfillmentMethod)}</p>
              </div>
              <div>
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-cocoa-500">
                  <CalendarClock className="h-3.5 w-3.5" strokeWidth={2.1} />
                  Reference time
                </p>
                <p className="mt-2 text-ink-900">
                  {formatDateTime(checkoutDraft.updatedAt ?? new Date().toISOString())}
                </p>
              </div>
              <div>
                <p className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-cocoa-500">
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2.1} />
                  Delivery note
                </p>
                <p className="mt-2 text-ink-900">{checkoutDraft.estimatedWindow}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-cocoa-900 p-6 text-white shadow-[0_24px_80px_-40px_rgba(64,34,21,0.7)]">
            <p className="flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-brand-200">
              <ShieldCheck className="h-4 w-4" strokeWidth={2.1} />
              Secure checkout
            </p>
            <h2 className="mt-4 font-display text-3xl">Confirm your payment</h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/75">
              Double-check the details below, then continue to complete your order.
            </p>

            {failed ? (
              <div className="mt-5 rounded-[1.25rem] border border-rose-300/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-100">
                Payment was not completed. Please try again or return to checkout.
              </div>
            ) : null}

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <Button
                className="!bg-white !text-cocoa-900 hover:!bg-brand-50"
                disabled={Boolean(processingMode)}
                onClick={simulateSuccess}
                size="lg"
                variant="primary"
              >
                <ShieldCheck className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                {processingMode === 'success' ? 'Processing payment...' : 'Pay now'}
              </Button>
              <Button
                disabled={Boolean(processingMode)}
                onClick={simulateFailure}
                size="lg"
                variant="secondary"
              >
                <CircleX className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                {processingMode === 'failure' ? 'Updating status...' : 'Mark as failed'}
              </Button>
            </div>

            <div className="mt-3">
              <Button size="lg" to="/checkout" variant="ghost">
                <ArrowLeft className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                Back to checkout
              </Button>
            </div>
          </div>
        </section>

        <CheckoutSummaryPanel
          deliveryFee={checkoutDraft.deliveryFee}
          estimatedWindow={checkoutDraft.estimatedWindow}
          items={checkoutDraft.cartItems}
          subtotal={checkoutDraft.subtotal}
          title="Charge preview"
          total={checkoutDraft.total}
        />
      </div>
    </div>
  )
}

export default PaymentPage
