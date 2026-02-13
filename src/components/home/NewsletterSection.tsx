"use client"

import React, { useState } from 'react'
import { Mail, ArrowRight, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

export function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
  }

  return (
    <section className="section-padding bg-cream-200 grain-overlay">
      <div className="container-wide">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-forest/10 flex items-center justify-center">
            <Mail className="h-8 w-8 text-forest" />
          </div>
          <h2 className="font-serif text-4xl font-bold text-forest mb-4">
            Stay in the Loop
          </h2>
          <p className="font-sans text-charcoal-light mb-8">
            Get exclusive deals, new product drops, and wellness tips delivered to your inbox.
            Plus, enjoy 10% off your first order.
          </p>
          {submitted ? (
            <div className="bg-forest/5 rounded-xl p-8">
              <Leaf className="h-8 w-8 text-forest mx-auto mb-3" />
              <p className="font-serif text-xl text-forest font-semibold">You&apos;re in!</p>
              <p className="font-sans text-sm text-charcoal-light mt-1">
                Check your inbox for your 10% discount code.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="flex-1"
              />
              <Button type="submit" className="flex items-center gap-2">
                Subscribe <ArrowRight className="h-4 w-4" />
              </Button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
