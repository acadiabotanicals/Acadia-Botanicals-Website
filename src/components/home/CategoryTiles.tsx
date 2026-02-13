import React from 'react'
import Link from 'next/link'
import { Leaf, Droplets, Flower2, TreePine, Package, ArrowRight } from 'lucide-react'
import { PRODUCT_CATEGORIES } from '@/lib/constants'

const iconMap: Record<string, React.ReactNode> = {
  Leaf: <Leaf className="h-8 w-8" />,
  Droplets: <Droplets className="h-8 w-8" />,
  Flower2: <Flower2 className="h-8 w-8" />,
  TreePine: <TreePine className="h-8 w-8" />,
  Package: <Package className="h-8 w-8" />,
}

export function CategoryTiles() {
  return (
    <section className="section-padding bg-cream">
      <div className="container-wide">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest mb-4">
            Shop by Category
          </h2>
          <p className="font-sans text-charcoal-light max-w-xl mx-auto">
            Explore our curated collection of premium botanical products, each rigorously tested for purity and potency.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {PRODUCT_CATEGORIES.map((category) => (
            <Link
              key={category.id}
              href={category.href}
              className="group relative bg-white rounded-xl p-6 hover-lift border border-cream-300 hover:border-gold/30 transition-all duration-300 text-center"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-forest/5 flex items-center justify-center text-forest group-hover:bg-forest group-hover:text-cream transition-all duration-300">
                {iconMap[category.icon]}
              </div>
              <h3 className="font-serif text-lg font-semibold text-charcoal mb-2">
                {category.name}
              </h3>
              <p className="font-sans text-xs text-charcoal-light leading-relaxed">
                {category.description}
              </p>
              <div className="mt-4 flex items-center justify-center gap-1 text-forest font-sans text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                Browse <ArrowRight className="h-3 w-3" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
