"use client"

import React, { useState, useRef, useEffect, useCallback } from 'react'
import { MessageCircle, X, Send, Loader2, Leaf, ShoppingBag, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { useCartStore } from '@/store/cart'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { CHATBOT_INITIAL_MESSAGE } from '@/lib/ai-chatbot-config'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

interface ProductRec {
  name: string
  slug: string
  price: string
  description: string
}

function parseProductRecommendations(content: string): { text: string; products: ProductRec[] } {
  const products: ProductRec[] = []
  let text = content

  const regex = /\[PRODUCT_RECOMMENDATION\]([\s\S]*?)\[\/PRODUCT_RECOMMENDATION\]/g
  let match

  while ((match = regex.exec(content)) !== null) {
    const block = match[1]
    const name = block.match(/name:\s*(.+)/)?.[1]?.trim() || ''
    const slug = block.match(/slug:\s*(.+)/)?.[1]?.trim() || ''
    const price = block.match(/price:\s*(.+)/)?.[1]?.trim() || ''
    const description = block.match(/description:\s*(.+)/)?.[1]?.trim() || ''
    products.push({ name, slug, price, description })
    text = text.replace(match[0], '')
  }

  return { text: text.trim(), products }
}

function ProductRecommendationCard({ product }: { product: ProductRec }) {
  const addItem = useCartStore((s) => s.addItem)
  const setCartOpen = useCartStore((s) => s.setIsOpen)

  const handleAdd = () => {
    addItem({
      productId: product.slug,
      variantId: 'default',
      name: product.name,
      image: '',
      price: Math.round(parseFloat(product.price.replace('$', '')) * 100),
      size: 'Default',
      quantity: 1,
      slug: product.slug,
    })
    setCartOpen(true)
  }

  return (
    <div className="bg-white rounded-lg border border-cream-300 p-3 my-2">
      <div className="flex items-start gap-3">
        <div className="w-12 h-12 rounded-lg bg-cream-200 flex items-center justify-center flex-shrink-0">
          <Leaf className="h-6 w-6 text-forest/30" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-serif text-sm font-semibold text-charcoal truncate">{product.name}</h4>
          <p className="font-sans text-xs text-charcoal-light mt-0.5 line-clamp-2">{product.description}</p>
          <div className="flex items-center justify-between mt-2">
            <span className="font-serif text-sm font-bold text-forest">{product.price}</span>
            <Button onClick={handleAdd} size="sm" className="h-7 text-xs gap-1">
              <ShoppingBag className="h-3 w-3" /> Add to Cart
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Listen for open-chatbot event
  useEffect(() => {
    const handler = () => setIsOpen(true)
    window.addEventListener('open-chatbot', handler)
    return () => window.removeEventListener('open-chatbot', handler)
  }, [])

  // Load chat history from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('acadia-chat-history')
    if (saved) {
      try {
        setMessages(JSON.parse(saved))
      } catch {}
    }
  }, [])

  // Save chat history
  useEffect(() => {
    if (messages.length > 0) {
      localStorage.setItem('acadia-chat-history', JSON.stringify(messages))
    }
  }, [messages])

  // Scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isLoading])

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 300)
    }
  }, [isOpen])

  // Initialize with greeting if no messages
  const displayMessages = messages.length === 0
    ? [{ id: 'initial', role: 'assistant' as const, content: CHATBOT_INITIAL_MESSAGE }]
    : messages

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim(),
    }

    const newMessages = messages.length === 0
      ? [{ id: 'initial', role: 'assistant' as const, content: CHATBOT_INITIAL_MESSAGE }, userMessage]
      : [...messages, userMessage]

    setMessages(newMessages)
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newMessages.map((m) => ({ role: m.role, content: m.content })),
        }),
      })

      if (!response.ok) throw new Error('Failed to fetch')

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let assistantContent = ''
      const assistantId = (Date.now() + 1).toString()

      setMessages((prev) => [...prev, { id: assistantId, role: 'assistant', content: '' }])

      while (reader) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value, { stream: true })
        const lines = chunk.split('\n')
        for (const line of lines) {
          if (line.startsWith('0:')) {
            try {
              const text = JSON.parse(line.slice(2))
              assistantContent += text
              setMessages((prev) =>
                prev.map((m) => (m.id === assistantId ? { ...m, content: assistantContent } : m))
              )
            } catch {}
          }
        }
      }
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: "I apologize, but I'm having trouble connecting right now. Please try again in a moment, or visit one of our stores where our knowledgeable staff can help you in person!",
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }, [input, isLoading, messages])

  return (
    <>
      {/* Chat bubble trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          'fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-lg flex items-center justify-center transition-all duration-300 hover:scale-110',
          isOpen ? 'bg-charcoal text-cream' : 'bg-forest text-cream'
        )}
        aria-label={isOpen ? 'Close chat' : 'Open chat'}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {/* Chat panel */}
      <div
        className={cn(
          'fixed bottom-24 right-6 z-50 w-[380px] max-w-[calc(100vw-3rem)] bg-cream rounded-2xl shadow-2xl border border-cream-300 flex flex-col transition-all duration-300 overflow-hidden',
          isOpen ? 'opacity-100 translate-y-0 h-[560px] max-h-[70vh]' : 'opacity-0 translate-y-4 h-0 pointer-events-none'
        )}
      >
        {/* Header */}
        <div className="bg-forest p-4 flex items-center gap-3 flex-shrink-0">
          <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center">
            <Sparkles className="h-5 w-5 text-gold" />
          </div>
          <div>
            <h3 className="font-serif text-lg font-semibold text-cream">Wellness Guide</h3>
            <p className="font-sans text-[10px] text-cream/60">Powered by AI &middot; Not medical advice</p>
          </div>
          <button
            onClick={() => {
              setMessages([])
              localStorage.removeItem('acadia-chat-history')
            }}
            className="ml-auto text-cream/40 hover:text-cream text-xs font-sans"
          >
            Clear
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide">
          {displayMessages.map((message) => {
            const { text, products } = message.role === 'assistant'
              ? parseProductRecommendations(message.content)
              : { text: message.content, products: [] }

            return (
              <div key={message.id} className={cn('flex', message.role === 'user' ? 'justify-end' : 'justify-start')}>
                <div className={cn(
                  'max-w-[85%] rounded-2xl px-4 py-3',
                  message.role === 'user'
                    ? 'bg-forest text-cream rounded-br-md'
                    : 'bg-white border border-cream-300 text-charcoal rounded-bl-md'
                )}>
                  <p className="font-sans text-sm leading-relaxed whitespace-pre-wrap">{text}</p>
                  {products.map((product, i) => (
                    <ProductRecommendationCard key={i} product={product} />
                  ))}
                </div>
              </div>
            )
          })}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border border-cream-300 rounded-2xl rounded-bl-md px-4 py-3">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin text-forest" />
                  <span className="font-sans text-sm text-charcoal-light">Thinking...</span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <form onSubmit={handleSubmit} className="p-4 border-t border-cream-300 flex-shrink-0">
          <div className="flex gap-2">
            <Input
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask me anything about our products..."
              className="flex-1 bg-white"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </form>
      </div>
    </>
  )
}
