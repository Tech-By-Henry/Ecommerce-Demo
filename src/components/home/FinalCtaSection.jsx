import Button from '../common/Button'

function FinalCtaSection() {
  return (
    <section className="rounded-[2.8rem] border border-white/55 bg-[linear-gradient(135deg,rgba(255,240,222,0.82),rgba(255,255,255,0.64))] px-7 py-14 text-center backdrop-blur-2xl shadow-[0_16px_44px_-34px_rgba(42,29,21,0.16)] sm:px-12">
      <p className="font-display text-[0.78rem] uppercase tracking-[0.28em] text-brand-600">
        Ready to browse?
      </p>
      <h2 className="mx-auto mt-5 max-w-4xl font-display text-[2.9rem] font-semibold leading-[1.02] text-ink-900 sm:text-[4rem]">
        Your next favorite order is just a few taps away.
      </h2>
      <p className="mx-auto mt-5 max-w-3xl text-[1.08rem] leading-8 tracking-[0.02em] text-ink-700 sm:text-[1.16rem]">
        Start with the menu, customize your picks, and head to checkout when
        everything in your basket looks just right.
      </p>
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button size="lg" to="/menu" variant="primary">
          Start ordering
        </Button>
        <Button size="lg" to="/cart" variant="secondary">
          View cart
        </Button>
      </div>
    </section>
  )
}

export default FinalCtaSection
