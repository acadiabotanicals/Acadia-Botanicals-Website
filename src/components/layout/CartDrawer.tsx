"use client"

import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'

export function CartDrawer() {
  const { items, isOpen, setIsOpen, updateQuantity, removeItem, getTotal, getLoyaltyPoints } = useCartStore()
  const total = getTotal()
  const points = getLoyaltyPoints()

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="flex flex-col w-full sm:max-w-md bg-cream">
        <SheetHeader>
          <SheetTitle className="font-serif text-2xl text-forest flex items-center gap-2">
            <ShoppingBag className="h-5 w-5" />
            Your Cart
          </SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
            <ShoppingBag className="h-16 w-16 text-cream-400 mb-4" />
            <h3 className="font-serif text-xl text-charcoal mb-2">Your cart is empty</h3>
            <p className="font-sans text-sm text-charcoal-light mb-6">
              Discover our premium botanical products
            </p>
            <Button onClick={() => setIsOpen(false)} asChild>
              <Link href="/products">Shop Now</Link>
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto py-4 space-y-4">
              {items.map((item) => (
                <div key={`${item.productId}-${item.variantId}`} className="flex gap-4 bg-white rounded-lg p-3">
                  <div className="w-20 h-20 bg-cream-300 rounded-md flex-shrink-0 flex items-center justify-center overflow-hidden">
                    <ShoppingBag className="h-8 w-8 text-cream-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-serif text-sm font-semibold text-charcoal hover:text-forest transition-colors line-clamp-1"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.name}
                    </Link>
                    <p className="font-sans text-xs text-charcoal-light">{item.size}</p>
                    <p className="font-sans text-sm font-semibold text-forest mt-1">{formatPrice(item.price)}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)}
                        className="w-7 h-7 rounded-full border border-cream-400 flex items-center justify-center hover:bg-cream-300 transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="font-sans text-sm font-medium w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)}
                        className="w-7 h-7 rounded-full border border-cream-400 flex items-center justify-center hover:bg-cream-300 transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                      <button
                        onClick={() => removeItem(item.productId, item.variantId)}
                        className="ml-auto text-charcoal-light hover:text-red-500 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t border-cream-300 pt-4 space-y-4">
              {points > 0 && (
                <div className="bg-gold/10 rounded-lg px-4 py-2 text-center">
                  <p className="font-sans text-sm text-gold-600">
                    You&apos;ll earn <span className="font-bold">{points} loyalty points</span> on this order
                  </p>
                </div>
              )}
              <div className="flex justify-between items-center">
                <span className="font-serif text-lg text-charcoal">Subtotal</span>
                <span className="font-serif text-xl font-bold text-forest">{formatPrice(total)}</span>
              </div>
              <p className="font-sans text-xs text-charcoal-light">
                Shipping & taxes calculated at checkout
              </p>
              <Button className="w-full" size="lg" onClick={() => setIsOpen(false)} asChild>
                <Link href="/checkout" className="flex items-center gap-2">
                  Checkout <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" className="w-full" onClick={() => setIsOpen(false)} asChild>
                <Link href="/cart">View Full Cart</Link>
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  )
}
