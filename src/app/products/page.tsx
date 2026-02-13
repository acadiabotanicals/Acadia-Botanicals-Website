"use client"

import React, { Suspense, useState, useMemo } from 'react'
import { useSearchParams } from 'next/navigation'
import { ProductGrid } from '@/components/products/ProductGrid'
import { ProductFilters } from '@/components/products/ProductFilters'
import { SEED_PRODUCTS } from '@/lib/seed-data'
import { Skeleton } from '@/components/ui/skeleton'

function ProductsContent() {
  const searchParams = useSearchParams()
  const initialCategory = searchParams.get('category')

  const [selectedCategory, setSelectedCategory] = useState<string | null>(initialCategory)
  const [selectedEffects, setSelectedEffects] = useState<string[]>([])
  const [selectedPotency, setSelectedPotency] = useState<string | null>(null)
  const [sortBy, setSortBy] = useState<string>('featured')

  const filteredProducts = useMemo(() => {
    let products = [...SEED_PRODUCTS]

    if (selectedCategory) {
      products = products.filter((p) => p.category === selectedCategory)
    }
    if (selectedEffects.length > 0) {
      products = products.filter((p) =>
        selectedEffects.some((effect) => p.effect_tags.includes(effect))
      )
    }
    if (selectedPotency) {
      products = products.filter((p) => p.potency_level === selectedPotency)
    }

    switch (sortBy) {
      case 'price-asc':
        products.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        products.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        products.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
        products.reverse()
        break
      default:
        products.sort((a, b) => (b.is_featured ? 1 : 0) - (a.is_featured ? 1 : 0))
    }

    return products
  }, [selectedCategory, selectedEffects, selectedPotency, sortBy])

  const clearAll = () => {
    setSelectedCategory(null)
    setSelectedEffects([])
    setSelectedPotency(null)
  }

  return (
    <div className="container-wide py-8 md:py-12">
      <div className="flex items-center justify-between mb-6">
        <div className="lg:hidden" />
        <div className="flex items-center gap-2 ml-auto">
          <span className="font-sans text-sm text-charcoal-light hidden sm:block">Sort by:</span>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="font-sans text-sm border border-cream-300 rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-forest"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
            <option value="newest">Newest</option>
          </select>
        </div>
      </div>

      <div className="flex gap-8">
        <ProductFilters
          selectedCategory={selectedCategory}
          selectedEffects={selectedEffects}
          selectedPotency={selectedPotency}
          onCategoryChange={setSelectedCategory}
          onEffectsChange={setSelectedEffects}
          onPotencyChange={setSelectedPotency}
          onClearAll={clearAll}
          totalResults={filteredProducts.length}
        />
        <div className="flex-1">
          <ProductGrid products={filteredProducts} />
        </div>
      </div>
    </div>
  )
}

function ProductsLoading() {
  return (
    <div className="container-wide py-8 md:py-12">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="aspect-square rounded-xl" />
            <Skeleton className="h-4 w-2/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-6 w-1/3" />
          </div>
        ))}
      </div>
    </div>
  )
}

export default function ProductsPage() {
  return (
    <div className="pt-20 md:pt-24 bg-cream min-h-screen">
      <div className="bg-forest grain-overlay py-12 md:py-16">
        <div className="container-wide text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-3">Our Products</h1>
          <p className="font-sans text-cream/70 max-w-xl mx-auto">
            Explore our curated collection of premium, lab-tested botanical products. Every batch verified for purity and potency.
          </p>
        </div>
      </div>
      <Suspense fallback={<ProductsLoading />}>
        <ProductsContent />
      </Suspense>
    </div>
  )
}
