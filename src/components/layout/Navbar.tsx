'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Globe } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { CAMPAIGN } from '@/lib/constants';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  const navLinks = [
    { href: '/', label: t('nav.home') },
    { href: '/about', label: t('nav.about') },
    { href: '/issues', label: t('nav.issues') },
    { href: '/get-involved', label: t('nav.getInvolved') },
    { href: '/events', label: t('nav.events') },
    { href: '/news', label: t('nav.news') },
  ];

  return (
    <header className="sticky top-0 z-50 bg-navy text-white shadow-lg">
      <div className="container-campaign">
        <nav className="flex items-center justify-between h-16 md:h-20" aria-label="Main navigation">
          <Link href="/" className="flex items-center gap-2 font-heading font-bold text-xl md:text-2xl">
            <span className="text-sunshine">Megens-Sedor</span>
            <span className="text-white">for Congress</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-white/90 hover:text-white font-medium transition-colors text-sm uppercase tracking-wide"
              >
                {link.label}
              </Link>
            ))}
            <button
              onClick={() => setLocale(locale === 'en' ? 'es' : 'en')}
              className="flex items-center gap-1 text-white/80 hover:text-white transition-colors text-sm"
              aria-label={`Switch to ${locale === 'en' ? 'Spanish' : 'English'}`}
            >
              <Globe className="w-4 h-4" />
              {t('nav.language')}
            </button>
            <Link
              href="/donate"
              className="bg-red hover:bg-red-500 text-white font-bold py-2 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg text-sm uppercase tracking-wide"
            >
              {t('nav.donate')}
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-3 lg:hidden">
            <Link
              href="/donate"
              className="bg-red hover:bg-red-500 text-white font-bold py-1.5 px-4 rounded-md transition-colors text-sm"
            >
              {t('nav.donate')}
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-1"
              aria-expanded={isOpen}
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="lg:hidden pb-6 border-t border-white/20 mt-2 pt-4">
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/90 hover:text-white font-medium py-2 text-lg"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <button
                onClick={() => {
                  setLocale(locale === 'en' ? 'es' : 'en');
                  setIsOpen(false);
                }}
                className="flex items-center gap-2 text-white/80 hover:text-white py-2 text-lg"
              >
                <Globe className="w-5 h-5" />
                {t('nav.language')}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Solidarity banner */}
      <div className="bg-red text-white text-center py-1.5 text-sm font-medium">
        <p>{CAMPAIGN.tagline} &mdash; Our campaign is powered by people, not PACs.</p>
      </div>
    </header>
  );
}
