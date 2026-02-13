"use client"

import React, { useState } from 'react'
import Link from 'next/link'
import { MapPin, Truck, CreditCard, Check, ShoppingBag, ArrowLeft, ArrowRight, Loader2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Separator } from '@/components/ui/separator'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'
import { STORE_LOCATIONS } from '@/lib/constants'

type Step = 'fulfillment' | 'information' | 'payment'

export default function CheckoutPage() {
  const { items, getTotal } = useCartStore()
  const total = getTotal()
  const [step, setStep] = useState<Step>('fulfillment')
  const [fulfillmentType, setFulfillmentType] = useState<'shipping' | 'pickup'>('shipping')
  const [pickupLocation, setPickupLocation] = useState<string>(STORE_LOCATIONS[0].id)
  const [isProcessing, setIsProcessing] = useState(false)

  const [form, setForm] = useState({
    email: '', firstName: '', lastName: '', phone: '',
    address: '', city: '', state: '', zip: '',
  })

  const updateForm = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
  }

  const handleCheckout = async () => {
    setIsProcessing(true)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: items.map(item => ({ name: item.name, price: item.price, quantity: item.quantity })),
          fulfillmentType,
          pickupLocationId: fulfillmentType === 'pickup' ? pickupLocation : null,
        }),
      })
      const data = await response.json()
      if (data.url) {
        window.location.href = data.url
      }
    } catch (error) {
      console.error('Checkout failed:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  if (items.length === 0) {
    return (
      <div className="pt-20 md:pt-24 bg-cream min-h-screen">
        <div className="container-wide py-20 text-center">
          <ShoppingBag className="h-20 w-20 text-cream-400 mx-auto mb-6" />
          <h1 className="font-serif text-3xl font-bold text-charcoal mb-4">Your cart is empty</h1>
          <Button asChild><Link href="/products">Shop Now</Link></Button>
        </div>
      </div>
    )
  }

  const steps = [
    { id: 'fulfillment' as Step, label: 'Fulfillment', icon: <Truck className="h-4 w-4" /> },
    { id: 'information' as Step, label: 'Information', icon: <MapPin className="h-4 w-4" /> },
    { id: 'payment' as Step, label: 'Payment', icon: <CreditCard className="h-4 w-4" /> },
  ]

  return (
    <div className="pt-20 md:pt-24 bg-cream min-h-screen">
      <div className="container-wide py-8 md:py-12">
        <Link href="/cart" className="inline-flex items-center gap-2 font-sans text-sm text-forest hover:text-forest-600 transition-colors mb-6">
          <ArrowLeft className="h-4 w-4" /> Back to Cart
        </Link>

        {/* Step indicators */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {steps.map((s, i) => (
            <React.Fragment key={s.id}>
              <button
                onClick={() => { if (steps.indexOf(steps.find(x => x.id === step)!) >= i) setStep(s.id) }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full font-sans text-sm font-medium transition-all ${
                  step === s.id ? 'bg-forest text-cream' : 'bg-cream-300 text-charcoal-light'
                }`}
              >
                {s.icon} {s.label}
              </button>
              {i < steps.length - 1 && <div className="w-8 h-px bg-cream-400" />}
            </React.Fragment>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="lg:col-span-2">
            {step === 'fulfillment' && (
              <div className="bg-white rounded-xl border border-cream-300 p-6 space-y-6">
                <h2 className="font-serif text-2xl font-bold text-charcoal">How would you like to receive your order?</h2>
                <RadioGroup value={fulfillmentType} onValueChange={(v) => setFulfillmentType(v as 'shipping' | 'pickup')}>
                  <Label htmlFor="shipping" className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${fulfillmentType === 'shipping' ? 'border-forest bg-forest/5' : 'border-cream-300'}`}>
                    <RadioGroupItem value="shipping" id="shipping" className="mt-1" />
                    <div>
                      <div className="flex items-center gap-2">
                        <Truck className="h-5 w-5 text-forest" />
                        <span className="font-sans font-semibold text-charcoal">Ship to Me</span>
                      </div>
                      <p className="font-sans text-sm text-charcoal-light mt-1">Standard delivery in 3-5 business days. Free on orders over $75.</p>
                    </div>
                  </Label>
                  <Label htmlFor="pickup" className={`flex items-start gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${fulfillmentType === 'pickup' ? 'border-forest bg-forest/5' : 'border-cream-300'}`}>
                    <RadioGroupItem value="pickup" id="pickup" className="mt-1" />
                    <div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-5 w-5 text-forest" />
                        <span className="font-sans font-semibold text-charcoal">Pick Up in Store</span>
                      </div>
                      <p className="font-sans text-sm text-charcoal-light mt-1">Ready within 2 hours during business hours.</p>
                    </div>
                  </Label>
                </RadioGroup>
                {fulfillmentType === 'pickup' && (
                  <div className="space-y-3 pl-8">
                    <Label className="font-sans font-medium text-charcoal">Select a store:</Label>
                    <RadioGroup value={pickupLocation} onValueChange={setPickupLocation}>
                      {STORE_LOCATIONS.map((store) => (
                        <Label key={store.id} htmlFor={`store-${store.id}`} className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${pickupLocation === store.id ? 'border-forest bg-forest/5' : 'border-cream-300'}`}>
                          <RadioGroupItem value={store.id} id={`store-${store.id}`} />
                          <div>
                            <span className="font-sans text-sm font-medium text-charcoal">{store.fullName}</span>
                            <p className="font-sans text-xs text-charcoal-light">{store.address}, {store.city}, {store.state}</p>
                          </div>
                        </Label>
                      ))}
                    </RadioGroup>
                  </div>
                )}
                <Button onClick={() => setStep('information')} className="w-full" size="lg">
                  Continue to Information <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>
            )}

            {step === 'information' && (
              <div className="bg-white rounded-xl border border-cream-300 p-6 space-y-6">
                <h2 className="font-serif text-2xl font-bold text-charcoal">Your Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><Label htmlFor="email" className="mb-1 block">Email</Label><Input id="email" type="email" value={form.email} onChange={e => updateForm('email', e.target.value)} placeholder="you@example.com" /></div>
                  <div><Label htmlFor="phone" className="mb-1 block">Phone</Label><Input id="phone" type="tel" value={form.phone} onChange={e => updateForm('phone', e.target.value)} placeholder="(555) 123-4567" /></div>
                  <div><Label htmlFor="firstName" className="mb-1 block">First Name</Label><Input id="firstName" value={form.firstName} onChange={e => updateForm('firstName', e.target.value)} /></div>
                  <div><Label htmlFor="lastName" className="mb-1 block">Last Name</Label><Input id="lastName" value={form.lastName} onChange={e => updateForm('lastName', e.target.value)} /></div>
                </div>
                {fulfillmentType === 'shipping' && (
                  <>
                    <Separator />
                    <h3 className="font-serif text-xl font-semibold text-charcoal">Shipping Address</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="md:col-span-2"><Label htmlFor="address" className="mb-1 block">Address</Label><Input id="address" value={form.address} onChange={e => updateForm('address', e.target.value)} /></div>
                      <div><Label htmlFor="city" className="mb-1 block">City</Label><Input id="city" value={form.city} onChange={e => updateForm('city', e.target.value)} /></div>
                      <div className="grid grid-cols-2 gap-4">
                        <div><Label htmlFor="state" className="mb-1 block">State</Label><Input id="state" value={form.state} onChange={e => updateForm('state', e.target.value)} /></div>
                        <div><Label htmlFor="zip" className="mb-1 block">ZIP</Label><Input id="zip" value={form.zip} onChange={e => updateForm('zip', e.target.value)} /></div>
                      </div>
                    </div>
                  </>
                )}
                <div className="flex gap-4">
                  <Button variant="outline" onClick={() => setStep('fulfillment')} className="flex-1">
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back
                  </Button>
                  <Button onClick={() => setStep('payment')} className="flex-1" size="lg">
                    Continue to Payment <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </div>
            )}

            {step === 'payment' && (
              <div className="bg-white rounded-xl border border-cream-300 p-6 space-y-6">
                <h2 className="font-serif text-2xl font-bold text-charcoal">Payment</h2>
                <div className="bg-cream-200 rounded-xl p-6 text-center">
                  <CreditCard className="h-12 w-12 text-forest mx-auto mb-3" />
                  <p className="font-sans text-sm text-charcoal-light">
                    You&apos;ll be redirected to Stripe&apos;s secure checkout to complete your payment.
                  </p>
                </div>
                <div className="flex gap-4">
                  <Button variant="outline" onClick={() => setStep('information')} className="flex-1">
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back
                  </Button>
                  <Button onClick={handleCheckout} className="flex-1" size="lg" disabled={isProcessing}>
                    {isProcessing ? <><Loader2 className="h-4 w-4 animate-spin mr-2" /> Processing...</> : <>Place Order <Check className="h-4 w-4 ml-2" /></>}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Sidebar summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-cream-300 p-6 sticky top-24 space-y-4">
              <h3 className="font-serif text-lg font-bold text-charcoal">Order Summary</h3>
              <div className="space-y-3 max-h-60 overflow-y-auto">
                {items.map(item => (
                  <div key={`${item.productId}-${item.variantId}`} className="flex justify-between items-center">
                    <div className="min-w-0 flex-1">
                      <p className="font-sans text-sm text-charcoal truncate">{item.name}</p>
                      <p className="font-sans text-xs text-charcoal-light">{item.size} x {item.quantity}</p>
                    </div>
                    <span className="font-sans text-sm font-medium text-charcoal ml-4">{formatPrice(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="font-sans text-sm text-charcoal-light">Subtotal</span>
                <span className="font-sans text-sm font-medium">{formatPrice(total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="font-sans text-sm text-charcoal-light">Shipping</span>
                <span className="font-sans text-sm font-medium">
                  {fulfillmentType === 'pickup' ? 'Free (Pickup)' : total >= 7500 ? 'Free' : 'TBD'}
                </span>
              </div>
              <Separator />
              <div className="flex justify-between">
                <span className="font-serif text-lg font-bold">Total</span>
                <span className="font-serif text-xl font-bold text-forest">{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
