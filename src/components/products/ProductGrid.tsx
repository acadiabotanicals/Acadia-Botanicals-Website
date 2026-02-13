import React from 'react'
import { ProductCard } from './ProductCard'
import type { Product } from '@/types/database'

interface ProductGridProps {
  products: (Omit<Product, 'id' | 'created_at' | 'updated_at'> & { id?: string })[]
}

export function ProductGrid({ products }: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="font-serif text-2xl text-charcoal mb-2">No products found</p>
        <p className="font-sans text-charcoal-light">Try adjusting your filters to find what you&apos;re looking for.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {products.map((product, index) => (
        <ProductCard key={product.slug} product={product} index={index} />
      ))}
    </div>
  )
}
