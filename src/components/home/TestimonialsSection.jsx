import SectionHeading from '../common/SectionHeading'

const testimonials = [
  {
    name: 'Amina R.',
    role: 'Weekend customer',
    quote:
      'The menu feels premium and easy to trust. I knew exactly what to order in under two minutes.',
  },
  {
    name: 'Tobi K.',
    role: 'Office lunch coordinator',
    quote:
      'The pastry packs and pizza sizing make group ordering feel straightforward instead of chaotic.',
  },
  {
    name: 'Femi A.',
    role: 'Coffee and pastry regular',
    quote:
      'Everything looks polished, easy to trust, and simple to order without second guessing.',
  },
]

function TestimonialsSection() {
  return (
    <section className="space-y-8">
      <SectionHeading
        align="center"
        description="Loved for the comforting flavors, smooth ordering flow, and reliable delivery feel."
        eyebrow="Social proof"
        title="What customers are saying"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article
            className="rounded-[2.2rem] border border-white/60 bg-white/60 p-7 backdrop-blur-2xl shadow-[0_16px_44px_-34px_rgba(42,29,21,0.18)]"
            key={testimonial.name}
          >
            <p className="text-[1.1rem] leading-9 tracking-[0.02em] text-ink-800">“{testimonial.quote}”</p>
            <div className="mt-6">
              <p className="text-[1rem] font-semibold tracking-[0.03em] text-ink-900">{testimonial.name}</p>
              <p className="text-[0.9rem] uppercase tracking-[0.14em] text-cocoa-500">{testimonial.role}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default TestimonialsSection
