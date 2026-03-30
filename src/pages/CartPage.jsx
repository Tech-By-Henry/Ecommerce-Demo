import { Trash2 } from 'lucide-react'
import CartItemCard from '../components/cart/CartItemCard'
import CartSummary from '../components/cart/CartSummary'
import Button from '../components/common/Button'
import EmptyState from '../components/common/EmptyState'
import PageHero from '../components/common/PageHero'
import { useCart } from '../hooks/useCart'

function CartPage() {
  const {
    cartItems,
    itemCount,
    subtotal,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
  } = useCart()

  return (
    <div className="space-y-8 pb-8">
      <PageHero
        description="Review your selections, adjust quantities, and continue when everything looks right."
        eyebrow="Cart"
        title="Your basket is organized and ready"
      />

      {!cartItems.length ? (
        <EmptyState
          actionLabel="Browse the menu"
          actionTo="/menu"
          description="Your cart is empty right now. Explore the menu, customize a product, and the basket will persist here."
          title="Nothing in the cart yet"
        />
      ) : (
        <div className="grid gap-8 xl:grid-cols-[1.35fr,0.65fr]">
          <section className="space-y-5">
            <div className="flex flex-col gap-3 rounded-[1.75rem] border border-white/70 bg-white/85 p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-display text-2xl text-ink-900">
                  {itemCount} item{itemCount > 1 ? 's' : ''} in cart
                </p>
                <p className="mt-1 text-sm text-ink-700">
                  Every item in your basket is listed exactly the way you selected it.
                </p>
              </div>
              <Button onClick={clearCart} variant="ghost">
                <Trash2 className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                Clear cart
              </Button>
            </div>

            {cartItems.map((item) => (
              <CartItemCard
                item={item}
                key={item.cartItemId}
                onDecrease={decreaseQuantity}
                onIncrease={increaseQuantity}
                onRemove={removeItem}
              />
            ))}
          </section>

          <CartSummary itemCount={itemCount} subtotal={subtotal} />
        </div>
      )}
    </div>
  )
}

export default CartPage
