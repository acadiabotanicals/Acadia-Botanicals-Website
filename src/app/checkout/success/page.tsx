import React from 'react'
import Link from 'next/link'
import { CheckCircle, Package, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function CheckoutSuccessPage() {
  return (
    <div className="pt-20 md:pt-24 bg-cream min-h-screen flex items-center justify-center">
      <div className="container-wide max-w-lg text-center py-20">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
          <CheckCircle className="h-10 w-10 text-green-600" />
        </div>
        <h1 className="font-serif text-4xl font-bold text-charcoal mb-4">Order Confirmed!</h1>
        <p className="font-sans text-charcoal-light mb-8">
          Thank you for your order. You&apos;ll receive a confirmation email shortly with your order details and tracking information.
        </p>
        <div className="bg-white rounded-xl border border-cream-300 p-6 mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Package className="h-5 w-5 text-forest" />
            <span className="font-sans text-sm font-medium text-charcoal">What&apos;s Next?</span>
          </div>
          <p className="font-sans text-sm text-charcoal-light">
            Check your email for order confirmation and tracking updates. For pickup orders, we&apos;ll notify you when your order is ready.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild size="lg">
            <Link href="/products" className="flex items-center gap-2">Continue Shopping <ArrowRight className="h-4 w-4" /></Link>
          </Button>
          <Button variant="outline" asChild size="lg">
            <Link href="/account">View Order History</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
