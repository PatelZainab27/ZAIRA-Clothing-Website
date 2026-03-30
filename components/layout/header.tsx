"use client"

import Link from "next/link"
import { useState } from "react"
import { ShoppingBag, Heart, Menu, X, Search, User, Settings, Sun, Moon } from "lucide-react"
import { useCart } from "@/lib/cart-context"
import { useWishlist } from "@/lib/wishlist-context"
import { useAuth } from "@/lib/auth-context"
import { useTheme } from "@/lib/theme-context"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { totalItems } = useCart()
  const { items: wishlistItems } = useWishlist()
  const { user, isAuthenticated } = useAuth()
  const { theme, toggleTheme } = useTheme()

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2 -ml-2"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link 
              href="/shop" 
              className="text-sm tracking-wide uppercase hover:text-accent transition-colors"
            >
              Shop
            </Link>
            <Link 
              href="/shop?category=new" 
              className="text-sm tracking-wide uppercase hover:text-accent transition-colors"
            >
              New Arrivals
            </Link>
          </nav>

          {/* Logo */}
          <Link 
            href="/" 
            className="font-serif text-2xl md:text-3xl tracking-[0.2em] font-medium"
          >
            ZAIRA
          </Link>

          {/* Icons */}
          <div className="flex items-center gap-2 md:gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 hover:text-accent transition-colors"
              aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" />
              ) : (
                <Sun className="w-5 h-5" />
              )}
            </button>
            {user?.isAdmin && (
              <Link 
                href="/admin" 
                className="hidden md:block p-2 hover:text-accent transition-colors"
                aria-label="Admin"
              >
                <Settings className="w-5 h-5" />
              </Link>
            )}
            <Link 
              href={isAuthenticated ? "/login" : "/login"} 
              className="hidden md:block p-2 hover:text-accent transition-colors"
              aria-label={isAuthenticated ? "Account" : "Login"}
            >
              <User className="w-5 h-5" />
            </Link>
            <Link 
              href="/shop" 
              className="hidden md:block p-2 hover:text-accent transition-colors"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </Link>
            <Link 
              href="/wishlist" 
              className="p-2 hover:text-accent transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistItems.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] flex items-center justify-center">
                  {wishlistItems.length}
                </span>
              )}
            </Link>
            <Link 
              href="/cart" 
              className="p-2 hover:text-accent transition-colors relative"
              aria-label="Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-primary text-primary-foreground text-[10px] flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-t border-border">
          <nav className="flex flex-col px-4 py-6 gap-4">
            <Link 
              href="/shop" 
              onClick={() => setIsMenuOpen(false)}
              className="text-sm tracking-wide uppercase py-2"
            >
              Shop
            </Link>
            <Link 
              href="/shop?category=new" 
              onClick={() => setIsMenuOpen(false)}
              className="text-sm tracking-wide uppercase py-2"
            >
              New Arrivals
            </Link>
            <Link 
              href="/wishlist" 
              onClick={() => setIsMenuOpen(false)}
              className="text-sm tracking-wide uppercase py-2"
            >
              Wishlist
            </Link>
            <Link 
              href={isAuthenticated ? "/login" : "/login"}
              onClick={() => setIsMenuOpen(false)}
              className="text-sm tracking-wide uppercase py-2"
            >
              {isAuthenticated ? "Account" : "Login"}
            </Link>
            {user?.isAdmin && (
              <Link 
                href="/admin"
                onClick={() => setIsMenuOpen(false)}
                className="text-sm tracking-wide uppercase py-2"
              >
                Admin Panel
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}
