"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { Star, ShoppingBag, FlaskConical, Truck, MapPin, Plus, Minus, Heart, Share2, RotateCcw, ShieldCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'
import { STORE_LOCATIONS } from '@/lib/constants'
import type { Product } from '@/types/database'

interface ProductDetailProps {
  product: Omit<Product, 'id' | 'created_at' | 'updated_at'> & { id?: string }
}

export function ProductDetail({ product }: ProductDetailProps) {
  const [selectedVariant, setSelectedVariant] = useState(product.variants[0])
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)
  const addItem = useCartStore((s) => s.addItem)
  const setCartOpen = useCartStore((s) => s.setIsOpen)

  const handleAddToCart = () => {
    addItem({
      productId: product.id || product.slug,
      variantId: selectedVariant.id,
      name: product.name,
      image: product.images[0] || '',
      price: selectedVariant.price,
      size: selectedVariant.size,
      quantity,
      slug: product.slug,
    })
    setCartOpen(true)
  }

  const potencyColors = {
    beginner: 'bg-green-100 text-green-800 border-green-200',
    moderate: 'bg-amber-100 text-amber-800 border-amber-200',
    advanced: 'bg-red-100 text-red-800 border-red-200',
  }

  const potencyWidth = {
    beginner: 'w-1/3',
    moderate: 'w-2/3',
    advanced: 'w-full',
  }

  return (
    <div className="container-wide py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left: Image */}
        <div className="space-y-4">
          <div className="aspect-square bg-gradient-to-br from-cream-200 to-cream-300 rounded-2xl flex items-center justify-center relative overflow-hidden">
            <div className="w-48 h-48 rounded-full bg-forest/5 flex items-center justify-center">
              <ShoppingBag className="h-24 w-24 text-forest/15" />
            </div>
            {product.lab_tested && (
              <div className="absolute top-4 left-4">
                <Badge variant="gold" className="gap-1 text-sm px-3 py-1">
                  <FlaskConical className="h-4 w-4" /> Lab Tested
                </Badge>
              </div>
            )}
            {product.compare_at_price && (
              <div className="absolute top-4 right-4">
                <Badge variant="destructive" className="bg-red-500 text-sm px-3 py-1">
                  Save {formatPrice(product.compare_at_price - selectedVariant.price)}
                </Badge>
              </div>
            )}
          </div>
        </div>

        {/* Right: Details */}
        <div className="space-y-6">
          {/* Breadcrumb */}
          <nav className="font-sans text-xs text-charcoal-light">
            <Link href="/products" className="hover:text-forest transition-colors">Products</Link>
            <span className="mx-2">/</span>
            <Link href={`/products?category=${product.category}`} className="hover:text-forest transition-colors capitalize">{product.category}</Link>
            <span className="mx-2">/</span>
            <span className="text-charcoal">{product.name}</span>
          </nav>

          {/* Title & rating */}
          <div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-charcoal mb-2">{product.name}</h1>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-cream-400'}`} />
                ))}
              </div>
              <span className="font-sans text-sm text-charcoal-light">
                {product.rating} ({product.review_count} reviews)
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="font-serif text-3xl font-bold text-forest">{formatPrice(selectedVariant.price)}</span>
            {product.compare_at_price && (
              <span className="font-sans text-lg text-charcoal-light line-through">{formatPrice(product.compare_at_price)}</span>
            )}
            {product.is_subscription_eligible && (
              <Badge variant="gold" className="text-xs">Subscribe & Save 15%</Badge>
            )}
          </div>

          <p className="font-sans text-charcoal-light leading-relaxed">{product.short_description}</p>

          {/* Effect tags */}
          <div className="flex flex-wrap gap-2">
            {product.effect_tags.map((tag) => (
              <Badge key={tag} variant="outline" className="text-sm">{tag}</Badge>
            ))}
          </div>

          {/* Potency indicator */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-sans text-sm font-medium text-charcoal">Potency Level</span>
              <Badge className={potencyColors[product.potency_level]}>{product.potency_level}</Badge>
            </div>
            <div className="w-full bg-cream-300 rounded-full h-2">
              <div className={`h-2 rounded-full bg-forest transition-all ${potencyWidth[product.potency_level]}`} />
            </div>
          </div>

          <Separator />

          {/* Variant selector */}
          <div>
            <Label className="font-sans text-sm font-medium text-charcoal mb-3 block">Size / Variant</Label>
            <RadioGroup
              value={selectedVariant.id}
              onValueChange={(val) => {
                const v = product.variants.find((v) => v.id === val)
                if (v) setSelectedVariant(v)
              }}
              className="grid grid-cols-2 gap-2"
            >
              {product.variants.map((variant) => (
                <Label
                  key={variant.id}
                  htmlFor={variant.id}
                  className={`flex items-center justify-between rounded-lg border-2 p-3 cursor-pointer transition-all ${
                    selectedVariant.id === variant.id
                      ? 'border-forest bg-forest/5'
                      : 'border-cream-300 hover:border-forest/30'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <RadioGroupItem value={variant.id} id={variant.id} />
                    <span className="font-sans text-sm">{variant.size}</span>
                  </div>
                  <span className="font-sans text-sm font-semibold">{formatPrice(variant.price)}</span>
                </Label>
              ))}
            </RadioGroup>
          </div>

          {/* Quantity & Add to cart */}
          <div className="flex gap-4">
            <div className="flex items-center border border-cream-300 rounded-lg">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-3 py-2 hover:bg-cream-300 transition-colors rounded-l-lg"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="px-4 font-sans font-medium">{quantity}</span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-3 py-2 hover:bg-cream-300 transition-colors rounded-r-lg"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
            <Button onClick={handleAddToCart} size="lg" className="flex-1 flex items-center gap-2">
              <ShoppingBag className="h-5 w-5" /> Add to Cart
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => setIsWishlisted(!isWishlisted)}
              className={isWishlisted ? 'text-red-500 border-red-200' : ''}
              aria-label="Add to wishlist"
            >
              <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-current' : ''}`} />
            </Button>
          </div>

          {/* Store availability */}
          <div className="bg-cream-200 rounded-xl p-4 space-y-2">
            <h4 className="font-sans text-sm font-semibold text-charcoal flex items-center gap-2">
              <MapPin className="h-4 w-4 text-forest" /> Store Availability
            </h4>
            {STORE_LOCATIONS.map((store) => (
              <div key={store.id} className="flex items-center justify-between py-1">
                <span className="font-sans text-sm text-charcoal-light">{store.name}, {store.state}</span>
                <Badge variant="success" className="text-[10px]">In Stock</Badge>
              </div>
            ))}
            <div className="flex items-center justify-between py-1">
              <span className="font-sans text-sm text-charcoal-light flex items-center gap-1">
                <Truck className="h-3 w-3" /> Warehouse (Shipping)
              </span>
              <Badge variant="success" className="text-[10px]">In Stock</Badge>
            </div>
          </div>

          {/* Trust signals */}
          <div className="grid grid-cols-3 gap-4 text-center">
            <div className="flex flex-col items-center gap-1">
              <Truck className="h-5 w-5 text-forest" />
              <span className="font-sans text-[10px] text-charcoal-light">Free shipping $75+</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <ShieldCheck className="h-5 w-5 text-forest" />
              <span className="font-sans text-[10px] text-charcoal-light">GMP Certified</span>
            </div>
            <div className="flex flex-col items-center gap-1">
              <RotateCcw className="h-5 w-5 text-forest" />
              <span className="font-sans text-[10px] text-charcoal-light">30-day returns</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs section */}
      <div className="mt-16">
        <Tabs defaultValue="description" className="w-full">
          <TabsList className="w-full justify-start bg-cream-200 rounded-xl p-1">
            <TabsTrigger value="description" className="rounded-lg">Description</TabsTrigger>
            <TabsTrigger value="reviews" className="rounded-lg">Reviews ({product.review_count})</TabsTrigger>
            <TabsTrigger value="shipping" className="rounded-lg">Shipping & Returns</TabsTrigger>
          </TabsList>
          <TabsContent value="description" className="mt-6">
            <div className="prose prose-lg max-w-none">
              <p className="font-sans text-charcoal-light leading-relaxed">{product.description}</p>
              {product.strain_type && (
                <div className="mt-4 bg-cream-200 rounded-xl p-6">
                  <h4 className="font-serif text-lg font-semibold text-charcoal mb-2">Strain Information</h4>
                  <p className="font-sans text-sm text-charcoal-light">Strain/Type: {product.strain_type}</p>
                </div>
              )}
            </div>
          </TabsContent>
          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-6">
              <div className="flex items-center gap-4 bg-cream-200 rounded-xl p-6">
                <div className="text-center">
                  <div className="font-serif text-4xl font-bold text-forest">{product.rating}</div>
                  <div className="flex items-center gap-0.5 mt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`h-4 w-4 ${i < Math.floor(product.rating) ? 'fill-gold text-gold' : 'text-cream-400'}`} />
                    ))}
                  </div>
                  <p className="font-sans text-xs text-charcoal-light mt-1">{product.review_count} reviews</p>
                </div>
                <Separator orientation="vertical" className="h-16" />
                <div className="flex-1">
                  <p className="font-sans text-sm text-charcoal-light">
                    Reviews are loaded from your Supabase database. Connect your Supabase instance to display real customer reviews.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="shipping" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-cream-200 rounded-xl p-6">
                <h4 className="font-serif text-lg font-semibold text-charcoal mb-3 flex items-center gap-2">
                  <Truck className="h-5 w-5 text-forest" /> Shipping
                </h4>
                <ul className="font-sans text-sm text-charcoal-light space-y-2">
                  <li>Free standard shipping on orders over $75</li>
                  <li>Standard shipping: 3-5 business days</li>
                  <li>Express shipping: 1-2 business days</li>
                  <li>Ships from our central warehouse</li>
                </ul>
              </div>
              <div className="bg-cream-200 rounded-xl p-6">
                <h4 className="font-serif text-lg font-semibold text-charcoal mb-3 flex items-center gap-2">
                  <RotateCcw className="h-5 w-5 text-forest" /> Returns
                </h4>
                <ul className="font-sans text-sm text-charcoal-light space-y-2">
                  <li>30-day return policy on unopened products</li>
                  <li>Contact support for return authorization</li>
                  <li>Refunds processed within 5-7 business days</li>
                  <li>Return shipping is the customer&apos;s responsibility</li>
                </ul>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Frequently bought together */}
      <div className="mt-16">
        <h2 className="font-serif text-2xl font-bold text-charcoal mb-6">Frequently Bought Together</h2>
        <p className="font-sans text-sm text-charcoal-light">
          Related product recommendations will appear here when connected to your Supabase database.
        </p>
      </div>
    </div>
  )
}
