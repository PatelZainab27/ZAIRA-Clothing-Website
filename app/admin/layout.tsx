import { Metadata } from "next"
import { AdminSidebar } from "@/components/admin/admin-sidebar"
import { AdminHeader } from "@/components/admin/admin-header"
import { AdminProductsProvider } from "@/lib/admin-products-context"

export const metadata: Metadata = {
  title: "Admin Dashboard | ZAIRA",
  description: "ZAIRA Admin Dashboard - Manage products and orders"
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <AdminProductsProvider>
      <div className="min-h-screen bg-muted/30">
        <AdminHeader />
        <div className="flex pt-16">
          <AdminSidebar />
          <main className="flex-1 ml-0 md:ml-64 p-4 md:p-8">
            {children}
          </main>
        </div>
      </div>
    </AdminProductsProvider>
  )
}
