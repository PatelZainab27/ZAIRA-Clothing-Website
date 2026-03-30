"use client"

import Link from "next/link"
import { Heart } from "lucide-react"
import { useWishlist } from "@/lib/wishlist-context"
import { ProductCard } from "@/components/product-card"

export function WishlistContent() {
  const { items } = useWishlist()

  if (items.length === 0) {
    return (
      <div className="pt-24 md:pt-28 pb-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <Heart className="w-16 h-16 mx-auto text-muted-foreground mb-6" />
            <h1 className="font-serif text-3xl md:text-4xl tracking-tight mb-4">
              Your wishlist is empty
            </h1>
            <p className="text-muted-foreground mb-8">
              Save your favorite items to revisit them later.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 text-sm tracking-wider uppercase hover:bg-primary/90 transition-colors"
            >
              Explore Collection
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="pt-24 md:pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl md:text-4xl tracking-tight mb-2">
          Wishlist
        </h1>
        <p className="text-muted-foreground mb-8 md:mb-12">
          {items.length} {items.length === 1 ? "item" : "items"} saved
        </p>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  )
}
