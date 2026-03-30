"use client"

import { useState } from "react"
import { useAdminProducts } from "@/lib/admin-products-context"
import { Plus, Search, Edit, Trash2, Star, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function AdminProductsPage() {
  const { products, deleteProduct, categories } = useAdminProducts()
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null)

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "all" || 
      product.category.toLowerCase() === selectedCategory.toLowerCase()
    return matchesSearch && matchesCategory
  })

  const handleDelete = (id: string) => {
    deleteProduct(id)
    setDeleteConfirm(null)
  }

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl md:text-3xl font-serif tracking-wide">Products</h1>
          <p className="text-muted-foreground mt-1">
            Manage your product catalog
          </p>
        </div>
        <Link
          href="/admin/products/new"
          className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm tracking-wider uppercase hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" />
          Add Product
        </Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-border bg-card focus:outline-none focus:border-primary transition-colors text-sm"
          />
        </div>
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="px-4 py-2 border border-border bg-card focus:outline-none focus:border-primary transition-colors text-sm min-w-[150px]"
        >
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {/* Products Table */}
      <div className="bg-card border border-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left px-4 py-3 text-xs tracking-wider uppercase text-muted-foreground font-medium">
                  Product
                </th>
                <th className="text-left px-4 py-3 text-xs tracking-wider uppercase text-muted-foreground font-medium hidden sm:table-cell">
                  Category
                </th>
                <th className="text-left px-4 py-3 text-xs tracking-wider uppercase text-muted-foreground font-medium">
                  Price
                </th>
                <th className="text-left px-4 py-3 text-xs tracking-wider uppercase text-muted-foreground font-medium hidden md:table-cell">
                  Status
                </th>
                <th className="text-right px-4 py-3 text-xs tracking-wider uppercase text-muted-foreground font-medium">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {filteredProducts.map((product) => (
                <tr key={product.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-muted overflow-hidden flex-shrink-0">
                        <img 
                          src={product.images[0]} 
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate max-w-[200px]">{product.name}</p>
                        <p className="text-xs text-muted-foreground sm:hidden">{product.category}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm hidden sm:table-cell">
                    {product.category}
                  </td>
                  <td className="px-4 py-3 text-sm font-medium">
                    ${product.price}
                  </td>
                  <td className="px-4 py-3 hidden md:table-cell">
                    <div className="flex items-center gap-2">
                      {product.featured && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-amber-500/10 text-amber-600 text-xs">
                          <Star className="w-3 h-3" />
                          Featured
                        </span>
                      )}
                      {product.newArrival && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-green-500/10 text-green-600 text-xs">
                          <TrendingUp className="w-3 h-3" />
                          New
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className="p-2 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                        aria-label={`Edit ${product.name}`}
                      >
                        <Edit className="w-4 h-4" />
                      </Link>
                      {deleteConfirm === product.id ? (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleDelete(product.id)}
                            className="px-2 py-1 bg-destructive text-white text-xs hover:bg-destructive/90 transition-colors"
                          >
                            Confirm
                          </button>
                          <button
                            onClick={() => setDeleteConfirm(null)}
                            className="px-2 py-1 bg-muted text-xs hover:bg-muted/80 transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => setDeleteConfirm(product.id)}
                          className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                          aria-label={`Delete ${product.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {filteredProducts.length === 0 && (
          <div className="p-8 text-center text-muted-foreground">
            <p>No products found</p>
          </div>
        )}
      </div>

      <div className="mt-4 text-sm text-muted-foreground">
        Showing {filteredProducts.length} of {products.length} products
      </div>
    </div>
  )
}
