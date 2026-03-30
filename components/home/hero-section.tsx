"use client"

import { useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

export function HeroSection() {
  const [imageLoaded, setImageLoaded] = useState(false)

  return (
    <section className="relative min-h-screen flex items-center pt-16 md:pt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div className={cn(
          "absolute inset-0 bg-muted transition-opacity duration-700",
          imageLoaded ? "opacity-0" : "opacity-100"
        )} />
        <Image
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1920&q=80"
          alt="Fashion model in elegant attire"
          fill
          priority
          className={cn(
            "object-cover transition-all duration-1000",
            imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
          )}
          sizes="100vw"
          onLoad={() => setImageLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/50 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-xl">
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            Spring / Summer 2026
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight tracking-tight text-balance animate-in fade-in slide-in-from-bottom-6 duration-700 delay-150">
            Timeless elegance, modern spirit
          </h1>
          <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed max-w-md animate-in fade-in slide-in-from-bottom-6 duration-700 delay-300">
            Discover our new collection of meticulously crafted pieces designed for the modern individual.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-500">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-sm tracking-wider uppercase hover:bg-primary/90 transition-all duration-300 hover:scale-[1.02] group"
            >
              Shop Collection
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/shop?category=new"
              className="inline-flex items-center justify-center gap-2 border border-foreground px-8 py-4 text-sm tracking-wider uppercase hover:bg-foreground hover:text-background transition-all duration-300"
            >
              New Arrivals
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-in fade-in duration-1000 delay-700">
        <span className="text-[10px] tracking-widest uppercase text-muted-foreground">Scroll</span>
        <div className="w-px h-8 bg-muted-foreground/50 animate-pulse" />
      </div>
    </section>
  )
}
