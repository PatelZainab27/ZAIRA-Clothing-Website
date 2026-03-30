"use client"

import { useState, useMemo, useEffect, useCallback } from "react"
import { useSearchParams } from "next/navigation"
import { Search, SlidersHorizontal, X, ChevronDown, ChevronUp } from "lucide-react"
import { products, categories } from "@/lib/products"
import { ProductCard } from "@/components/product-card"
import { ProductGridSkeleton } from "@/components/ui/product-skeleton"
import { cn } from "@/lib/utils"

const allSizes = ["XS", "S", "M", "L", "XL", "One Size"]
const priceRanges = [
  { label: "All Prices", min: 0, max: Infinity },
  { label: "Under $100", min: 0, max: 100 },
  { label: "$100 - $200", min: 100, max: 200 },
  { label: "$200 - $300", min: 200, max: 300 },
  { label: "Over $300", min: 300, max: Infinity },
]
const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Newest", value: "newest" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Name: A-Z", value: "name-asc" },
]

export function ShopContent() {
  const searchParams = useSearchParams()
  const categoryParam = searchParams.get("category")
  
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [debouncedSearch, setDebouncedSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState(categoryParam || "all")
  const [selectedSizes, setSelectedSizes] = useState<string[]>([])
  const [priceRange, setPriceRange] = useState(priceRanges[0])
  const [sortBy, setSortBy] = useState("featured")
  const [showFilters, setShowFilters] = useState(false)
  const [expandedSections, setExpandedSections] = useState({
    categories: true,
    price: true,
    size: true,
  })

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 800)
    return () => clearTimeout(timer)
  }, [])

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 300)
    return () => clearTimeout(timer)
  }, [searchQuery])

  // Update category from URL
  useEffect(() => {
    if (categoryParam) {
      setSelectedCategory(categoryParam)
    }
  }, [categoryParam])

  const toggleSection = (section: keyof typeof expandedSections) => {
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }))
  }

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    )
  }

  const clearFilters = useCallback(() => {
    setSearchQuery("")
    setDebouncedSearch("")
    setSelectedCategory("all")
    setSelectedSizes([])
    setPriceRange(priceRanges[0])
    setSortBy("featured")
  }, [])

  const hasActiveFilters = 
    selectedCategory !== "all" || 
    selectedSizes.length > 0 || 
    priceRange !== priceRanges[0] ||
    debouncedSearch !== ""

  const filteredProducts = useMemo(() => {
    let result = [...products]

    // Category filter
    if (selectedCategory === "new") {
      result = result.filter((p) => p.newArrival)
    } else if (selectedCategory !== "all") {
      result = result.filter(
        (p) => p.category.toLowerCase() === selectedCategory.toLowerCase()
      )
    }

    // Search filter
    if (debouncedSearch) {
      const query = debouncedSearch.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query)
      )
    }

    // Size filter
    if (selectedSizes.length > 0) {
      result = result.filter((p) =>
        selectedSizes.some((size) => p.sizes.includes(size))
      )
    }

    // Price filter
    result = result.filter(
      (p) => p.price >= priceRange.min && p.price < priceRange.max
    )

    // Sort
    switch (sortBy) {
      case "newest":
        result = result.filter((p) => p.newArrival).concat(result.filter((p) => !p.newArrival))
        break
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "featured":
      default:
        result = result.filter((p) => p.featured).concat(result.filter((p) => !p.featured))
        break
    }

    return result
  }, [selectedCategory, debouncedSearch, selectedSizes, priceRange, sortBy])

  const FilterSection = ({ title, expanded, onToggle, children }: {
    title: string
    expanded: boolean
    onToggle: () => void
    children: React.ReactNode
  }) => (
    <div className="border-b border-border pb-4 mb-4 last:border-0 last:pb-0 last:mb-0">
      <button
        onClick={onToggle}
        className="flex items-center justify-between w-full text-left mb-3"
      >
        <span className="text-xs tracking-wider uppercase font-medium">{title}</span>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground" />
        )}
      </button>
      <div
        className={cn(
          "overflow-hidden transition-all duration-300",
          expanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        )}
      >
        {children}
      </div>
    </div>
  )

  return (
    <div className="pt-24 md:pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 md:mb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h1 className="font-serif text-3xl md:text-4xl tracking-tight">
            {selectedCategory === "new"
              ? "New Arrivals"
              : selectedCategory === "all"
              ? "All Products"
              : selectedCategory.charAt(0).toUpperCase() + selectedCategory.slice(1)}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
          </p>
        </div>

        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-100">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search products..."
              className="w-full pl-11 pr-4 py-3 bg-background border border-border text-sm focus:outline-none focus:border-foreground transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 hover:text-foreground transition-colors"
                aria-label="Clear search"
              >
                <X className="w-4 h-4 text-muted-foreground" />
              </button>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="appearance-none w-full sm:w-48 px-4 py-3 bg-background border border-border text-sm focus:outline-none focus:border-foreground transition-colors cursor-pointer pr-10"
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none text-muted-foreground" />
          </div>

          {/* Filter Toggle (Mobile) */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "lg:hidden flex items-center justify-center gap-2 py-3 px-4 border transition-colors",
              showFilters ? "border-foreground bg-foreground text-background" : "border-border"
            )}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span className="text-sm">Filters</span>
            {hasActiveFilters && (
              <span className="w-2 h-2 rounded-full bg-accent" />
            )}
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <aside
            className={cn(
              "lg:w-64 shrink-0 transition-all duration-300",
              showFilters ? "block" : "hidden lg:block"
            )}
          >
            <div className="sticky top-28 animate-in fade-in slide-in-from-left-4 duration-500">
              {/* Clear Filters */}
              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="text-sm text-muted-foreground hover:text-foreground underline underline-offset-4 mb-6 transition-colors"
                >
                  Clear all filters
                </button>
              )}

              {/* Categories */}
              <FilterSection
                title="Categories"
                expanded={expandedSections.categories}
                onToggle={() => toggleSection("categories")}
              >
                <ul className="flex flex-col gap-2">
                  {categories.map((category) => (
                    <li key={category.slug}>
                      <button
                        onClick={() => {
                          setSelectedCategory(category.slug)
                          setShowFilters(false)
                        }}
                        className={cn(
                          "text-sm transition-colors",
                          selectedCategory === category.slug
                            ? "text-foreground font-medium"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {category.name}
                      </button>
                    </li>
                  ))}
                  <li>
                    <button
                      onClick={() => {
                        setSelectedCategory("new")
                        setShowFilters(false)
                      }}
                      className={cn(
                        "text-sm transition-colors",
                        selectedCategory === "new"
                          ? "text-foreground font-medium"
                          : "text-muted-foreground hover:text-foreground"
                      )}
                    >
                      New Arrivals
                    </button>
                  </li>
                </ul>
              </FilterSection>

              {/* Price */}
              <FilterSection
                title="Price"
                expanded={expandedSections.price}
                onToggle={() => toggleSection("price")}
              >
                <ul className="flex flex-col gap-2">
                  {priceRanges.map((range) => (
                    <li key={range.label}>
                      <button
                        onClick={() => {
                          setPriceRange(range)
                          setShowFilters(false)
                        }}
                        className={cn(
                          "text-sm transition-colors",
                          priceRange === range
                            ? "text-foreground font-medium"
                            : "text-muted-foreground hover:text-foreground"
                        )}
                      >
                        {range.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </FilterSection>

              {/* Size */}
              <FilterSection
                title="Size"
                expanded={expandedSections.size}
                onToggle={() => toggleSection("size")}
              >
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      className={cn(
                        "px-3 py-2 text-xs border transition-colors",
                        selectedSizes.includes(size)
                          ? "border-foreground bg-foreground text-background"
                          : "border-border hover:border-foreground"
                      )}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </FilterSection>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {isLoading ? (
              <ProductGridSkeleton count={6} />
            ) : filteredProducts.length > 0 ? (
              <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {filteredProducts.map((product, index) => (
                  <div
                    key={product.id}
                    className="animate-in fade-in slide-in-from-bottom-4 duration-500"
                    style={{ animationDelay: `${index * 50}ms` }}
                  >
                    <ProductCard product={product} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-16 animate-in fade-in duration-500">
                <p className="text-lg text-muted-foreground mb-4">No products found</p>
                <button
                  onClick={clearFilters}
                  className="text-sm underline underline-offset-4 hover:text-accent transition-colors"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
