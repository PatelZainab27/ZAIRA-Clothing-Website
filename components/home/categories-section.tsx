"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { cn } from "@/lib/utils"

const categories = [
  {
    name: "Outerwear",
    slug: "outerwear",
    image: "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80",
    description: "Timeless coats & jackets"
  },
  {
    name: "Dresses",
    slug: "dresses",
    image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=800&q=80",
    description: "Elegant silhouettes"
  },
  {
    name: "Accessories",
    slug: "accessories",
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800&q=80",
    description: "Refined finishing touches"
  }
]

function CategoryCard({ category, index }: { category: typeof categories[0]; index: number }) {
  const [imageLoaded, setImageLoaded] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <Link
      href={`/shop?category=${category.slug}`}
      className="group relative aspect-[3/4] overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500"
      style={{ animationDelay: `${index * 150}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {!imageLoaded && (
        <div className="absolute inset-0 bg-muted animate-pulse" />
      )}
      <Image
        src={category.image}
        alt={category.name}
        fill
        className={cn(
          "object-cover transition-all duration-700",
          isHovered ? "scale-110" : "scale-100",
          imageLoaded ? "opacity-100" : "opacity-0"
        )}
        sizes="(max-width: 768px) 100vw, 33vw"
        onLoad={() => setImageLoaded(true)}
      />
      <div className={cn(
        "absolute inset-0 transition-all duration-500",
        isHovered 
          ? "bg-gradient-to-t from-primary/90 via-primary/40 to-primary/10" 
          : "bg-gradient-to-t from-primary/80 via-primary/20 to-transparent"
      )} />
      <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-primary-foreground">
        <h3 className={cn(
          "font-serif text-2xl md:text-3xl mb-1 transition-transform duration-300",
          isHovered ? "translate-y-0" : "translate-y-0"
        )}>
          {category.name}
        </h3>
        <p className={cn(
          "text-sm text-primary-foreground/70 transition-all duration-300",
          isHovered ? "opacity-100 translate-y-0" : "opacity-70"
        )}>
          {category.description}
        </p>
        <span className={cn(
          "inline-block mt-3 text-xs tracking-wider uppercase border-b border-primary-foreground/50 pb-0.5 transition-all duration-300",
          isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
        )}>
          Shop Now
        </span>
      </div>
    </Link>
  )
}

export function CategoriesSection() {
  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2 animate-in fade-in duration-500">
            Browse by
          </p>
          <h2 className="font-serif text-3xl md:text-4xl tracking-tight animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
            Categories
          </h2>
        </div>

        {/* Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <CategoryCard key={category.slug} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
