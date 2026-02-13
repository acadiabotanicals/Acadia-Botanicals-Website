"use client"

import React from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ProductCard } from '@/components/products/ProductCard'
import { SEED_PRODUCTS } from '@/lib/seed-data'

export function FeaturedProducts() {
  const featured = SEED_PRODUCTS.filter(p => p.is_featured).slice(0, 4)

  return (
    <section className="section-padding bg-white grain-overlay">
      <div className="container-wide">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest mb-4">
              Bestsellers
            </h2>
            <p className="font-sans text-charcoal-light max-w-lg">
              Our most-loved products, chosen by thousands of satisfied customers. Start your wellness journey here.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/products" className="flex items-center gap-2">
              View All Products <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, index) => (
            <ProductCard key={product.slug} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
