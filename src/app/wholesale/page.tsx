"use client"

import React from 'react'
import { Building2, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'

export default function WholesalePage() {
  return (
    <div className="pt-20 md:pt-24 bg-cream min-h-screen">
      <div className="bg-forest grain-overlay py-16 md:py-24">
        <div className="container-wide text-center">
          <Building2 className="h-12 w-12 text-gold mx-auto mb-6" />
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-4">Wholesale Partners</h1>
          <p className="font-sans text-cream/70 max-w-2xl mx-auto">
            Bring Acadia Botanicals to your retail location, wellness center, or online store. We offer competitive wholesale pricing, dedicated account support, and marketing materials.
          </p>
        </div>
      </div>
      <div className="container-wide py-12">
        <div className="max-w-2xl mx-auto bg-white rounded-xl border border-cream-300 p-8">
          <h2 className="font-serif text-2xl font-bold text-charcoal mb-6">Inquiry Form</h2>
          <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div><Label>Business Name</Label><Input placeholder="Your business name" /></div>
              <div><Label>Contact Name</Label><Input placeholder="Your name" /></div>
              <div><Label>Email</Label><Input type="email" placeholder="you@business.com" /></div>
              <div><Label>Phone</Label><Input type="tel" placeholder="(555) 123-4567" /></div>
            </div>
            <div><Label>Business Type</Label><Input placeholder="Retail store, wellness center, online shop, etc." /></div>
            <div><Label>Tell us about your business</Label><Textarea placeholder="What products are you interested in? Estimated monthly volume?" rows={4} /></div>
            <Button type="submit" size="lg" className="w-full">Submit Inquiry <ArrowRight className="h-4 w-4 ml-2" /></Button>
          </form>
        </div>
      </div>
    </div>
  )
}
