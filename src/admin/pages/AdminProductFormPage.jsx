import { ArrowLeft } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { createEmptyProductDraft, mapProductToDraft, validateProductDraft } from '../utils/admin'
import { useProducts } from '../../hooks/useProducts'
import AdminPageHeader from '../components/AdminPageHeader'
import ProductForm from '../components/ProductForm'

function AdminProductFormPage() {
  const { id } = useParams()
  const { categories, addProduct, updateProduct, getProductById } = useProducts()
  const product = useMemo(() => (id ? getProductById(id) : null), [getProductById, id])

  if (id && !product) {
    return <Navigate replace to="/admin/products" />
  }

  return (
    <AdminProductEditor
      addProduct={addProduct}
      categories={categories}
      key={product?.id ?? 'new-product'}
      product={product}
      updateProduct={updateProduct}
    />
  )
}

function AdminProductEditor({ product, categories, addProduct, updateProduct }) {
  const navigate = useNavigate()
  const [draft, setDraft] = useState(() =>
    product ? mapProductToDraft(product) : createEmptyProductDraft(),
  )
  const [errors, setErrors] = useState({})

  function handleSubmit(event) {
    event.preventDefault()
    const validationErrors = validateProductDraft(draft)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length) {
      return
    }

    if (product) {
      updateProduct(product.id, draft)
    } else {
      addProduct(draft)
    }

    navigate('/admin/products')
  }

  return (
    <div className="space-y-8 pb-8">
      <Link
        className="inline-flex items-center gap-2 text-sm font-medium text-cocoa-600 hover:text-brand-700"
        to="/admin/products"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={2.1} />
        Back to products
      </Link>

      <AdminPageHeader
        eyebrow={product ? 'Edit product' : 'New product'}
        title={product ? product.name : 'Add a new product'}
      />

      <ProductForm
        categories={categories}
        draft={draft}
        errors={errors}
        onCancel={() => navigate('/admin/products')}
        onChange={setDraft}
        onSubmit={handleSubmit}
        submitLabel={product ? 'Save changes' : 'Create product'}
      />
    </div>
  )
}

export default AdminProductFormPage
