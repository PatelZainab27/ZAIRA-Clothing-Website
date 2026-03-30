"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAdminProducts } from "@/lib/admin-products-context"
import { ArrowLeft, Plus, X, Image as ImageIcon, Loader2 } from "lucide-react"
import Link from "next/link"

export default function NewProductPage() {
  const router = useRouter()
  const { addProduct, categories } = useAdminProducts()
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "Outerwear",
    description: "",
    sizes: ["S", "M", "L"],
    images: [] as string[],
    featured: false,
    newArrival: false
  })

  const [newImageUrl, setNewImageUrl] = useState("")
  const [imageError, setImageError] = useState("")

  const availableSizes = ["XS", "S", "M", "L", "XL", "One Size"]

  const handleAddImage = () => {
    if (!newImageUrl.trim()) return
    
    // Basic URL validation
    try {
      new URL(newImageUrl)
      setFormData(prev => ({
        ...prev,
        images: [...prev.images, newImageUrl.trim()]
      }))
      setNewImageUrl("")
      setImageError("")
    } catch {
      setImageError("Please enter a valid URL")
    }
  }

  const handleRemoveImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }))
  }

  const handleSizeToggle = (size: string) => {
    setFormData(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size)
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500))

    addProduct({
      name: formData.name,
      price: parseFloat(formData.price),
      category: formData.category,
      description: formData.description,
      sizes: formData.sizes,
      images: formData.images.length > 0 
        ? formData.images 
        : ["https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"],
      featured: formData.featured,
      newArrival: formData.newArrival
    })

    router.push("/admin/products")
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <Link 
          href="/admin/products"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-4"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>
        <h1 className="text-2xl md:text-3xl font-serif tracking-wide">Add New Product</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Basic Info */}
        <div className="bg-card border border-border p-6 space-y-6">
          <h2 className="text-lg font-serif tracking-wide">Basic Information</h2>
          
          <div className="space-y-2">
            <label className="block text-xs tracking-wider uppercase text-muted-foreground">
              Product Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
              className="w-full px-4 py-3 border border-border bg-background focus:outline-none focus:border-primary transition-colors"
              placeholder="e.g., Cashmere Wool Coat"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs tracking-wider uppercase text-muted-foreground">
                Price ($) *
              </label>
              <input
                type="number"
                required
                min="0"
                step="0.01"
                value={formData.price}
                onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                className="w-full px-4 py-3 border border-border bg-background focus:outline-none focus:border-primary transition-colors"
                placeholder="149.00"
              />
            </div>

            <div className="space-y-2">
              <label className="block text-xs tracking-wider uppercase text-muted-foreground">
                Category *
              </label>
              <select
                required
                value={formData.category}
                onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                className="w-full px-4 py-3 border border-border bg-background focus:outline-none focus:border-primary transition-colors"
              >
                {categories.filter(c => c.slug !== "all").map((category) => (
                  <option key={category.slug} value={category.name}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-2">
            <label className="block text-xs tracking-wider uppercase text-muted-foreground">
              Description *
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-4 py-3 border border-border bg-background focus:outline-none focus:border-primary transition-colors resize-none"
              placeholder="Describe your product..."
            />
          </div>
        </div>

        {/* Sizes */}
        <div className="bg-card border border-border p-6 space-y-4">
          <h2 className="text-lg font-serif tracking-wide">Available Sizes</h2>
          <div className="flex flex-wrap gap-2">
            {availableSizes.map((size) => (
              <button
                key={size}
                type="button"
                onClick={() => handleSizeToggle(size)}
                className={`px-4 py-2 text-sm border transition-colors ${
                  formData.sizes.includes(size)
                    ? "bg-primary text-primary-foreground border-primary"
                    : "border-border hover:border-primary"
                }`}
              >
                {size}
              </button>
            ))}
          </div>
        </div>

        {/* Images */}
        <div className="bg-card border border-border p-6 space-y-4">
          <h2 className="text-lg font-serif tracking-wide">Product Images</h2>
          <p className="text-sm text-muted-foreground">
            Add images by entering URLs. At least one image is recommended.
          </p>
          
          <div className="flex gap-2">
            <input
              type="text"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="flex-1 px-4 py-2 border border-border bg-background focus:outline-none focus:border-primary transition-colors text-sm"
            />
            <button
              type="button"
              onClick={handleAddImage}
              className="px-4 py-2 bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
          
          {imageError && (
            <p className="text-sm text-destructive">{imageError}</p>
          )}

          {formData.images.length > 0 ? (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mt-4">
              {formData.images.map((url, index) => (
                <div key={index} className="relative group aspect-square bg-muted overflow-hidden">
                  <img 
                    src={url} 
                    alt={`Product image ${index + 1}`}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80"
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="absolute top-2 right-2 p-1 bg-primary text-primary-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="w-4 h-4" />
                  </button>
                  {index === 0 && (
                    <span className="absolute bottom-2 left-2 px-2 py-1 bg-primary text-primary-foreground text-xs">
                      Main
                    </span>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="flex items-center justify-center h-32 bg-muted/50 border border-dashed border-border">
              <div className="text-center text-muted-foreground">
                <ImageIcon className="w-8 h-8 mx-auto mb-2" />
                <p className="text-sm">No images added yet</p>
              </div>
            </div>
          )}
        </div>

        {/* Flags */}
        <div className="bg-card border border-border p-6 space-y-4">
          <h2 className="text-lg font-serif tracking-wide">Product Status</h2>
          <div className="flex flex-wrap gap-6">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.featured}
                onChange={(e) => setFormData(prev => ({ ...prev, featured: e.target.checked }))}
                className="w-4 h-4 accent-primary"
              />
              <span className="text-sm">Featured Product</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.newArrival}
                onChange={(e) => setFormData(prev => ({ ...prev, newArrival: e.target.checked }))}
                className="w-4 h-4 accent-primary"
              />
              <span className="text-sm">New Arrival</span>
            </label>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 py-3 bg-primary text-primary-foreground text-sm tracking-wider uppercase hover:bg-primary/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
            {isSubmitting ? "Creating..." : "Create Product"}
          </button>
          <Link
            href="/admin/products"
            className="flex-1 py-3 border border-border text-center text-sm tracking-wider uppercase hover:bg-muted transition-colors"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  )
}
