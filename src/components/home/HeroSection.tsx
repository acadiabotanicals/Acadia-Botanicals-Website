"use client"

import React from 'react'
import Link from 'next/link'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden grain-overlay">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-forest via-forest-600 to-forest-700" />

      {/* Decorative botanical SVG elements */}
      <div className="absolute inset-0 opacity-10">
        <svg className="absolute top-20 left-10 w-64 h-64 text-gold" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 10 C100 10, 50 60, 50 120 C50 150, 70 180, 100 190 C130 180, 150 150, 150 120 C150 60, 100 10, 100 10Z" stroke="currentColor" strokeWidth="1" fill="none"/>
          <line x1="100" y1="10" x2="100" y2="190" stroke="currentColor" strokeWidth="0.5"/>
          <path d="M100 60 C80 50, 60 70, 70 80" stroke="currentColor" strokeWidth="0.5" fill="none"/>
          <path d="M100 80 C120 70, 140 90, 130 100" stroke="currentColor" strokeWidth="0.5" fill="none"/>
          <path d="M100 100 C80 90, 60 110, 70 120" stroke="currentColor" strokeWidth="0.5" fill="none"/>
          <path d="M100 120 C120 110, 140 130, 130 140" stroke="currentColor" strokeWidth="0.5" fill="none"/>
        </svg>
        <svg className="absolute bottom-20 right-10 w-48 h-48 text-cream rotate-45" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M100 10 C100 10, 50 60, 50 120 C50 150, 70 180, 100 190 C130 180, 150 150, 150 120 C150 60, 100 10, 100 10Z" stroke="currentColor" strokeWidth="1" fill="none"/>
          <line x1="100" y1="10" x2="100" y2="190" stroke="currentColor" strokeWidth="0.5"/>
        </svg>
        <svg className="absolute top-1/3 right-1/4 w-32 h-32 text-gold/50 -rotate-12" viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="100" cy="100" r="80" stroke="currentColor" strokeWidth="0.5" fill="none"/>
          <circle cx="100" cy="100" r="60" stroke="currentColor" strokeWidth="0.5" fill="none"/>
          <circle cx="100" cy="100" r="40" stroke="currentColor" strokeWidth="0.5" fill="none"/>
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10 container-wide text-center px-4">
        <div className="max-w-3xl mx-auto">
          <p className="font-sans text-sm md:text-base tracking-[0.3em] uppercase text-gold mb-6 animate-fade-in">
            Nature. Science. Wellness.
          </p>
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-cream mb-6 leading-[0.9] tracking-tight">
            Premium
            <br />
            <span className="text-gold">Botanicals</span>
            <br />
            for Modern Life
          </h1>
          <p className="font-sans text-lg md:text-xl text-cream/70 mb-10 max-w-xl mx-auto leading-relaxed">
            Lab-tested kratom, kava, CBD, and functional mushrooms.
            Sourced with integrity, crafted for your wellness journey.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="xl" variant="gold" asChild>
              <Link href="/products" className="flex items-center gap-2">
                Shop Collection <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
            <Button size="xl" variant="outline" className="border-cream/30 text-cream hover:bg-cream/10 hover:text-cream" asChild>
              <Link href="/stores" className="flex items-center gap-2">
                Visit a Store
              </Link>
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-float">
          <div className="w-6 h-10 rounded-full border-2 border-cream/30 flex items-start justify-center p-2">
            <div className="w-1 h-3 rounded-full bg-cream/50 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  )
}
