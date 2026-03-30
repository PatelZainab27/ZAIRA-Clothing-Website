"use client"

import Link from "next/link"
import { useAuth } from "@/lib/auth-context"
import { LogOut, Menu, Store, User } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

export function AdminHeader() {
  const { user, logout, isAuthenticated } = useAuth()
  const router = useRouter()
  const [showMobileMenu, setShowMobileMenu] = useState(false)

  const handleLogout = () => {
    logout()
    router.push("/login")
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-primary text-primary-foreground border-b border-primary/20">
      <div className="flex items-center justify-between h-full px-4 md:px-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowMobileMenu(!showMobileMenu)}
            className="md:hidden p-2 hover:bg-primary-foreground/10 transition-colors"
            aria-label="Toggle menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          <Link href="/admin" className="font-serif text-xl tracking-[0.15em]">
            ZAIRA
          </Link>
          <span className="hidden sm:block text-xs tracking-wider uppercase opacity-60 border-l border-primary-foreground/30 pl-4">
            Admin Panel
          </span>
        </div>

        <div className="flex items-center gap-2 md:gap-4">
          <Link
            href="/"
            className="flex items-center gap-2 px-3 py-1.5 text-xs tracking-wider uppercase hover:bg-primary-foreground/10 transition-colors"
          >
            <Store className="w-4 h-4" />
            <span className="hidden sm:inline">View Store</span>
          </Link>

          {isAuthenticated && user ? (
            <div className="flex items-center gap-3">
              <div className="hidden md:flex items-center gap-2 text-sm">
                <User className="w-4 h-4" />
                <span>{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-1.5 text-xs tracking-wider uppercase hover:bg-primary-foreground/10 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="flex items-center gap-2 px-3 py-1.5 text-xs tracking-wider uppercase hover:bg-primary-foreground/10 transition-colors"
            >
              <User className="w-4 h-4" />
              <span>Login</span>
            </Link>
          )}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {showMobileMenu && (
        <div 
          className="fixed inset-0 top-16 bg-black/50 md:hidden z-40"
          onClick={() => setShowMobileMenu(false)}
        />
      )}
    </header>
  )
}
