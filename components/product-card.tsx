"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Heart, Star } from "lucide-react"
import type { Product } from "@/lib/products"
import { useWishlist } from "@/lib/wishlist-context"
import { getAverageRating, getReviewCount } from "@/lib/reviews"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  priority?: boolean
}

export function ProductCard({ product, priority = false }: ProductCardProps) {
  const { isInWishlist, toggleItem } = useWishlist()
  const inWishlist = isInWishlist(product.id)
  const [isHovered, setIsHovered] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)
  
  const averageRating = getAverageRating(product.id)
  const reviewCount = getReviewCount(product.id)

  return (
    <div 
      className="group relative"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Wishlist Button */}
      <button
        onClick={(e) => {
          e.preventDefault()
          toggleItem(product)
        }}
        className={cn(
          "absolute top-4 right-4 z-10 p-2 backdrop-blur-sm transition-all duration-300",
          inWishlist 
            ? "bg-foreground text-background" 
            : "bg-background/80 hover:bg-background"
        )}
        aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
      >
        <Heart
          className={cn(
            "w-4 h-4 transition-all duration-300",
            inWishlist ? "fill-current scale-110" : "text-foreground"
          )}
        />
      </button>

      {/* Product Image */}
      <Link href={`/product/${product.id}`} className="block">
        <div className="relative aspect-[3/4] bg-muted overflow-hidden">
          {imageLoading && (
            <div className="absolute inset-0 bg-muted animate-pulse" />
          )}
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            priority={priority}
            className={cn(
              "object-cover transition-all duration-700 ease-out",
              isHovered ? "scale-110" : "scale-100",
              imageLoading ? "opacity-0" : "opacity-100"
            )}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            onLoad={() => setImageLoading(false)}
          />
          {/* Second image on hover */}
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt={`${product.name} alternate`}
              fill
              className={cn(
                "object-cover transition-opacity duration-500",
                isHovered ? "opacity-100" : "opacity-0"
              )}
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          )}
          {product.newArrival && (
            <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-[10px] tracking-wider uppercase px-3 py-1">
              New
            </span>
          )}
          {/* Quick add overlay */}
          <div 
            className={cn(
              "absolute bottom-0 left-0 right-0 bg-background/95 backdrop-blur-sm p-4 transition-all duration-300 transform",
              isHovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
            )}
          >
            <span className="text-xs tracking-wider uppercase">Quick View</span>
          </div>
        </div>

        {/* Product Info */}
        <div className="mt-4 space-y-1">
          <h3 className="text-sm font-medium tracking-wide transition-colors group-hover:text-accent">
            {product.name}
          </h3>
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">${product.price}</p>
            {reviewCount > 0 && (
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-accent text-accent" />
                <span className="text-xs text-muted-foreground">{averageRating}</span>
              </div>
            )}
          </div>
        </div>
      </Link>
    </div>
  )
}
