import { notFound } from 'next/navigation'
import { ProductDetail } from '@/components/products/ProductDetail'
import { SEED_PRODUCTS } from '@/lib/seed-data'
import type { Metadata } from 'next'

interface Props {
  params: { slug: string }
}

export function generateStaticParams() {
  return SEED_PRODUCTS.map((product) => ({
    slug: product.slug,
  }))
}

export function generateMetadata({ params }: Props): Metadata {
  const product = SEED_PRODUCTS.find((p) => p.slug === params.slug)
  if (!product) return { title: 'Product Not Found' }

  return {
    title: product.name,
    description: product.short_description,
  }
}

export default function ProductPage({ params }: Props) {
  const product = SEED_PRODUCTS.find((p) => p.slug === params.slug)

  if (!product) {
    notFound()
  }

  return (
    <div className="pt-20 md:pt-24 bg-cream min-h-screen">
      <ProductDetail product={product} />
    </div>
  )
}
