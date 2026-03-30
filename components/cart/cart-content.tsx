"use client"

import Link from "next/link"
import Image from "next/image"
import { Minus, Plus, X, ShoppingBag } from "lucide-react"
import { useCart } from "@/lib/cart-context"

export function CartContent() {
  const { items, removeItem, updateQuantity, totalPrice } = useCart()

  if (items.length === 0) {
    return (
      <div className="pt-24 md:pt-28 pb-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-20">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground mb-6" />
            <h1 className="font-serif text-3xl md:text-4xl tracking-tight mb-4">
              Your bag is empty
            </h1>
            <p className="text-muted-foreground mb-8">
              Looks like you haven&apos;t added anything to your bag yet.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 text-sm tracking-wider uppercase hover:bg-primary/90 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    )
  }

  const shipping = totalPrice >= 200 ? 0 : 15
  const total = totalPrice + shipping

  return (
    <div className="pt-24 md:pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl md:text-4xl tracking-tight mb-8 md:mb-12">
          Shopping Bag
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          {/* Cart Items */}
          <div className="lg:col-span-2">
            <div className="divide-y divide-border">
              {items.map((item) => (
                <div key={`${item.product.id}-${item.size}`} className="py-6 first:pt-0">
                  <div className="flex gap-4 md:gap-6">
                    {/* Image */}
                    <Link
                      href={`/product/${item.product.id}`}
                      className="relative w-24 md:w-32 aspect-[3/4] bg-muted shrink-0 overflow-hidden"
                    >
                      <Image
                        src={item.product.images[0]}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="128px"
                      />
                    </Link>

                    {/* Details */}
                    <div className="flex-1 flex flex-col">
                      <div className="flex justify-between gap-4">
                        <div>
                          <Link
                            href={`/product/${item.product.id}`}
                            className="font-medium hover:underline underline-offset-4"
                          >
                            {item.product.name}
                          </Link>
                          <p className="text-sm text-muted-foreground mt-1">
                            Size: {item.size}
                          </p>
                        </div>
                        <button
                          onClick={() => removeItem(item.product.id, item.size)}
                          className="p-1 text-muted-foreground hover:text-foreground transition-colors"
                          aria-label="Remove item"
                        >
                          <X className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="mt-auto flex items-end justify-between">
                        {/* Quantity */}
                        <div className="inline-flex items-center border border-border">
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.size, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                            className="p-2 hover:bg-muted transition-colors disabled:opacity-50"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product.id, item.size, item.quantity + 1)
                            }
                            disabled={item.quantity >= 10}
                            className="p-2 hover:bg-muted transition-colors disabled:opacity-50"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        {/* Price */}
                        <p className="font-medium">
                          ${item.product.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-secondary p-6 md:p-8 sticky top-28">
              <h2 className="text-lg font-medium mb-6">Order Summary</h2>

              <div className="flex flex-col gap-4 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>${totalPrice}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span>{shipping === 0 ? "Free" : `$${shipping}`}</span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-muted-foreground">
                    Free shipping on orders over $200
                  </p>
                )}
                <div className="border-t border-border pt-4 flex justify-between text-base font-medium">
                  <span>Total</span>
                  <span>${total}</span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="mt-6 w-full inline-flex items-center justify-center bg-primary text-primary-foreground py-4 text-sm tracking-wider uppercase hover:bg-primary/90 transition-colors"
              >
                Proceed to Checkout
              </Link>

              <Link
                href="/shop"
                className="mt-3 w-full inline-flex items-center justify-center border border-border py-4 text-sm tracking-wider uppercase hover:border-foreground transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
