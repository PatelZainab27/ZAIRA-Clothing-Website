"use client"

import { useState, useEffect, use } from "react"
import { useRouter } from "next/navigation"
import { useAdminProducts } from "@/lib/admin-products-context"
import { ArrowLeft, Plus, X, Image as ImageIcon, Loader2, Trash2 } from "lucide-react"
import Link from "next/link"

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const router = useRouter()
  const { products, updateProduct, deleteProduct, categories } = useAdminProducts()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  
  const product = products.find(p => p.id === id)
  
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    category: "Outerwear",
    description: "",
    sizes: [] as string[],
    images: [] as string[],
    featured: false,
    newArrival: false
  })

  const [newImageUrl, setNewImageUrl] = useState("")
  const [imageError, setImageError] = useState("")

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        price: String(product.price),
        category: product.category,
        description: product.description,
        sizes: product.sizes,
        images: product.images,
        featured: product.featured || false,
        newArrival: product.newArrival || false
      })
    }
  }, [product])

  const availableSizes = ["XS", "S", "M", "L", "XL", "One Size"]

  const handleAddImage = () => {
    if (!newImageUrl.trim()) return
    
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

    await new Promise(resolve => setTimeout(resolve, 500))

    updateProduct(id, {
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

  const handleDelete = () => {
    deleteProduct(id)
    router.push("/admin/products")
  }

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto text-center py-12">
        <h1 className="text-2xl font-serif tracking-wide mb-4">Product Not Found</h1>
        <p className="text-muted-foreground mb-6">
          The product you&apos;re looking for doesn&apos;t exist or has been deleted.
        </p>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-2 text-sm hover:text-accent transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Products
        </Link>
      </div>
    )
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
        <div className="flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-serif tracking-wide">Edit Product</h1>
          <button
            type="button"
            onClick={() => setShowDeleteConfirm(true)}
            className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            aria-label="Delete product"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Delete Confirmation */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-card border border-border p-6 max-w-sm w-full">
            <h3 className="text-lg font-serif mb-2">Delete Product</h3>
            <p className="text-sm text-muted-foreground mb-6">
              Are you sure you want to delete &quot;{product.name}&quot;? This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleDelete}
                className="flex-1 py-2 bg-destructive text-white text-sm tracking-wider uppercase hover:bg-destructive/90 transition-colors"
              >
                Delete
              </button>
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-2 border border-border text-sm tracking-wider uppercase hover:bg-muted transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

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
            {isSubmitting ? "Saving..." : "Save Changes"}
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
