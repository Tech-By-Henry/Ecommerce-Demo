import { useNavigate } from 'react-router-dom'
import { useCart } from '../../hooks/useCart'
import { useProducts } from '../../hooks/useProducts'
import ProductCard from '../common/ProductCard'
import ProductSkeleton from '../common/ProductSkeleton'
import SectionHeading from '../common/SectionHeading'

function FeaturedSection() {
  const navigate = useNavigate()
  const { featuredProducts, loading } = useProducts()
  const { addItem } = useCart()

  function handleQuickAdd(product) {
    if (product.variants?.length || product.extras?.length) {
      navigate(`/product/${product.slug}`)
      return
    }

    addItem({ product, quantity: 1 })
  }

  return (
    <section className="space-y-10" id="featured">
      <SectionHeading
        description="High-conviction picks that make the menu feel real right away."
        eyebrow="Best sellers"
        title="Featured for first impressions"
      />

      <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
        {loading
          ? Array.from({ length: 3 }).map((_, index) => <ProductSkeleton key={index} />)
          : featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                onQuickAdd={handleQuickAdd}
                product={product}
              />
            ))}
      </div>
    </section>
  )
}

export default FeaturedSection
