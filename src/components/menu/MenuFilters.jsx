import { Search, SlidersHorizontal } from 'lucide-react'

function MenuFilters({
  categories,
  activeCategory,
  onCategoryChange,
  searchValue,
  onSearchChange,
  sortValue,
  onSortChange,
}) {
  return (
    <div className="rounded-[2rem] border border-white/70 bg-white/85 p-5 shadow-sm sm:p-6">
      <div className="grid gap-4 lg:grid-cols-[1.4fr,1fr]">
        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
            <Search className="h-4 w-4" strokeWidth={2.1} />
            Search
          </span>
          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-cocoa-400"
              strokeWidth={2.1}
            />
            <input
              className="w-full rounded-2xl border border-brand-100 bg-cream-50 py-3 pl-11 pr-4 text-sm text-ink-900 placeholder:text-cocoa-400"
              onChange={(event) => onSearchChange(event.target.value)}
              placeholder="Search pizzas, pastries, or drinks"
              type="search"
              value={searchValue}
            />
          </div>
        </label>

        <label className="space-y-2">
          <span className="flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-cocoa-500">
            <SlidersHorizontal className="h-4 w-4" strokeWidth={2.1} />
            Sort
          </span>
          <select
            className="w-full rounded-2xl border border-brand-100 bg-cream-50 px-4 py-3 text-sm text-ink-900"
            onChange={(event) => onSortChange(event.target.value)}
            value={sortValue}
          >
            <option value="featured">Featured first</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="name">Name: A to Z</option>
          </select>
        </label>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          className={`rounded-full px-4 py-2 text-sm font-medium transition ${
            activeCategory === 'all'
              ? 'bg-cocoa-900 text-white'
              : 'bg-brand-50 text-cocoa-700 hover:bg-brand-100'
          }`}
          onClick={() => onCategoryChange('all')}
          type="button"
        >
          All
        </button>
        {categories.map((category) => (
          <button
            className={`rounded-full px-4 py-2 text-sm font-medium capitalize transition ${
              activeCategory === category.id
                ? 'bg-cocoa-900 text-white'
                : 'bg-brand-50 text-cocoa-700 hover:bg-brand-100'
            }`}
            key={category.id}
            onClick={() => onCategoryChange(category.id)}
            type="button"
          >
            {category.label}
          </button>
        ))}
      </div>
    </div>
  )
}

export default MenuFilters
