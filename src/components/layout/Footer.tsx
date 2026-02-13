"use client"

import React from 'react'
import Link from 'next/link'
import { Leaf, MapPin, Phone, Mail, Instagram, Facebook, Twitter } from 'lucide-react'
import { Separator } from '@/components/ui/separator'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

const FOOTER_LINKS = {
  shop: [
    { href: '/products?category=kratom', label: 'Kratom' },
    { href: '/products?category=kava', label: 'Kava' },
    { href: '/products?category=cbd', label: 'CBD' },
    { href: '/products?category=mushrooms', label: 'Functional Mushrooms' },
    { href: '/products?category=bundles', label: 'Bundles & Kits' },
  ],
  company: [
    { href: '/about', label: 'Our Story' },
    { href: '/stores', label: 'Store Locations' },
    { href: '/blog', label: 'Blog & Education' },
    { href: '/wholesale', label: 'Wholesale Inquiries' },
  ],
  support: [
    { href: '/account', label: 'My Account' },
    { href: '/shipping', label: 'Shipping Policy' },
    { href: '/returns', label: 'Returns & Refunds' },
    { href: '/contact', label: 'Contact Us' },
  ],
}

export function Footer() {
  return (
    <footer className="bg-forest text-cream grain-overlay">
      {/* Wholesale CTA Banner */}
      <div className="bg-gold/10 border-b border-gold/20">
        <div className="container-wide py-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl text-gold font-semibold">Interested in Wholesale?</h3>
            <p className="font-sans text-sm text-cream/70">Partner with Acadia Botanicals for premium products at wholesale pricing.</p>
          </div>
          <Button variant="gold" size="lg" asChild>
            <Link href="/wholesale">Learn More</Link>
          </Button>
        </div>
      </div>

      <div className="container-wide py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Leaf className="h-6 w-6 text-gold" />
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-semibold tracking-wide text-cream">ACADIA</span>
                <span className="font-sans text-[10px] tracking-[0.3em] uppercase -mt-1 text-cream/60">Botanicals</span>
              </div>
            </Link>
            <p className="font-sans text-sm text-cream/70 mb-6 max-w-xs leading-relaxed">
              Nature. Science. Wellness. Premium botanical products sourced responsibly and lab-tested for purity and potency.
            </p>
            {/* Newsletter */}
            <div>
              <p className="font-sans text-sm font-medium text-cream mb-2">Get 10% off your first order</p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-forest-600 border-forest-400 text-cream placeholder:text-cream/40 focus-visible:ring-gold"
                />
                <Button variant="gold" type="submit">Subscribe</Button>
              </form>
            </div>
          </div>

          {/* Shop links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-gold">Shop</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.shop.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-sans text-sm text-cream/70 hover:text-cream transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-gold">Company</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-sans text-sm text-cream/70 hover:text-cream transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-4 text-gold">Support</h4>
            <ul className="space-y-3">
              {FOOTER_LINKS.support.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="font-sans text-sm text-cream/70 hover:text-cream transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-forest-400" />

        {/* Bottom row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-6">
            <a href="#" aria-label="Instagram" className="text-cream/50 hover:text-gold transition-colors">
              <Instagram className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Facebook" className="text-cream/50 hover:text-gold transition-colors">
              <Facebook className="h-5 w-5" />
            </a>
            <a href="#" aria-label="Twitter" className="text-cream/50 hover:text-gold transition-colors">
              <Twitter className="h-5 w-5" />
            </a>
          </div>
          <div className="font-sans text-xs text-cream/40 text-center">
            <p>&copy; {new Date().getFullYear()} Acadia Botanicals. All rights reserved.</p>
            <p className="mt-1">
              These products are not intended to diagnose, treat, cure, or prevent any disease.
              Must be 21+ to purchase. Please consult your physician before use.
            </p>
          </div>
          <div className="flex gap-4">
            <Link href="/privacy" className="font-sans text-xs text-cream/40 hover:text-cream/70 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="font-sans text-xs text-cream/40 hover:text-cream/70 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
