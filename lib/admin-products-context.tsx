"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import { Product, products as initialProducts, categories } from "./products"

interface AdminProductsContextType {
  products: Product[]
  addProduct: (product: Omit<Product, "id">) => void
  updateProduct: (id: string, product: Partial<Product>) => void
  deleteProduct: (id: string) => void
  categories: typeof categories
}

const AdminProductsContext = createContext<AdminProductsContextType | undefined>(undefined)

export function AdminProductsProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts)

  const addProduct = (product: Omit<Product, "id">) => {
    const newId = String(Math.max(...products.map(p => parseInt(p.id))) + 1)
    setProducts(prev => [...prev, { ...product, id: newId }])
  }

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => 
      prev.map(p => p.id === id ? { ...p, ...updates } : p)
    )
  }

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  return (
    <AdminProductsContext.Provider value={{ products, addProduct, updateProduct, deleteProduct, categories }}>
      {children}
    </AdminProductsContext.Provider>
  )
}

export function useAdminProducts() {
  const context = useContext(AdminProductsContext)
  if (context === undefined) {
    throw new Error("useAdminProducts must be used within an AdminProductsProvider")
  }
  return context
}
