import { ImagePlus, Plus, Sparkles, Trash2 } from 'lucide-react'
import Button from '../../components/common/Button'

function fieldInputClass(hasError) {
  return `w-full rounded-[1.1rem] border bg-cream-50 px-4 py-3 text-sm text-ink-900 placeholder:text-cocoa-400 ${
    hasError ? 'border-rose-300' : 'border-brand-100'
  }`
}

function ProductForm({
  draft,
  errors,
  categories,
  onSubmit,
  onChange,
  onCancel,
  submitLabel,
}) {
  function updateField(name, value) {
    onChange({
      ...draft,
      [name]: value,
    })
  }

  function updateVariant(index, field, value) {
    onChange({
      ...draft,
      variants: draft.variants.map((variant, variantIndex) =>
        variantIndex === index ? { ...variant, [field]: value } : variant,
      ),
    })
  }

  function addVariant() {
    onChange({
      ...draft,
      variants: [
        ...draft.variants,
        {
          id: `variant-temp-${Date.now()}`,
          name: '',
          label: '',
          price: '',
        },
      ],
    })
  }

  function removeVariant(index) {
    onChange({
      ...draft,
      variants: draft.variants.filter((_, variantIndex) => variantIndex !== index),
    })
  }

  function updateExtra(index, field, value) {
    onChange({
      ...draft,
      extras: draft.extras.map((extra, extraIndex) =>
        extraIndex === index ? { ...extra, [field]: value } : extra,
      ),
    })
  }

  function addExtra() {
    onChange({
      ...draft,
      extras: [
        ...draft.extras,
        {
          id: `extra-temp-${Date.now()}`,
          name: '',
          price: '',
        },
      ],
    })
  }

  function removeExtra(index) {
    onChange({
      ...draft,
      extras: draft.extras.filter((_, extraIndex) => extraIndex !== index),
    })
  }

  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      <section className="grid gap-6 xl:grid-cols-[1.12fr,0.88fr]">
        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/70 bg-white/92 p-6 shadow-sm">
            <div className="grid gap-5">
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Product name
                </span>
                <input
                  className={fieldInputClass(Boolean(errors.name))}
                  onChange={(event) => updateField('name', event.target.value)}
                  placeholder="e.g. Smoked Chicken Alfredo"
                  value={draft.name}
                />
                {errors.name ? <p className="text-sm text-rose-600">{errors.name}</p> : null}
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Short description
                </span>
                <input
                  className={fieldInputClass(Boolean(errors.shortDescription))}
                  onChange={(event) =>
                    updateField('shortDescription', event.target.value)
                  }
                  placeholder="Short card copy for the menu and hero areas"
                  value={draft.shortDescription}
                />
                {errors.shortDescription ? (
                  <p className="text-sm text-rose-600">{errors.shortDescription}</p>
                ) : null}
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Full description
                </span>
                <textarea
                  className={fieldInputClass(Boolean(errors.description))}
                  onChange={(event) => updateField('description', event.target.value)}
                  placeholder="Tell the customer what makes this product stand out"
                  rows={5}
                  value={draft.description}
                />
                {errors.description ? (
                  <p className="text-sm text-rose-600">{errors.description}</p>
                ) : null}
              </label>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/92 p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-[1.75rem] text-ink-900">Variants</h2>
                <p className="mt-2 text-sm leading-7 text-ink-700">
                  Add the purchase options customers can choose from.
                </p>
              </div>
              <Button onClick={addVariant} type="button" variant="secondary">
                <Plus className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                Add variant
              </Button>
            </div>

            <div className="mt-5 space-y-4">
              {draft.variants.map((variant, index) => (
                <div
                  className="grid gap-3 rounded-[1.35rem] border border-brand-100 bg-cream-50/70 p-4 sm:grid-cols-[1fr,160px,auto]"
                  key={variant.id}
                >
                  <input
                    className={fieldInputClass(false)}
                    onChange={(event) => updateVariant(index, 'label', event.target.value)}
                    placeholder="Variant label"
                    value={variant.label}
                  />
                  <input
                    className={fieldInputClass(false)}
                    min="0"
                    onChange={(event) => updateVariant(index, 'price', event.target.value)}
                    placeholder="Price"
                    type="number"
                    value={variant.price}
                  />
                  <button
                    className="inline-flex h-12 items-center justify-center rounded-full border border-brand-100 bg-white px-4 text-sm font-medium text-rose-600 transition hover:border-rose-200 hover:bg-rose-50"
                    disabled={draft.variants.length === 1}
                    onClick={() => removeVariant(index)}
                    type="button"
                  >
                    <Trash2 className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                    Remove
                  </button>
                </div>
              ))}
              {errors.variants ? <p className="text-sm text-rose-600">{errors.variants}</p> : null}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-white/92 p-6 shadow-sm">
            <div className="flex items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-[1.75rem] text-ink-900">Extras</h2>
                <p className="mt-2 text-sm leading-7 text-ink-700">
                  Optional add-ons that increase the order total.
                </p>
              </div>
              <Button onClick={addExtra} type="button" variant="secondary">
                <Plus className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                Add extra
              </Button>
            </div>

            <div className="mt-5 space-y-4">
              {draft.extras.length ? (
                draft.extras.map((extra, index) => (
                  <div
                    className="grid gap-3 rounded-[1.35rem] border border-brand-100 bg-cream-50/70 p-4 sm:grid-cols-[1fr,160px,auto]"
                    key={extra.id}
                  >
                    <input
                      className={fieldInputClass(false)}
                      onChange={(event) => updateExtra(index, 'name', event.target.value)}
                      placeholder="Extra name"
                      value={extra.name}
                    />
                    <input
                      className={fieldInputClass(false)}
                      min="0"
                      onChange={(event) => updateExtra(index, 'price', event.target.value)}
                      placeholder="Price"
                      type="number"
                      value={extra.price}
                    />
                    <button
                      className="inline-flex h-12 items-center justify-center rounded-full border border-brand-100 bg-white px-4 text-sm font-medium text-rose-600 transition hover:border-rose-200 hover:bg-rose-50"
                      onClick={() => removeExtra(index)}
                      type="button"
                    >
                      <Trash2 className="mr-2 h-4.5 w-4.5" strokeWidth={2.1} />
                      Remove
                    </button>
                  </div>
                ))
              ) : (
                <div className="rounded-[1.35rem] border border-dashed border-brand-200 bg-cream-50/60 px-4 py-5 text-sm text-ink-700">
                  No extras added yet. Add one if you want optional upsells on this product.
                </div>
              )}
              {errors.extras ? <p className="text-sm text-rose-600">{errors.extras}</p> : null}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/70 bg-white/92 p-6 shadow-sm">
            <h2 className="font-display text-[1.75rem] text-ink-900">Catalog settings</h2>
            <div className="mt-5 space-y-5">
              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Category
                </span>
                <select
                  className={fieldInputClass(Boolean(errors.category))}
                  onChange={(event) => updateField('category', event.target.value)}
                  value={draft.category}
                >
                  {categories.map((category) => (
                    <option key={category.id} value={category.id}>
                      {category.label}
                    </option>
                  ))}
                </select>
                {errors.category ? <p className="text-sm text-rose-600">{errors.category}</p> : null}
              </label>

              <label className="space-y-2">
                <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  <ImagePlus className="h-4 w-4" strokeWidth={2.1} />
                  Image URL
                </span>
                <input
                  className={fieldInputClass(Boolean(errors.image))}
                  onChange={(event) => updateField('image', event.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  value={draft.image}
                />
                {errors.image ? <p className="text-sm text-rose-600">{errors.image}</p> : null}
              </label>

              <label className="space-y-2">
                <span className="text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
                  Starting price
                </span>
                <input
                  className={fieldInputClass(false)}
                  min="0"
                  onChange={(event) => updateField('basePrice', event.target.value)}
                  placeholder="6500"
                  type="number"
                  value={draft.basePrice}
                />
              </label>

              <label className="flex items-center justify-between gap-4 rounded-[1.35rem] border border-brand-100 bg-cream-50/70 px-4 py-4">
                <div>
                  <p className="font-semibold text-ink-900">In stock</p>
                  <p className="mt-1 text-sm text-ink-700">Show as available to purchase.</p>
                </div>
                <input
                  checked={draft.inStock}
                  className="h-5 w-5 accent-brand-500"
                  onChange={(event) => updateField('inStock', event.target.checked)}
                  type="checkbox"
                />
              </label>

              <label className="flex items-center justify-between gap-4 rounded-[1.35rem] border border-brand-100 bg-cream-50/70 px-4 py-4">
                <div>
                  <p className="font-semibold text-ink-900">Featured</p>
                  <p className="mt-1 text-sm text-ink-700">Use on the storefront hero and highlights.</p>
                </div>
                <input
                  checked={draft.featured}
                  className="h-5 w-5 accent-brand-500"
                  onChange={(event) => updateField('featured', event.target.checked)}
                  type="checkbox"
                />
              </label>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/70 bg-[linear-gradient(135deg,rgba(255,247,239,0.95),rgba(255,255,255,0.95))] p-6 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">
                <Sparkles className="h-5 w-5" strokeWidth={2.1} />
              </span>
              <div>
                <p className="font-semibold text-ink-900">Preview notes</p>
                <p className="text-sm text-ink-700">Changes save into the same local catalog used by the storefront.</p>
              </div>
            </div>
            {draft.image ? (
              <img
                alt={draft.name || 'Product preview'}
                className="mt-5 h-52 w-full rounded-[1.5rem] object-cover"
                src={draft.image}
              />
            ) : null}
          </div>
        </div>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
        <Button onClick={onCancel} type="button" variant="secondary">
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </div>
    </form>
  )
}

export default ProductForm
