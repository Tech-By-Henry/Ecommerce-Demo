import { useEffect, useMemo, useState } from 'react'
import { categoryMeta } from '../data/products'
import { normalizeProductDraft } from '../admin/utils/admin'
import { saveProducts, seedProductsIfNeeded } from '../utils/storage'
import { ProductContext } from './product-context'

export function ProductProvider({ children }) {
  const [products, setProducts] = useState(() => seedProductsIfNeeded())

  useEffect(() => {
    saveProducts(products)
  }, [products])

  const featuredProducts = useMemo(
    () => products.filter((product) => product.featured),
    [products],
  )

  function addProduct(productDraft) {
    const nextProduct = normalizeProductDraft(productDraft)
    setProducts((current) => [nextProduct, ...current])
    return nextProduct
  }

  function updateProduct(productId, productDraft) {
    let updatedProduct = null

    setProducts((current) =>
      current.map((product) => {
        if (product.id !== productId) {
          return product
        }

        updatedProduct = normalizeProductDraft(productDraft, product)
        return updatedProduct
      }),
    )

    return updatedProduct
  }

  function deleteProduct(productId) {
    setProducts((current) => current.filter((product) => product.id !== productId))
  }

  function toggleProductStock(productId) {
    setProducts((current) =>
      current.map((product) =>
        product.id === productId
          ? { ...product, inStock: !product.inStock }
          : product,
      ),
    )
  }

  function toggleProductFeatured(productId) {
    setProducts((current) =>
      current.map((product) =>
        product.id === productId
          ? { ...product, featured: !product.featured }
          : product,
      ),
    )
  }

  function getProductById(productId) {
    return products.find((product) => product.id === productId)
  }

  return (
    <ProductContext.Provider
      value={{
        products,
        featuredProducts,
        categories: categoryMeta,
        loading: false,
        addProduct,
        updateProduct,
        deleteProduct,
        toggleProductStock,
        toggleProductFeatured,
        getProductById,
      }}
    >
      {children}
    </ProductContext.Provider>
  )
}
