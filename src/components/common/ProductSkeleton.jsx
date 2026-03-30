function ProductSkeleton() {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-white/55 bg-white/72 backdrop-blur-2xl shadow-[0_16px_44px_-34px_rgba(42,29,21,0.18)]">
      <div className="h-64 animate-pulse bg-brand-100/70" />
      <div className="space-y-4 px-6 py-6">
        <div className="h-6 w-2/3 animate-pulse rounded-full bg-cocoa-100" />
        <div className="h-4 w-full animate-pulse rounded-full bg-cocoa-50" />
        <div className="h-4 w-4/5 animate-pulse rounded-full bg-cocoa-50" />
        <div className="h-11 w-full animate-pulse rounded-full bg-brand-100" />
      </div>
    </div>
  )
}

export default ProductSkeleton
