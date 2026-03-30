import { Suspense } from "react"
import { ShopContent } from "@/components/shop/shop-content"

export const metadata = {
  title: "Shop | ZAIRA",
  description: "Explore our collection of luxury fashion pieces"
}

export default function ShopPage() {
  return (
    <Suspense fallback={<ShopLoadingSkeleton />}>
      <ShopContent />
    </Suspense>
  )
}

function ShopLoadingSkeleton() {
  return (
    <div className="pt-24 md:pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-8 w-32 bg-muted animate-pulse mb-8" />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i}>
              <div className="aspect-[3/4] bg-muted animate-pulse" />
              <div className="mt-4 h-4 w-3/4 bg-muted animate-pulse" />
              <div className="mt-2 h-4 w-1/4 bg-muted animate-pulse" />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
