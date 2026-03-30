import { RotateCcw } from 'lucide-react'
import { useState } from 'react'
import ProductSkeleton from '../components/common/ProductSkeleton'
import EmptyState from '../components/common/EmptyState'
import PageHero from '../components/common/PageHero'
import MenuFilters from '../components/menu/MenuFilters'
import MenuProductCard from '../components/menu/MenuProductCard'
import { useProducts } from '../hooks/useProducts'
import { getBasePrice } from '../utils/cart'

function MenuPage() {
  const { products, categories, loading } = useProducts()
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchValue, setSearchValue] = useState('')
  const [sortValue, setSortValue] = useState('featured')

  const normalizedSearch = searchValue.trim().toLowerCase()

  let filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategory === 'all' || product.category === activeCategory

    const matchesSearch =
      !normalizedSearch ||
      product.name.toLowerCase().includes(normalizedSearch) ||
      product.description.toLowerCase().includes(normalizedSearch) ||
      product.category.toLowerCase().includes(normalizedSearch)

    return matchesCategory && matchesSearch
  })

  if (sortValue === 'price-asc') {
    filteredProducts = [...filteredProducts].sort(
      (left, right) => getBasePrice(left) - getBasePrice(right),
    )
  } else if (sortValue === 'price-desc') {
    filteredProducts = [...filteredProducts].sort(
      (left, right) => getBasePrice(right) - getBasePrice(left),
    )
  } else if (sortValue === 'name') {
    filteredProducts = [...filteredProducts].sort((left, right) =>
      left.name.localeCompare(right.name),
    )
  } else {
    filteredProducts = [...filteredProducts].sort((left, right) => {
      if (left.featured === right.featured) {
        return left.name.localeCompare(right.name)
      }

      return left.featured ? -1 : 1
    })
  }

  return (
    <div className="space-y-8 pb-8">
      <PageHero
        description="Browse pizzas, pastries, and drinks, then filter, search, and pick your favorites."
        eyebrow="Menu"
        title="Fresh picks for every craving"
      />

      <MenuFilters
        activeCategory={activeCategory}
        categories={categories}
        onCategoryChange={setActiveCategory}
        onSearchChange={setSearchValue}
        onSortChange={setSortValue}
        searchValue={searchValue}
        sortValue={sortValue}
      />

      {loading ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, index) => (
            <ProductSkeleton key={index} />
          ))}
        </div>
      ) : filteredProducts.length ? (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {filteredProducts.map((product) => (
            <MenuProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="space-y-6">
          <EmptyState
            description="No items matched your current search and filter combination. Try another category or a broader keyword."
            title="Nothing matched this craving"
          />
          <div className="flex justify-center">
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-brand-500 px-5 text-sm font-medium text-white transition hover:bg-brand-600"
              onClick={() => {
                setActiveCategory('all')
                setSearchValue('')
                setSortValue('featured')
              }}
              type="button"
            >
              <RotateCcw className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
              Reset filters
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default MenuPage
