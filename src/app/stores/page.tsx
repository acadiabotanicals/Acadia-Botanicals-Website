import React from 'react'
import { MapPin, Clock, Phone, Mail, Navigation } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { STORE_LOCATIONS } from '@/lib/constants'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Store Locations',
  description: 'Visit Acadia Botanicals retail stores in Penfield NY, Victor NY, and Stroudsburg PA. In-store pickup available.',
}

export default function StoresPage() {
  return (
    <div className="pt-20 md:pt-24 bg-cream min-h-screen">
      {/* Header */}
      <div className="bg-forest grain-overlay py-12 md:py-16">
        <div className="container-wide text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-3">
            Our Stores
          </h1>
          <p className="font-sans text-cream/70 max-w-xl mx-auto">
            Visit us in person for expert guidance, product sampling, and same-day pickup.
            Our knowledgeable staff is ready to help.
          </p>
        </div>
      </div>

      {/* Store cards */}
      <div className="container-wide py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {STORE_LOCATIONS.map((store) => (
            <Card key={store.id} className="overflow-hidden border-cream-300 hover-lift">
              {/* Map placeholder */}
              <div className="h-48 bg-gradient-to-br from-forest-100 to-forest-200 flex items-center justify-center relative">
                <MapPin className="h-12 w-12 text-forest/30" />
                <Badge className="absolute top-3 right-3 bg-green-500 text-white">Open Now</Badge>
              </div>
              <CardContent className="p-6 space-y-4">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-charcoal">{store.fullName}</h2>
                  <p className="font-sans text-sm text-charcoal-light mt-1">{store.address}</p>
                  <p className="font-sans text-sm text-charcoal-light">{store.city}, {store.state} {store.zip}</p>
                </div>

                <Separator />

                <div className="space-y-2">
                  <h3 className="font-sans text-sm font-semibold text-charcoal flex items-center gap-2">
                    <Clock className="h-4 w-4 text-forest" /> Store Hours
                  </h3>
                  {Object.entries(store.hours).map(([day, hours]) => (
                    <div key={day} className="flex justify-between font-sans text-sm">
                      <span className="text-charcoal-light capitalize">{day}</span>
                      <span className="text-charcoal">{hours.open} - {hours.close}</span>
                    </div>
                  ))}
                </div>

                <Separator />

                <div className="space-y-2">
                  <a href={`tel:${store.phone}`} className="flex items-center gap-2 font-sans text-sm text-charcoal hover:text-forest transition-colors">
                    <Phone className="h-4 w-4 text-forest" /> {store.phone}
                  </a>
                  <a href={`mailto:${store.email}`} className="flex items-center gap-2 font-sans text-sm text-charcoal hover:text-forest transition-colors">
                    <Mail className="h-4 w-4 text-forest" /> {store.email}
                  </a>
                </div>

                <Button className="w-full" asChild>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${store.address}, ${store.city}, ${store.state} ${store.zip}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <Navigation className="h-4 w-4" /> Get Directions
                  </a>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Pickup info section */}
        <div className="mt-16 bg-forest/5 rounded-2xl p-8 md:p-12 text-center">
          <h2 className="font-serif text-3xl font-bold text-forest mb-4">In-Store Pickup</h2>
          <p className="font-sans text-charcoal-light max-w-2xl mx-auto mb-6">
            Order online and pick up at any of our locations. Your order will be ready within 2 hours
            during business hours. You&apos;ll receive a notification when it&apos;s ready.
          </p>
          <Button asChild size="lg">
            <a href="/products">Shop Now for Pickup</a>
          </Button>
        </div>
      </div>
    </div>
  )
}
