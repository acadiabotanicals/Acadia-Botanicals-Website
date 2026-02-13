"use client"

import React from 'react'
import { MessageCircle, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ChatbotBanner() {
  const openChat = () => {
    window.dispatchEvent(new CustomEvent('open-chatbot'))
  }

  return (
    <section className="section-padding bg-cream-200 grain-overlay">
      <div className="container-wide">
        <div className="bg-forest rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 overflow-hidden relative">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-forest-400/20 rounded-full blur-3xl" />

          <div className="flex-1 relative z-10">
            <div className="inline-flex items-center gap-2 bg-gold/10 rounded-full px-4 py-1.5 mb-4">
              <Sparkles className="h-4 w-4 text-gold" />
              <span className="font-sans text-xs font-medium text-gold tracking-wide uppercase">AI-Powered</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-cream mb-3">
              Not Sure Where to Start?
            </h2>
            <p className="font-sans text-cream/70 max-w-lg leading-relaxed">
              Our AI wellness consultant will ask about your goals, experience level, and preferences
              to recommend the perfect products for you. It&apos;s like having a knowledgeable friend at
              the counter.
            </p>
          </div>
          <div className="relative z-10">
            <Button
              onClick={openChat}
              size="xl"
              variant="gold"
              className="flex items-center gap-3 shadow-lg shadow-gold/20"
            >
              <MessageCircle className="h-5 w-5" />
              Find My Products
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
