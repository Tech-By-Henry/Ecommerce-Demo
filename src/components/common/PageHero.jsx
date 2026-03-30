function PageHero({ eyebrow, title, description }) {
  return (
    <section className="relative overflow-hidden rounded-[2.6rem] border border-white/55 bg-[linear-gradient(135deg,rgba(255,247,239,0.82),rgba(255,255,255,0.68))] px-7 py-12 backdrop-blur-2xl shadow-[0_20px_60px_-46px_rgba(42,29,21,0.22)] sm:px-12 sm:py-13">
      <div className="absolute inset-y-0 right-0 hidden w-64 bg-[radial-gradient(circle_at_center,rgba(241,107,22,0.1),transparent_72%)] md:block" />
      <p className="font-display text-[0.78rem] font-semibold uppercase tracking-[0.28em] text-brand-600">
        {eyebrow}
      </p>
      <h1 className="mt-4 max-w-4xl font-display text-[2.45rem] font-semibold leading-[0.98] text-ink-900 sm:text-[3.25rem] lg:text-[3.7rem]">
        {title}
      </h1>
      <p className="mt-5 max-w-3xl text-[1rem] leading-8 tracking-[0.02em] text-ink-700 sm:text-[1.08rem]">
        {description}
      </p>
    </section>
  )
}

export default PageHero
