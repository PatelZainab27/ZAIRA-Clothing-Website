"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Heart, Minus, Plus, ChevronLeft, Star, Check } from "lucide-react"
import type { Product } from "@/lib/products"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"
import { getAverageRating, getReviewCount } from "@/lib/reviews"
import { cn } from "@/lib/utils"
import { ReviewsSection } from "./reviews-section"

interface ProductDetailsProps {
  product: Product
}

export function ProductDetails({ product }: ProductDetailsProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [quantity, setQuantity] = useState(1)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [showSizeError, setShowSizeError] = useState(false)
  const [addedToCart, setAddedToCart] = useState(false)
  const [imageLoading, setImageLoading] = useState(true)

  const { addItem } = useCart()
  const { isInWishlist, toggleItem } = useWishlist()
  const inWishlist = isInWishlist(product.id)
  
  const averageRating = getAverageRating(product.id)
  const reviewCount = getReviewCount(product.id)

  const handleAddToCart = () => {
    if (!selectedSize) {
      setShowSizeError(true)
      return
    }

    addItem(product, selectedSize, quantity)
    setAddedToCart(true)
    setTimeout(() => setAddedToCart(false), 2000)
  }

  const incrementQuantity = () => setQuantity((q) => Math.min(q + 1, 10))
  const decrementQuantity = () => setQuantity((q) => Math.max(q - 1, 1))

  return (
    <div className="pt-24 md:pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link
          href="/shop"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8 animate-in fade-in slide-in-from-left-4 duration-300"
        >
          <ChevronLeft className="w-4 h-4" />
          Back to Shop
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">
          {/* Images */}
          <div className="flex flex-col gap-4 animate-in fade-in slide-in-from-left-4 duration-500">
            {/* Main Image */}
            <div className="relative aspect-[3/4] bg-muted overflow-hidden">
              {imageLoading && (
                <div className="absolute inset-0 bg-muted animate-pulse" />
              )}
              <Image
                src={product.images[currentImageIndex]}
                alt={product.name}
                fill
                priority
                className={cn(
                  "object-cover transition-all duration-500",
                  imageLoading ? "opacity-0 scale-105" : "opacity-100 scale-100"
                )}
                sizes="(max-width: 1024px) 100vw, 50vw"
                onLoad={() => setImageLoading(false)}
              />
              {product.newArrival && (
                <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-[10px] tracking-wider uppercase px-3 py-1">
                  New
                </span>
              )}
            </div>

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setCurrentImageIndex(index)
                      setImageLoading(true)
                    }}
                    className={cn(
                      "relative w-20 aspect-[3/4] overflow-hidden border-2 transition-all duration-300",
                      currentImageIndex === index
                        ? "border-foreground"
                        : "border-transparent hover:border-muted-foreground opacity-60 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={image}
                      alt={`${product.name} view ${index + 1}`}
                      fill
                      className="object-cover"
                      sizes="80px"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:py-8 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="sticky top-28">
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">
                {product.category}
              </p>
              <h1 className="font-serif text-3xl md:text-4xl tracking-tight mb-3">
                {product.name}
              </h1>
              
              {/* Rating */}
              {reviewCount > 0 && (
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star
                        key={star}
                        className={cn(
                          "w-4 h-4",
                          star <= Math.round(averageRating)
                            ? "fill-accent text-accent"
                            : "fill-transparent text-muted-foreground/30"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {averageRating} ({reviewCount} {reviewCount === 1 ? "review" : "reviews"})
                  </span>
                </div>
              )}
              
              <p className="text-2xl mb-6">${product.price}</p>

              <p className="text-muted-foreground leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Size Selection */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium">Size</span>
                  <button className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors">
                    Size Guide
                  </button>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => {
                        setSelectedSize(size)
                        setShowSizeError(false)
                      }}
                      className={cn(
                        "min-w-[48px] px-4 py-3 border text-sm transition-all duration-200",
                        selectedSize === size
                          ? "border-foreground bg-foreground text-background scale-105"
                          : "border-border hover:border-foreground"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
                {showSizeError && (
                  <p className="mt-2 text-sm text-destructive animate-in fade-in slide-in-from-top-2 duration-200">
                    Please select a size
                  </p>
                )}
              </div>

              {/* Quantity */}
              <div className="mb-8">
                <span className="text-sm font-medium block mb-3">Quantity</span>
                <div className="inline-flex items-center border border-border">
                  <button
                    onClick={decrementQuantity}
                    disabled={quantity <= 1}
                    className="p-3 hover:bg-muted transition-colors disabled:opacity-50"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-12 text-center text-sm">{quantity}</span>
                  <button
                    onClick={incrementQuantity}
                    disabled={quantity >= 10}
                    className="p-3 hover:bg-muted transition-colors disabled:opacity-50"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  onClick={handleAddToCart}
                  className={cn(
                    "flex-1 py-4 text-sm tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2",
                    addedToCart
                      ? "bg-green-800 text-white"
                      : "bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02]"
                  )}
                >
                  {addedToCart ? (
                    <>
                      <Check className="w-4 h-4" />
                      Added to Cart
                    </>
                  ) : (
                    "Add to Cart"
                  )}
                </button>
                <button
                  onClick={() => toggleItem(product)}
                  className={cn(
                    "p-4 border transition-all duration-200",
                    inWishlist
                      ? "border-foreground bg-foreground text-background"
                      : "border-border hover:border-foreground hover:scale-105"
                  )}
                  aria-label={inWishlist ? "Remove from wishlist" : "Add to wishlist"}
                >
                  <Heart
                    className={cn("w-5 h-5 transition-transform", inWishlist && "fill-current scale-110")}
                  />
                </button>
              </div>

              {/* Additional Info */}
              <div className="mt-10 pt-8 border-t border-border">
                <div className="flex flex-col gap-4 text-sm text-muted-foreground">
                  <p className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-accent" />
                    Free shipping on orders over $200
                  </p>
                  <p className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-accent" />
                    Easy returns within 30 days
                  </p>
                  <p className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-accent" />
                    Cash on Delivery available
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <ReviewsSection productId={product.id} />
      </div>
    </div>
  )
}
