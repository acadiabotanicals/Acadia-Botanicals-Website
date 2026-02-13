"use client"

import React from 'react'
import Link from 'next/link'
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, ArrowLeft, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'
import type { Metadata } from 'next'

export default function CartPage() {
  const { items, updateQuantity, removeItem, getTotal, getLoyaltyPoints } = useCartStore()
  const total = getTotal()
  const points = getLoyaltyPoints()

  return (
    <div className="pt-20 md:pt-24 bg-cream min-h-screen">
      <div className="container-wide py-8 md:py-12">
        <h1 className="font-serif text-4xl font-bold text-charcoal mb-8">Shopping Cart</h1>

        {items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="h-20 w-20 text-cream-400 mx-auto mb-6" />
            <h2 className="font-serif text-2xl text-charcoal mb-2">Your cart is empty</h2>
            <p className="font-sans text-charcoal-light mb-8">
              Looks like you haven&apos;t added any products yet. Explore our collection!
            </p>
            <Button asChild size="lg">
              <Link href="/products" className="flex items-center gap-2">
                <ArrowLeft className="h-4 w-4" /> Continue Shopping
              </Link>
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <div key={`${item.productId}-${item.variantId}`} className="bg-white rounded-xl p-4 md:p-6 flex gap-4 md:gap-6 border border-cream-300">
                  <div className="w-24 h-24 md:w-32 md:h-32 bg-cream-200 rounded-lg flex-shrink-0 flex items-center justify-center">
                    <ShoppingBag className="h-10 w-10 text-cream-400" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <div>
                        <Link href={`/products/${item.slug}`} className="font-serif text-lg font-semibold text-charcoal hover:text-forest transition-colors">
                          {item.name}
                        </Link>
                        <p className="font-sans text-sm text-charcoal-light">{item.size}</p>
                      </div>
                      <button onClick={() => removeItem(item.productId, item.variantId)} className="text-charcoal-light hover:text-red-500 transition-colors p-1" aria-label="Remove item">
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                    <div className="flex items-center justify-between mt-4">
                      <div className="flex items-center border border-cream-300 rounded-lg">
                        <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity - 1)} className="px-3 py-2 hover:bg-cream-200 transition-colors rounded-l-lg" aria-label="Decrease">
                          <Minus className="h-4 w-4" />
                        </button>
                        <span className="px-4 font-sans font-medium min-w-[40px] text-center">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.productId, item.variantId, item.quantity + 1)} className="px-3 py-2 hover:bg-cream-200 transition-colors rounded-r-lg" aria-label="Increase">
                          <Plus className="h-4 w-4" />
                        </button>
                      </div>
                      <span className="font-serif text-xl font-bold text-forest">{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  </div>
                </div>
              ))}
              <Link href="/products" className="inline-flex items-center gap-2 font-sans text-sm text-forest hover:text-forest-600 transition-colors mt-4">
                <ArrowLeft className="h-4 w-4" /> Continue Shopping
              </Link>
            </div>

            {/* Order summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-xl border border-cream-300 p-6 sticky top-24 space-y-4">
                <h2 className="font-serif text-xl font-bold text-charcoal">Order Summary</h2>
                <Separator />
                <div className="space-y-2">
                  <div className="flex justify-between font-sans text-sm">
                    <span className="text-charcoal-light">Subtotal ({items.length} items)</span>
                    <span className="text-charcoal font-medium">{formatPrice(total)}</span>
                  </div>
                  <div className="flex justify-between font-sans text-sm">
                    <span className="text-charcoal-light">Shipping</span>
                    <span className="text-charcoal font-medium">{total >= 7500 ? 'Free' : 'Calculated at checkout'}</span>
                  </div>
                  {total < 7500 && (
                    <p className="font-sans text-xs text-gold-600">
                      Add {formatPrice(7500 - total)} more for free shipping!
                    </p>
                  )}
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="font-serif text-lg font-bold text-charcoal">Total</span>
                  <span className="font-serif text-2xl font-bold text-forest">{formatPrice(total)}</span>
                </div>
                {points > 0 && (
                  <div className="bg-gold/10 rounded-lg px-4 py-2 text-center">
                    <p className="font-sans text-sm text-gold-600">
                      You&apos;ll earn <span className="font-bold">{points} loyalty points</span>
                    </p>
                  </div>
                )}
                <Button asChild size="lg" className="w-full">
                  <Link href="/checkout" className="flex items-center gap-2">
                    Proceed to Checkout <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
