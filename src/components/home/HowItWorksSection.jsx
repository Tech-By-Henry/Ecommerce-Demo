import SectionHeading from '../common/SectionHeading'

const steps = [
  {
    title: 'Choose your favorites',
    description: 'Browse the menu, filter by category, and open the products that deserve a closer look.',
  },
  {
    title: 'Customize with confidence',
    description: 'Pick sizes, add extras, and see the total price update live before adding anything to cart.',
  },
  {
    title: 'Review your basket',
    description: 'Adjust quantities, confirm your details, and move smoothly into checkout.',
  },
]

function HowItWorksSection() {
  return (
    <section className="rounded-[2.7rem] border border-white/55 bg-white/56 px-7 py-12 backdrop-blur-2xl shadow-[0_16px_44px_-34px_rgba(42,29,21,0.16)] sm:px-10">
      <SectionHeading
        description="From browsing to checkout, every step is designed to feel fast, clear, and effortless."
        eyebrow="How ordering works"
        title="Simple steps from craving to confirmation"
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {steps.map((step, index) => (
          <div className="rounded-[2rem] bg-cream-50/82 p-7" key={step.title}>
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-500 font-display text-[1rem] font-semibold text-white">
              {index + 1}
            </div>
            <h3 className="mt-6 font-display text-[1.8rem] font-semibold text-ink-900">{step.title}</h3>
            <p className="mt-3 text-[0.98rem] leading-8 tracking-[0.02em] text-ink-700">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default HowItWorksSection
