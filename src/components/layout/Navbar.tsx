"use client"

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ShoppingBag, User, Menu, Search, Leaf } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet'
import { useCartStore } from '@/store/cart'
import { cn } from '@/lib/utils'

const NAV_LINKS = [
  { href: '/products', label: 'Shop' },
  { href: '/stores', label: 'Stores' },
  { href: '/about', label: 'About' },
  { href: '/blog', label: 'Blog' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()
  const itemCount = useCartStore((s) => s.getItemCount())
  const setCartOpen = useCartStore((s) => s.setIsOpen)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const isHome = pathname === '/'

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled || !isHome
          ? 'bg-cream/95 backdrop-blur-md shadow-sm border-b border-cream-300'
          : 'bg-transparent'
      )}
    >
      <nav className="container-wide flex items-center justify-between h-16 md:h-20" aria-label="Main navigation">
        {/* Mobile menu */}
        <div className="md:hidden">
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" aria-label="Open menu">
                <Menu className={cn("h-5 w-5", !scrolled && isHome ? "text-cream" : "text-charcoal")} />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] bg-cream">
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col gap-1 mt-8">
                {NAV_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      'px-4 py-3 text-lg font-serif font-medium rounded-md transition-colors',
                      pathname === link.href
                        ? 'bg-forest text-cream'
                        : 'text-charcoal hover:bg-cream-300'
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
                <div className="border-t border-cream-300 my-4" />
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-3 text-lg font-serif font-medium text-charcoal hover:bg-cream-300 rounded-md"
                >
                  Account
                </Link>
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Leaf className={cn(
            "h-6 w-6 transition-colors",
            !scrolled && isHome ? "text-gold" : "text-forest"
          )} />
          <div className="flex flex-col">
            <span className={cn(
              "font-serif text-xl md:text-2xl font-semibold tracking-wide transition-colors",
              !scrolled && isHome ? "text-cream" : "text-forest"
            )}>
              ACADIA
            </span>
            <span className={cn(
              "font-sans text-[9px] md:text-[10px] tracking-[0.3em] uppercase -mt-1 transition-colors",
              !scrolled && isHome ? "text-cream/70" : "text-charcoal-light"
            )}>
              Botanicals
            </span>
          </div>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'font-sans text-sm font-medium tracking-wide uppercase transition-colors relative',
                pathname === link.href
                  ? (!scrolled && isHome ? 'text-gold' : 'text-forest')
                  : (!scrolled && isHome ? 'text-cream/80 hover:text-cream' : 'text-charcoal-light hover:text-forest'),
                pathname === link.href && 'after:absolute after:bottom-[-4px] after:left-0 after:right-0 after:h-[2px] after:bg-gold'
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          <Link href="/account">
            <Button
              variant="ghost"
              size="icon"
              className={cn(!scrolled && isHome && "text-cream hover:text-cream hover:bg-white/10")}
              aria-label="Account"
            >
              <User className="h-5 w-5" />
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className={cn("relative", !scrolled && isHome && "text-cream hover:text-cream hover:bg-white/10")}
            onClick={() => setCartOpen(true)}
            aria-label="Shopping cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-gold text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {itemCount}
              </span>
            )}
          </Button>
        </div>
      </nav>
    </header>
  )
}
