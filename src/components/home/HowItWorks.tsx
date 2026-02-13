import React from 'react'
import { Search, MapPin, Heart, ArrowRight } from 'lucide-react'

const steps = [
  {
    icon: <Search className="h-8 w-8" />,
    title: 'Browse & Discover',
    description: 'Explore our curated catalog or let our AI guide you to the perfect products for your needs.',
  },
  {
    icon: <MapPin className="h-8 w-8" />,
    title: 'Choose Pickup or Delivery',
    description: 'Pick up at one of our 3 retail locations in NY & PA, or have it shipped right to your door.',
  },
  {
    icon: <Heart className="h-8 w-8" />,
    title: 'Feel the Difference',
    description: 'Experience the power of premium, lab-tested botanicals and join thousands of happy customers.',
  },
]

export function HowItWorks() {
  return (
    <section className="section-padding bg-cream-200">
      <div className="container-wide">
        <div className="text-center mb-16">
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-forest mb-4">
            How It Works
          </h2>
          <p className="font-sans text-charcoal-light max-w-xl mx-auto">
            Getting started with Acadia Botanicals is simple. Three easy steps to better wellness.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center relative">
              {/* Step number */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-gold text-white font-sans text-sm font-bold flex items-center justify-center z-10">
                {index + 1}
              </div>
              {/* Icon */}
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-forest/5 flex items-center justify-center text-forest">
                {step.icon}
              </div>
              <h3 className="font-serif text-xl font-semibold text-charcoal mb-3">{step.title}</h3>
              <p className="font-sans text-sm text-charcoal-light leading-relaxed max-w-xs mx-auto">
                {step.description}
              </p>
              {/* Arrow connector (hidden on mobile and last item) */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 -right-6 text-cream-400">
                  <ArrowRight className="h-6 w-6" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
