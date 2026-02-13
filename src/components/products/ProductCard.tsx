"use client"

import React from 'react'
import Link from 'next/link'
import { Star, ShoppingBag, FlaskConical, MapPin } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'
import type { Product } from '@/types/database'

interface ProductCardProps {
  product: Omit<Product, 'id' | 'created_at' | 'updated_at'> & { id?: string }
  index?: number
}

const effectVariantMap: Record<string, 'energy' | 'relaxation' | 'focus' | 'sleep' | 'default'> = {
  'Energy': 'energy',
  'Relaxation': 'relaxation',
  'Focus': 'focus',
  'Sleep': 'sleep',
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem)
  const setCartOpen = useCartStore((s) => s.setIsOpen)
  const defaultVariant = product.variants[0]

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (!defaultVariant) return
    addItem({
      productId: product.id || product.slug,
      variantId: defaultVariant.id,
      name: product.name,
      image: product.images[0] || '',
      price: defaultVariant.price,
      size: defaultVariant.size,
      quantity: 1,
      slug: product.slug,
    })
    setCartOpen(true)
  }

  const potencyColors = {
    beginner: 'bg-green-100 text-green-800',
    moderate: 'bg-amber-100 text-amber-800',
    advanced: 'bg-red-100 text-red-800',
  }

  return (
    <Link href={`/products/${product.slug}`} className="group block">
      <div className="bg-white rounded-xl border border-cream-300 overflow-hidden hover-lift transition-all duration-300 hover:border-gold/30">
        {/* Image area */}
        <div className="relative aspect-square bg-gradient-to-br from-cream-200 to-cream-300 overflow-hidden">
          {/* Placeholder botanical illustration */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 rounded-full bg-forest/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
              <ShoppingBag className="h-12 w-12 text-forest/20" />
            </div>
          </div>

          {/* Badges overlay */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5">
            {product.lab_tested && (
              <Badge variant="gold" className="gap-1">
                <FlaskConical className="h-3 w-3" /> Lab Tested
              </Badge>
            )}
            {product.compare_at_price && (
              <Badge variant="destructive" className="bg-red-500">
                Sale
              </Badge>
            )}
          </div>

          {/* Quick add button */}
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
            <Button onClick={handleQuickAdd} className="w-full shadow-lg" size="sm">
              <ShoppingBag className="h-4 w-4 mr-2" /> Quick Add
            </Button>
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          {/* Category */}
          <p className="font-sans text-[10px] uppercase tracking-wider text-charcoal-light mb-1">
            {product.category}{product.subcategory ? ` / ${product.subcategory}` : ''}
          </p>

          {/* Name */}
          <h3 className="font-serif text-lg font-semibold text-charcoal mb-1 line-clamp-1 group-hover:text-forest transition-colors">
            {product.name}
          </h3>

          {/* Short description */}
          <p className="font-sans text-xs text-charcoal-light mb-3 line-clamp-2">
            {product.short_description}
          </p>

          {/* Effect tags */}
          <div className="flex flex-wrap gap-1 mb-3">
            {product.effect_tags.slice(0, 3).map((tag) => (
              <Badge key={tag} variant={effectVariantMap[tag] || 'secondary'} className="text-[10px] px-2 py-0">
                {tag}
              </Badge>
            ))}
            <Badge className={`text-[10px] px-2 py-0 ${potencyColors[product.potency_level]}`}>
              {product.potency_level}
            </Badge>
          </div>

          {/* Rating */}
          <div className="flex items-center gap-1 mb-3">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3.5 w-3.5 ${i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-cream-400'}`}
                />
              ))}
            </div>
            <span className="font-sans text-xs text-charcoal-light">
              {product.rating} ({product.review_count})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-serif text-xl font-bold text-forest">
              {formatPrice(product.price)}
            </span>
            {product.compare_at_price && (
              <span className="font-sans text-sm text-charcoal-light line-through">
                {formatPrice(product.compare_at_price)}
              </span>
            )}
          </div>

          {/* Store availability hint */}
          <div className="mt-2 flex items-center gap-1 text-green-600">
            <MapPin className="h-3 w-3" />
            <span className="font-sans text-[10px]">Available for pickup</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
