"use client"

import { useState } from "react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [subscribed, setSubscribed] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubscribed(true)
      setEmail("")
    }
  }

  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-2">
          Stay Connected
        </p>
        <h2 className="font-serif text-3xl md:text-4xl tracking-tight mb-4">
          Join the ZAIRA World
        </h2>
        <p className="text-muted-foreground mb-8 max-w-md mx-auto">
          Subscribe to receive exclusive updates, early access to new collections, and special offers.
        </p>

        {subscribed ? (
          <div className="bg-background p-8">
            <p className="text-lg font-medium mb-2">Thank you for subscribing</p>
            <p className="text-sm text-muted-foreground">
              You&apos;ll be the first to know about our latest collections and exclusive offers.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="flex-1 bg-background border border-border px-4 py-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:border-foreground transition-colors"
              required
            />
            <button
              type="submit"
              className="bg-primary text-primary-foreground px-8 py-4 text-sm tracking-wider uppercase hover:bg-primary/90 transition-colors whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  )
}
