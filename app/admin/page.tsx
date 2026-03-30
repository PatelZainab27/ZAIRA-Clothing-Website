"use client"

import { useAdminProducts } from "@/lib/admin-products-context"
import { Package, Layers, Star, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function AdminDashboard() {
  const { products, categories } = useAdminProducts()

  const stats = [
    {
      label: "Total Products",
      value: products.length,
      icon: Package,
      color: "bg-blue-500/10 text-blue-600"
    },
    {
      label: "Categories",
      value: categories.length - 1, // Exclude "All"
      icon: Layers,
      color: "bg-purple-500/10 text-purple-600"
    },
    {
      label: "Featured",
      value: products.filter(p => p.featured).length,
      icon: Star,
      color: "bg-amber-500/10 text-amber-600"
    },
    {
      label: "New Arrivals",
      value: products.filter(p => p.newArrival).length,
      icon: TrendingUp,
      color: "bg-green-500/10 text-green-600"
    }
  ]

  const categoryStats = categories
    .filter(c => c.slug !== "all")
    .map(category => ({
      name: category.name,
      count: products.filter(p => p.category.toLowerCase() === category.slug).length
    }))
    .sort((a, b) => b.count - a.count)

  const recentProducts = [...products]
    .sort((a, b) => parseInt(b.id) - parseInt(a.id))
    .slice(0, 5)

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-serif tracking-wide">Dashboard</h1>
        <p className="text-muted-foreground mt-1">
          Welcome to the ZAIRA admin panel
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-card border border-border p-4 md:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs tracking-wider uppercase text-muted-foreground">
                  {stat.label}
                </p>
                <p className="text-2xl md:text-3xl font-serif mt-2">{stat.value}</p>
              </div>
              <div className={`p-3 ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Category Breakdown */}
        <div className="bg-card border border-border p-6">
          <h2 className="text-lg font-serif tracking-wide mb-4">Products by Category</h2>
          <div className="space-y-3">
            {categoryStats.map((category) => (
              <div key={category.name} className="flex items-center justify-between">
                <span className="text-sm">{category.name}</span>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 bg-muted overflow-hidden">
                    <div 
                      className="h-full bg-primary"
                      style={{ 
                        width: `${(category.count / products.length) * 100}%` 
                      }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-6 text-right">
                    {category.count}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Products */}
        <div className="bg-card border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-serif tracking-wide">Recent Products</h2>
            <Link 
              href="/admin/products"
              className="text-xs tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              View All
            </Link>
          </div>
          <div className="space-y-3">
            {recentProducts.map((product) => (
              <Link
                key={product.id}
                href={`/admin/products/${product.id}`}
                className="flex items-center gap-4 p-2 -mx-2 hover:bg-muted transition-colors"
              >
                <div className="w-12 h-12 bg-muted overflow-hidden flex-shrink-0">
                  <img 
                    src={product.images[0]} 
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{product.name}</p>
                  <p className="text-xs text-muted-foreground">{product.category}</p>
                </div>
                <span className="text-sm font-medium">${product.price}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-8 bg-card border border-border p-6">
        <h2 className="text-lg font-serif tracking-wide mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/products/new"
            className="px-4 py-2 bg-primary text-primary-foreground text-sm tracking-wider uppercase hover:bg-primary/90 transition-colors"
          >
            Add New Product
          </Link>
          <Link
            href="/admin/products"
            className="px-4 py-2 border border-border text-sm tracking-wider uppercase hover:bg-muted transition-colors"
          >
            Manage Products
          </Link>
          <Link
            href="/"
            className="px-4 py-2 border border-border text-sm tracking-wider uppercase hover:bg-muted transition-colors"
          >
            View Store
          </Link>
        </div>
      </div>
    </div>
  )
}
