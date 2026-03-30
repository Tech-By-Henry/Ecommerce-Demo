import { useCart } from '../../hooks/useCart'

function ToastOutlet() {
  const { toast } = useCart()

  if (!toast) {
    return null
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-50 flex justify-center px-4">
      <div className="pointer-events-auto flex max-w-md items-start gap-3 rounded-[1.75rem] border border-white/70 bg-white/78 px-5 py-4 backdrop-blur-2xl shadow-[0_18px_42px_-30px_rgba(42,29,21,0.28)]">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
          +
        </div>
        <div>
          <p className="text-[0.98rem] font-semibold tracking-[0.03em] text-ink-900">{toast.title}</p>
          <p className="mt-1 text-[0.95rem] leading-7 tracking-[0.02em] text-ink-700">{toast.message}</p>
        </div>
      </div>
    </div>
  )
}

export default ToastOutlet
