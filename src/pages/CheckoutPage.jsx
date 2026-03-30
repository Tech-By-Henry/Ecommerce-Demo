import {
  ArrowLeft,
  ArrowRight,
  Bike,
  CreditCard,
  HandCoins,
  Landmark,
  Mail,
  MapPinHouse,
  Phone,
  Store,
  UserRound,
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import Button from '../components/common/Button'
import PageHero from '../components/common/PageHero'
import CheckoutChoiceCard from '../components/checkout/CheckoutChoiceCard'
import CheckoutField from '../components/checkout/CheckoutField'
import CheckoutSummaryPanel from '../components/checkout/CheckoutSummaryPanel'
import { useCart } from '../hooks/useCart'
import { useCheckout } from '../hooks/useCheckout'
import { useSettings } from '../hooks/useSettings'
import {
  buildCheckoutSnapshot,
  fulfillmentOptions,
  getDeliveryFee,
  getEstimatedWindow,
  isCheckoutValid,
  paymentMethodOptions,
  validateCheckoutDraft,
} from '../utils/checkout'

const fulfillmentIcons = {
  delivery: Bike,
  pickup: Store,
}

const paymentMethodIcons = {
  card: CreditCard,
  bank_transfer: Landmark,
  cash_on_delivery: HandCoins,
}

function CheckoutPage() {
  const navigate = useNavigate()
  const { cartItems, subtotal } = useCart()
  const { checkoutDraft, updateCheckoutDraft, replaceCheckoutDraft } = useCheckout()
  const { settings } = useSettings()

  const deliveryFee = getDeliveryFee(
    checkoutDraft.fulfillmentMethod,
    settings.defaultDeliveryFee,
  )
  const total = subtotal + deliveryFee
  const errors = validateCheckoutDraft(checkoutDraft)
  const canContinue = cartItems.length > 0 && isCheckoutValid(checkoutDraft)

  function handleContinue() {
    if (!canContinue) {
      return
    }

    const snapshot = buildCheckoutSnapshot({
      draft: checkoutDraft,
      cartItems,
      subtotal,
      defaultDeliveryFee: settings.defaultDeliveryFee,
    })

    replaceCheckoutDraft(snapshot)
    navigate('/payment')
  }

  return (
    <div className="space-y-8 pb-8">
      <PageHero
        description="Enter your details, choose delivery or pickup, and review everything before payment."
        eyebrow="Checkout"
        title="Almost there"
      />

      <div className="grid gap-8 xl:grid-cols-[1.1fr,0.9fr]">
        <section className="space-y-6">
          <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-sm">
            <h2 className="flex items-center gap-3 font-display text-3xl text-ink-900">
              <UserRound className="h-6 w-6 text-brand-600" strokeWidth={2.1} />
              Customer information
            </h2>
            <p className="mt-2 text-sm leading-6 text-ink-700">
              We’ll use these details to prepare and send your order.
            </p>

            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <CheckoutField
                error={errors.fullName}
                icon={UserRound}
                label="Full name"
                name="fullName"
                onChange={(event) =>
                  updateCheckoutDraft({ fullName: event.target.value })
                }
                placeholder="e.g. Adaeze Okafor"
                value={checkoutDraft.fullName}
              />
              <CheckoutField
                error={errors.phone}
                icon={Phone}
                label="Phone number"
                name="phone"
                onChange={(event) => updateCheckoutDraft({ phone: event.target.value })}
                placeholder="e.g. 0803 123 4567"
                value={checkoutDraft.phone}
              />
              <div className="sm:col-span-2">
                <CheckoutField
                  error={errors.email}
                  icon={Mail}
                  label="Email address"
                  name="email"
                  onChange={(event) => updateCheckoutDraft({ email: event.target.value })}
                  optional
                  placeholder="e.g. hello@example.com"
                  type="email"
                  value={checkoutDraft.email}
                />
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-sm">
            <h2 className="flex items-center gap-3 font-display text-3xl text-ink-900">
              <Bike className="h-6 w-6 text-brand-600" strokeWidth={2.1} />
              Fulfillment
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {fulfillmentOptions.map((option) => (
                <CheckoutChoiceCard
                  checked={checkoutDraft.fulfillmentMethod === option.id}
                  description={option.description}
                  icon={fulfillmentIcons[option.id]}
                  key={option.id}
                  name="fulfillmentMethod"
                  onChange={(value) => updateCheckoutDraft({ fulfillmentMethod: value })}
                  title={option.label}
                  value={option.id}
                />
              ))}
            </div>

            {checkoutDraft.fulfillmentMethod === 'delivery' ? (
              <div className="mt-6">
                <CheckoutField
                  as="textarea"
                  error={errors.address}
                  icon={MapPinHouse}
                  label="Delivery address"
                  name="address"
                  onChange={(event) => updateCheckoutDraft({ address: event.target.value })}
                  placeholder="House number, street, area, and any rider note"
                  value={checkoutDraft.address}
                />
              </div>
            ) : (
              <div className="mt-6 rounded-[1.25rem] bg-brand-50 px-4 py-3 text-sm text-brand-700">
                Pickup selected. Delivery fee has been removed from the total.
              </div>
            )}
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-sm">
            <h2 className="flex items-center gap-3 font-display text-3xl text-ink-900">
              <CreditCard className="h-6 w-6 text-brand-600" strokeWidth={2.1} />
              Payment method
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {paymentMethodOptions.map((option) => (
                <CheckoutChoiceCard
                  checked={checkoutDraft.paymentMethod === option.id}
                  description={option.description}
                  icon={paymentMethodIcons[option.id]}
                  key={option.id}
                  name="paymentMethod"
                  onChange={(value) => updateCheckoutDraft({ paymentMethod: value })}
                  title={option.label}
                  value={option.id}
                />
              ))}
            </div>
            {errors.paymentMethod ? (
              <p className="mt-3 text-sm text-rose-600">{errors.paymentMethod}</p>
            ) : null}
          </div>
        </section>

        <CheckoutSummaryPanel
          deliveryFee={deliveryFee}
          estimatedWindow={getEstimatedWindow(checkoutDraft.fulfillmentMethod)}
          items={cartItems}
          subtotal={subtotal}
          total={total}
          footer={
            <div className="space-y-3">
              <Button
                disabled={!canContinue}
                fullWidth
                onClick={handleContinue}
                size="lg"
                variant="primary"
              >
                <span className="inline-flex items-center">
                  Continue to payment
                  <ArrowRight className="ml-2 h-4.5 w-4.5" strokeWidth={2.1} />
                </span>
              </Button>
              <Button fullWidth size="lg" to="/cart" variant="secondary">
                <ArrowLeft className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                Back to cart
              </Button>
            </div>
          }
        />
      </div>
    </div>
  )
}

export default CheckoutPage
