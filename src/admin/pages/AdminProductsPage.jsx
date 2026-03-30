import {
  Eye,
  Package,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../../components/common/Button'
import EmptyState from '../../components/common/EmptyState'
import { useProducts } from '../../hooks/useProducts'
import { formatNaira } from '../../utils/format'
import AdminPageHeader from '../components/AdminPageHeader'
import AdminShellCard from '../components/AdminShellCard'
import ConfirmDialog from '../components/ConfirmDialog'

function AdminProductsPage() {
  const {
    products,
    categories,
    deleteProduct,
    toggleProductStock,
    toggleProductFeatured,
  } = useProducts()
  const [searchValue, setSearchValue] = useState('')
  const [categoryValue, setCategoryValue] = useState('all')
  const [stockValue, setStockValue] = useState('all')
  const [featuredValue, setFeaturedValue] = useState('all')
  const [pendingDelete, setPendingDelete] = useState(null)

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchValue.trim().toLowerCase()

    return products.filter((product) => {
      const matchesSearch =
        !normalizedSearch ||
        product.name.toLowerCase().includes(normalizedSearch) ||
        product.shortDescription.toLowerCase().includes(normalizedSearch)
      const matchesCategory =
        categoryValue === 'all' || product.category === categoryValue
      const matchesStock =
        stockValue === 'all' ||
        (stockValue === 'in-stock' ? product.inStock : !product.inStock)
      const matchesFeatured =
        featuredValue === 'all' ||
        (featuredValue === 'featured' ? product.featured : !product.featured)

      return matchesSearch && matchesCategory && matchesStock && matchesFeatured
    })
  }, [categoryValue, featuredValue, products, searchValue, stockValue])

  function confirmDelete() {
    if (!pendingDelete) {
      return
    }

    deleteProduct(pendingDelete.id)
    setPendingDelete(null)
  }

  return (
    <div className="space-y-8 pb-8">
      <AdminPageHeader
        action={
          <Button to="/admin/products/new" variant="primary">
            <Plus className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
            New product
          </Button>
        }
        eyebrow="Products"
        title="Product management"
      />

      <AdminShellCard
        title="Catalog controls"
      >
        <div className="grid gap-4 xl:grid-cols-[1.5fr,1fr,1fr,1fr]">
          <label className="space-y-2">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
              Search
            </span>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-400" strokeWidth={2.1} />
              <input
                className="w-full rounded-[1.15rem] border border-brand-100 bg-cream-50 py-3 pl-11 pr-4 text-sm text-ink-900"
                onChange={(event) => setSearchValue(event.target.value)}
                placeholder="Search products"
                value={searchValue}
              />
            </div>
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
              Category
            </span>
            <select
              className="w-full rounded-[1.15rem] border border-brand-100 bg-cream-50 px-4 py-3 text-sm text-ink-900"
              onChange={(event) => setCategoryValue(event.target.value)}
              value={categoryValue}
            >
              <option value="all">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.label}
                </option>
              ))}
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
              Stock
            </span>
            <select
              className="w-full rounded-[1.15rem] border border-brand-100 bg-cream-50 px-4 py-3 text-sm text-ink-900"
              onChange={(event) => setStockValue(event.target.value)}
              value={stockValue}
            >
              <option value="all">All stock states</option>
              <option value="in-stock">In stock</option>
              <option value="out-of-stock">Out of stock</option>
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
              Featured
            </span>
            <select
              className="w-full rounded-[1.15rem] border border-brand-100 bg-cream-50 px-4 py-3 text-sm text-ink-900"
              onChange={(event) => setFeaturedValue(event.target.value)}
              value={featuredValue}
            >
              <option value="all">All products</option>
              <option value="featured">Featured only</option>
              <option value="standard">Not featured</option>
            </select>
          </label>
        </div>
      </AdminShellCard>

      {filteredProducts.length ? (
        <div className="grid gap-5 xl:grid-cols-2">
          {filteredProducts.map((product) => (
            <AdminShellCard key={product.id}>
              <div className="flex flex-col gap-5 sm:flex-row">
                <img
                  alt={product.name}
                  className="h-48 w-full rounded-[1.6rem] object-cover sm:h-auto sm:w-44"
                  src={product.image}
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-brand-600">
                        {product.category}
                      </p>
                      <h2 className="mt-2 font-display text-[1.8rem] text-ink-900">
                        {product.name}
                      </h2>
                    </div>
                    <div className="rounded-[1.15rem] border border-brand-100 bg-brand-50/80 px-3.5 py-3 text-right">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-cocoa-500">
                        Starting price
                      </p>
                      <p className="mt-1 font-semibold text-ink-900">
                        {formatNaira(product.basePrice)}
                      </p>
                    </div>
                  </div>

                  <p className="mt-3 text-[0.96rem] leading-7 text-ink-700">
                    {product.shortDescription}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] ${
                      product.inStock
                        ? 'bg-olive-100 text-olive-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}>
                      {product.inStock ? 'In stock' : 'Out of stock'}
                    </span>
                    {product.featured ? (
                      <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700">
                        Featured
                      </span>
                    ) : null}
                    <span className="rounded-full bg-cocoa-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cocoa-700">
                      {product.variants.length} variants
                    </span>
                    <span className="rounded-full bg-cocoa-100 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-cocoa-700">
                      {product.extras.length} extras
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <Link
                      className="inline-flex items-center rounded-full bg-cocoa-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-cocoa-800"
                      to={`/admin/products/${product.id}/edit`}
                    >
                      <Pencil className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                      Edit
                    </Link>
                    <button
                      className="inline-flex items-center rounded-full border border-brand-100 bg-white px-4 py-3 text-sm font-medium text-ink-900 transition hover:border-brand-200 hover:bg-brand-50"
                      onClick={() => toggleProductStock(product.id)}
                      type="button"
                    >
                      <Package className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                      {product.inStock ? 'Mark out of stock' : 'Mark in stock'}
                    </button>
                    <button
                      className="inline-flex items-center rounded-full border border-brand-100 bg-white px-4 py-3 text-sm font-medium text-ink-900 transition hover:border-brand-200 hover:bg-brand-50"
                      onClick={() => toggleProductFeatured(product.id)}
                      type="button"
                    >
                      <Sparkles className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                      {product.featured ? 'Remove featured' : 'Feature product'}
                    </button>
                    <Link
                      className="inline-flex items-center rounded-full border border-brand-100 bg-white px-4 py-3 text-sm font-medium text-ink-900 transition hover:border-brand-200 hover:bg-brand-50"
                      to={`/product/${product.slug}`}
                    >
                      <Eye className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                      Preview
                    </Link>
                    <button
                      className="inline-flex items-center rounded-full border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700 transition hover:bg-rose-100"
                      onClick={() => setPendingDelete(product)}
                      type="button"
                    >
                      <Trash2 className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </AdminShellCard>
          ))}
        </div>
      ) : (
        <EmptyState
          actionLabel="Create a product"
          actionTo="/admin/products/new"
          description="No products matched the current filters. Try broadening the search or add a new menu item."
          title="No products found"
        />
      )}

      <ConfirmDialog
        cancelLabel="Keep product"
        confirmLabel="Delete product"
        description={
          pendingDelete
            ? `${pendingDelete.name} will be removed from the storefront and admin catalog.`
            : ''
        }
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
        open={Boolean(pendingDelete)}
        title="Delete this product?"
      />
    </div>
  )
}

export default AdminProductsPage
