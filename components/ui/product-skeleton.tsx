export function ProductSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] bg-muted" />
      <div className="mt-4 space-y-2">
        <div className="h-4 bg-muted w-3/4" />
        <div className="h-4 bg-muted w-1/4" />
      </div>
    </div>
  )
}

export function ProductGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <ProductSkeleton key={i} />
      ))}
    </div>
  )
}

export function ProductDetailSkeleton() {
  return (
    <div className="pt-24 md:pt-28 pb-20 min-h-screen animate-pulse">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-4 w-24 bg-muted mb-8" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          <div className="flex flex-col gap-4">
            <div className="aspect-[3/4] bg-muted" />
            <div className="flex gap-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-20 aspect-[3/4] bg-muted" />
              ))}
            </div>
          </div>
          <div className="lg:py-8 space-y-4">
            <div className="h-3 w-20 bg-muted" />
            <div className="h-8 w-3/4 bg-muted" />
            <div className="h-6 w-20 bg-muted" />
            <div className="h-20 w-full bg-muted mt-4" />
            <div className="flex gap-2 mt-6">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="w-12 h-12 bg-muted" />
              ))}
            </div>
            <div className="h-14 w-full bg-muted mt-8" />
          </div>
        </div>
      </div>
    </div>
  )
}
