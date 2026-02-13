"use client"

import React, { useState, useEffect } from 'react'
import { X, Leaf, Gift } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogTitle } from '@/components/ui/dialog'

export function EmailPopup() {
  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const dismissed = localStorage.getItem('email-popup-dismissed')
    if (dismissed) return

    const timer = setTimeout(() => setOpen(true), 8000)
    return () => clearTimeout(timer)
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setSubmitted(true)
    localStorage.setItem('email-popup-dismissed', 'true')
    setTimeout(() => setOpen(false), 2000)
  }

  const handleClose = () => {
    localStorage.setItem('email-popup-dismissed', 'true')
    setOpen(false)
  }

  return (
    <Dialog open={open} onOpenChange={(v) => { if (!v) handleClose() }}>
      <DialogContent className="sm:max-w-md bg-cream p-0 overflow-hidden">
        <DialogTitle className="sr-only">Subscribe for 10% off</DialogTitle>
        <div className="bg-forest p-8 text-center grain-overlay">
          <Gift className="h-12 w-12 text-gold mx-auto mb-3" />
          <h2 className="font-serif text-2xl text-cream font-bold">Get 10% Off</h2>
          <p className="font-sans text-sm text-cream/70 mt-1">Your first order</p>
        </div>
        <div className="p-6">
          {submitted ? (
            <div className="text-center py-4">
              <Leaf className="h-8 w-8 text-forest mx-auto mb-2" />
              <p className="font-serif text-lg text-forest font-semibold">Welcome to the family!</p>
              <p className="font-sans text-sm text-charcoal-light mt-1">Check your email for your discount code.</p>
            </div>
          ) : (
            <>
              <p className="font-sans text-sm text-charcoal text-center mb-4">
                Subscribe to our newsletter and receive an exclusive 10% discount on your first order, plus early access to new products and wellness tips.
              </p>
              <form onSubmit={handleSubmit} className="space-y-3">
                <Input
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="text-center"
                />
                <Button type="submit" className="w-full" size="lg">
                  Claim My 10% Off
                </Button>
              </form>
              <p className="font-sans text-[10px] text-charcoal-light/50 text-center mt-3">
                No spam, ever. Unsubscribe anytime.
              </p>
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
