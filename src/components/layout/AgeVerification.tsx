"use client"

import React, { useState, useEffect } from 'react'
import { Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function AgeVerification() {
  const [verified, setVerified] = useState(true) // default true to avoid flash
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const isVerified = localStorage.getItem('age-verified')
    setVerified(isVerified === 'true')
  }, [])

  const handleVerify = () => {
    localStorage.setItem('age-verified', 'true')
    setVerified(true)
  }

  const handleDeny = () => {
    window.location.href = 'https://www.google.com'
  }

  if (!mounted || verified) return null

  return (
    <div className="fixed inset-0 z-[100] bg-forest/95 backdrop-blur-lg flex items-center justify-center p-4">
      <div className="bg-cream rounded-xl p-8 md:p-12 max-w-md w-full text-center shadow-2xl">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 rounded-full bg-forest/10 flex items-center justify-center">
            <Leaf className="h-8 w-8 text-forest" />
          </div>
        </div>
        <h1 className="font-serif text-3xl font-bold text-forest mb-2">Age Verification</h1>
        <p className="font-sans text-sm text-charcoal-light mb-1">
          Welcome to Acadia Botanicals
        </p>
        <p className="font-sans text-sm text-charcoal-light mb-8">
          You must be 21 years of age or older to enter this site. By clicking &quot;I am 21+&quot;, you confirm that you meet the age requirement.
        </p>
        <div className="flex flex-col gap-3">
          <Button onClick={handleVerify} size="xl" className="w-full">
            I am 21 or older
          </Button>
          <Button onClick={handleDeny} variant="outline" size="lg" className="w-full">
            I am under 21
          </Button>
        </div>
        <p className="font-sans text-[10px] text-charcoal-light/50 mt-6">
          These products are not intended to diagnose, treat, cure, or prevent any disease.
        </p>
      </div>
    </div>
  )
}
