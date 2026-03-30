import { ArrowRight, Clock3, Plus, ReceiptText, ShoppingBag } from 'lucide-react'
import Button from '../common/Button'
import { formatNaira } from '../../utils/format'

function CartSummary({ itemCount, subtotal }) {
  return (
    <aside className="rounded-[2rem] border border-white/70 bg-cocoa-900 p-6 text-white shadow-[0_24px_80px_-40px_rgba(64,34,21,0.7)]">
      <p className="flex items-center gap-2 text-sm uppercase tracking-[0.16em] text-brand-200">
        <ReceiptText className="h-4 w-4" strokeWidth={2.1} />
        Order Summary
      </p>
      <div className="mt-6 space-y-4">
        <div className="flex items-center justify-between text-sm text-white/70">
          <span className="inline-flex items-center gap-2">
            <ShoppingBag className="h-4 w-4" strokeWidth={2.1} />
            Items
          </span>
          <span>{itemCount}</span>
        </div>
        <div className="flex items-center justify-between text-sm text-white/70">
          <span className="inline-flex items-center gap-2">
            <Clock3 className="h-4 w-4" strokeWidth={2.1} />
            Estimated delivery
          </span>
          <span>25 - 35 mins</span>
        </div>
        <div className="border-t border-white/10 pt-4">
          <div className="flex items-center justify-between">
            <span className="text-sm uppercase tracking-[0.16em] text-brand-200">
              Subtotal
            </span>
            <span className="text-2xl font-semibold text-white">{formatNaira(subtotal)}</span>
          </div>
        </div>
      </div>

      <div className="mt-6 rounded-[1.5rem] bg-white/6 p-4 text-sm leading-6 text-white/75">
        Review your basket and continue when you are ready to place your order.
      </div>

      <div className="mt-6 space-y-3">
        <Button fullWidth size="lg" to="/checkout" variant="primary">
          <ShoppingBag className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
          Proceed to Checkout
          <ArrowRight className="ml-2 h-4.5 w-4.5" strokeWidth={2.1} />
        </Button>
        <Button fullWidth size="lg" to="/menu" variant="secondary">
          <Plus className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
          Add more items
        </Button>
      </div>
    </aside>
  )
}

export default CartSummary
