import React from 'react'
import Link from 'next/link'
import { Leaf, FlaskConical, Globe, Heart, Users, Award, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about Acadia Botanicals — our mission, sourcing philosophy, and commitment to quality.',
}

const values = [
  { icon: <FlaskConical className="h-8 w-8" />, title: 'Science-First', description: 'Every product undergoes rigorous third-party lab testing for purity, potency, and safety. We publish COAs for full transparency.' },
  { icon: <Globe className="h-8 w-8" />, title: 'Responsible Sourcing', description: 'We work directly with trusted farmers and suppliers who share our commitment to sustainability and ethical practices.' },
  { icon: <Heart className="h-8 w-8" />, title: 'Customer Wellness', description: 'Your well-being is our purpose. We educate, guide, and support every customer on their unique wellness journey.' },
  { icon: <Users className="h-8 w-8" />, title: 'Community', description: 'We believe in building a community of informed, empowered individuals who take charge of their natural wellness.' },
]

export default function AboutPage() {
  return (
    <div className="pt-20 md:pt-24 bg-cream min-h-screen">
      {/* Hero */}
      <div className="bg-forest grain-overlay py-20 md:py-28">
        <div className="container-wide text-center">
          <Leaf className="h-12 w-12 text-gold mx-auto mb-6" />
          <h1 className="font-serif text-4xl md:text-6xl font-bold text-cream mb-4">Our Story</h1>
          <p className="font-sans text-lg text-cream/70 max-w-2xl mx-auto leading-relaxed">
            Acadia Botanicals was founded on a simple belief: nature provides powerful tools for wellness,
            and science ensures we use them safely and effectively.
          </p>
        </div>
      </div>

      {/* Mission */}
      <div className="section-padding">
        <div className="container-wide max-w-3xl">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest text-center mb-8">Nature. Science. Wellness.</h2>
          <div className="space-y-6 font-sans text-charcoal-light leading-relaxed">
            <p>
              We started Acadia Botanicals because we saw a gap in the market: people wanted access to premium
              botanical products but couldn&apos;t find brands they could trust. Too many products were untested,
              mislabeled, or sold by companies that cared more about profit than purity.
            </p>
            <p>
              We took a different approach. Every product we sell is sourced from verified suppliers,
              manufactured in GMP-certified facilities, and independently lab tested for alkaloid content,
              heavy metals, microbial contamination, and more. We publish Certificates of Analysis because
              we believe transparency builds trust.
            </p>
            <p>
              Today, we serve thousands of customers through our three retail locations in New York and
              Pennsylvania and our online store. Whether you&apos;re new to botanicals or a seasoned enthusiast,
              our knowledgeable team is here to help you find exactly what you need.
            </p>
          </div>
        </div>
      </div>

      {/* Values */}
      <div className="section-padding bg-cream-200 grain-overlay">
        <div className="container-wide">
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-forest text-center mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value) => (
              <div key={value.title} className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-forest/5 flex items-center justify-center text-forest">
                  {value.icon}
                </div>
                <h3 className="font-serif text-xl font-semibold text-charcoal mb-2">{value.title}</h3>
                <p className="font-sans text-sm text-charcoal-light leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lab Testing */}
      <div className="section-padding">
        <div className="container-wide">
          <div className="bg-forest rounded-2xl p-8 md:p-16 text-center grain-overlay">
            <Award className="h-12 w-12 text-gold mx-auto mb-6" />
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-cream mb-4">Lab Tested. GMP Certified.</h2>
            <p className="font-sans text-cream/70 max-w-2xl mx-auto mb-8 leading-relaxed">
              We test every batch for alkaloid content, heavy metals, pesticides, and microbial contamination.
              Our manufacturing partners maintain GMP certification to ensure consistent quality.
            </p>
            <Button variant="gold" size="lg" asChild>
              <Link href="/products" className="flex items-center gap-2">
                Shop with Confidence <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="section-padding bg-cream-200">
        <div className="container-wide text-center">
          <h2 className="font-serif text-3xl font-bold text-forest mb-4">Visit Us In Person</h2>
          <p className="font-sans text-charcoal-light mb-8 max-w-xl mx-auto">
            Our retail locations offer expert guidance, product sampling, and a welcoming atmosphere.
            Come say hello — we&apos;d love to help you find your perfect products.
          </p>
          <Button asChild size="lg">
            <Link href="/stores">Find a Store Near You</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
