"use client"

import Link from "next/link"
import { useState } from "react"

export function Footer() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
    }
  }

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="font-serif text-2xl tracking-[0.2em] font-medium">
              ZAIRA
            </Link>
            <p className="mt-4 text-sm text-primary-foreground/70 leading-relaxed">
              Timeless elegance for the modern individual. Crafted with care, designed to last.
            </p>
          </div>

          {/* Shop Links */}
          <div>
            <h4 className="text-xs tracking-wider uppercase mb-6">Shop</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="/shop?category=outerwear" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Outerwear
                </Link>
              </li>
              <li>
                <Link href="/shop?category=dresses" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Dresses
                </Link>
              </li>
              <li>
                <Link href="/shop?category=tops" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Tops
                </Link>
              </li>
              <li>
                <Link href="/shop?category=accessories" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Accessories
                </Link>
              </li>
            </ul>
          </div>

          {/* Help Links */}
          <div>
            <h4 className="text-xs tracking-wider uppercase mb-6">Help</h4>
            <ul className="flex flex-col gap-3">
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Returns
                </Link>
              </li>
              <li>
                <Link href="#" className="text-sm text-primary-foreground/70 hover:text-primary-foreground transition-colors">
                  Size Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-xs tracking-wider uppercase mb-6">Newsletter</h4>
            <p className="text-sm text-primary-foreground/70 mb-4">
              Subscribe for exclusive updates and offers.
            </p>
            {subscribed ? (
              <p className="text-sm text-primary-foreground">Thank you for subscribing.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="bg-transparent border border-primary-foreground/30 px-4 py-3 text-sm placeholder:text-primary-foreground/50 focus:outline-none focus:border-primary-foreground transition-colors"
                  required
                />
                <button
                  type="submit"
                  className="bg-primary-foreground text-primary px-4 py-3 text-sm tracking-wide uppercase hover:bg-primary-foreground/90 transition-colors"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-primary-foreground/50">
            &copy; {new Date().getFullYear()} ZAIRA. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-xs text-primary-foreground/50 hover:text-primary-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link href="#" className="text-xs text-primary-foreground/50 hover:text-primary-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
