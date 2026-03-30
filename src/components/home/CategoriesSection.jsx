import { Link } from 'react-router-dom'
import { categoryMeta, productSeedData } from '../../data/products'
import SectionHeading from '../common/SectionHeading'

const categoryHighlights = {
  pizza: 'Stretchy cheese, premium toppings, and flexible sizes.',
  pastries: 'Fresh sweet and savory bakes for morning or midday cravings.',
  drinks: 'Coffee bar favorites and vibrant house-made coolers.',
}

const categoryImages = {
  pizza: productSeedData.find((product) => product.category === 'pizza')?.image,
  pastries: productSeedData.find((product) => product.category === 'pastries')?.image,
  drinks: productSeedData.find((product) => product.category === 'drinks')?.image,
}

function CategoriesSection() {
  return (
    <section className="space-y-10">
      <SectionHeading
        align="center"
        description="Each category has its own mood, but the whole menu still feels cohesive and premium."
        eyebrow="Browse by category"
        title="Built around the three most-loved cravings"
      />

      <div className="grid gap-6 lg:grid-cols-3">
        {categoryMeta.map((category) => (
          <article
            className="overflow-hidden rounded-[2.2rem] border border-white/60 bg-white/62 p-7 backdrop-blur-2xl shadow-[0_16px_44px_-34px_rgba(42,29,21,0.18)]"
            key={category.id}
          >
            <div className="relative mb-6 h-44 overflow-hidden rounded-[1.8rem]">
              <img
                alt={category.label}
                className="h-full w-full object-cover"
                src={categoryImages[category.id]}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,13,9,0.02),rgba(20,13,9,0.2)_65%,rgba(20,13,9,0.46))]" />
            </div>
            <p className="text-[0.74rem] uppercase tracking-[0.24em] text-brand-600">
              {category.label}
            </p>
            <h3 className="mt-3 font-display text-[2rem] font-semibold text-ink-900">{category.label}</h3>
            <p className="mt-3 text-[1rem] leading-8 tracking-[0.02em] text-ink-700">
              {categoryHighlights[category.id]}
            </p>
            <Link className="mt-6 inline-flex text-[0.92rem] font-semibold uppercase tracking-[0.14em] text-brand-700 hover:text-brand-800" to="/menu">
              Shop {category.label.toLowerCase()} →
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default CategoriesSection
