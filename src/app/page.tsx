'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { CAMPAIGN, ISSUES, EVENTS } from '@/lib/constants';
import {
  Heart,
  Leaf,
  Home,
  Scale,
  ArrowRight,
  MapPin,
  Clock,
  Mail,
  Users,
  DollarSign,
  DoorOpen,
  Megaphone,
} from 'lucide-react';

const ISSUE_ICONS = [Heart, Leaf, Home, Scale];

const ISSUE_COLOR_CLASSES: Record<string, { border: string; bg: string; text: string; icon: string }> = {
  red: {
    border: 'border-red',
    bg: 'bg-red-50',
    text: 'text-red',
    icon: 'text-red',
  },
  grass: {
    border: 'border-grass',
    bg: 'bg-grass-50',
    text: 'text-grass',
    icon: 'text-grass',
  },
  navy: {
    border: 'border-navy',
    bg: 'bg-navy-50',
    text: 'text-navy',
    icon: 'text-navy',
  },
  sunshine: {
    border: 'border-sunshine-500',
    bg: 'bg-sunshine-50',
    text: 'text-sunshine-500',
    icon: 'text-sunshine-500',
  },
};

const EVENT_TYPE_COLORS: Record<string, string> = {
  'Town Hall': 'bg-navy text-white',
  'Canvass': 'bg-grass text-white',
  'Phone Bank': 'bg-sunshine-500 text-navy',
  'Rally': 'bg-red text-white',
  'House Party': 'bg-navy-300 text-white',
  'Text Bank': 'bg-grass-400 text-white',
};

function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-US').format(num);
}

function formatEventDate(dateStr: string): { month: string; day: string; weekday: string } {
  const date = new Date(dateStr + 'T00:00:00');
  return {
    month: date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(),
    day: date.getDate().toString(),
    weekday: date.toLocaleDateString('en-US', { weekday: 'long' }),
  };
}

export default function HomePage() {
  const { t } = useLanguage();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const featuredIssues = ISSUES.slice(0, 4);
  const upcomingEvents = EVENTS.slice(0, 3);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setEmail('');
    }
  };

  return (
    <main>
      {/* ============================================ */}
      {/* HERO SECTION */}
      {/* ============================================ */}
      <section className="relative bg-navy overflow-hidden">
        {/* Diagonal accent stripe */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-1/2 -right-1/4 w-3/4 h-[200%] bg-red rotate-12" />
        </div>

        <div className="relative container mx-auto px-4 py-20 md:py-32 lg:py-40 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight max-w-5xl mx-auto">
            {t('hero.slogan')}
          </h1>

          <p className="mt-6 md:mt-8 text-lg md:text-xl text-navy-100 max-w-2xl mx-auto leading-relaxed">
            {t('hero.subtitle')}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/donate"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-red text-white font-heading font-bold text-lg rounded-lg hover:bg-red-500 transition-all duration-200 animate-pulse-glow shadow-lg"
            >
              <DollarSign className="w-5 h-5 mr-2" />
              {t('hero.donate')}
            </Link>

            <Link
              href="/get-involved"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-heading font-bold text-lg rounded-lg hover:bg-white hover:text-navy transition-all duration-200"
            >
              <Users className="w-5 h-5 mr-2" />
              {t('hero.join')}
            </Link>
          </div>

          <p className="mt-10 text-sunshine font-heading text-xl md:text-2xl font-bold italic tracking-wide">
            &ldquo;{t('hero.tagline')}&rdquo;
          </p>
        </div>
      </section>

      {/* ============================================ */}
      {/* GRASSROOTS COUNTER */}
      {/* ============================================ */}
      <section className="bg-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {/* Donors */}
            <div className="text-center animate-count-up">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-red-50 mb-4">
                <Heart className="w-7 h-7 text-red" />
              </div>
              <p className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy">
                {formatNumber(CAMPAIGN.stats.donors)}
              </p>
              <p className="mt-2 text-sm md:text-base text-navy-300 font-medium uppercase tracking-wider">
                {t('counter.donors')}
              </p>
            </div>

            {/* Volunteers */}
            <div className="text-center animate-count-up" style={{ animationDelay: '0.1s' }}>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-grass-50 mb-4">
                <Users className="w-7 h-7 text-grass" />
              </div>
              <p className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy">
                {formatNumber(CAMPAIGN.stats.volunteers)}
              </p>
              <p className="mt-2 text-sm md:text-base text-navy-300 font-medium uppercase tracking-wider">
                {t('counter.volunteers')}
              </p>
            </div>

            {/* Raised */}
            <div className="text-center animate-count-up" style={{ animationDelay: '0.2s' }}>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-sunshine-50 mb-4">
                <DollarSign className="w-7 h-7 text-sunshine-500" />
              </div>
              <p className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy">
                {formatCurrency(CAMPAIGN.stats.raised)}
              </p>
              <p className="mt-2 text-sm md:text-base text-navy-300 font-medium uppercase tracking-wider">
                {t('counter.raised')}
              </p>
            </div>

            {/* Doors Knocked */}
            <div className="text-center animate-count-up" style={{ animationDelay: '0.3s' }}>
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-navy-50 mb-4">
                <DoorOpen className="w-7 h-7 text-navy" />
              </div>
              <p className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy">
                {formatNumber(CAMPAIGN.stats.doorsKnocked)}
              </p>
              <p className="mt-2 text-sm md:text-base text-navy-300 font-medium uppercase tracking-wider">
                {t('counter.doors')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* CANDIDATE BIO */}
      {/* ============================================ */}
      <section className="bg-navy-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* Photo placeholder */}
            <div className="order-2 md:order-1">
              <div className="aspect-[4/3] rounded-2xl bg-navy-200 flex items-center justify-center text-navy-400 text-center px-6 shadow-lg">
                <p className="font-medium text-lg">Photo of Sebastian with community members</p>
              </div>
            </div>

            {/* Text content */}
            <div className="order-1 md:order-2">
              <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy leading-tight">
                {t('bio.heading')}
              </h2>

              <div className="mt-2 w-20 h-1.5 bg-red rounded-full" />

              <p className="mt-6 text-lg md:text-xl text-navy-400 leading-relaxed">
                {t('bio.intro')}
              </p>

              <Link
                href="/about"
                className="mt-8 inline-flex items-center gap-2 text-red font-heading font-bold text-lg hover:text-red-500 transition-colors group"
              >
                {t('bio.cta')}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* FEATURED ISSUES */}
      {/* ============================================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy leading-tight">
              {t('issues.heading')}
            </h2>
            <p className="mt-4 text-lg text-navy-300">
              {t('issues.subtitle')}
            </p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredIssues.map((issue, index) => {
              const IconComponent = ISSUE_ICONS[index];
              const colors = ISSUE_COLOR_CLASSES[issue.color] || ISSUE_COLOR_CLASSES.navy;

              return (
                <Link
                  key={issue.id}
                  href={`/issues#${issue.id}`}
                  className={`group block rounded-xl border-2 ${colors.border} ${colors.bg} p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1`}
                >
                  <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg bg-white shadow-sm ${colors.icon}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-bold text-navy group-hover:text-navy-600 transition-colors">
                    {issue.title}
                  </h3>

                  <p className="mt-2 text-navy-300 text-sm leading-relaxed">
                    {issue.shortDesc}
                  </p>

                  <span className={`mt-4 inline-flex items-center gap-1 text-sm font-bold ${colors.text} group-hover:gap-2 transition-all`}>
                    Learn more
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/issues"
              className="inline-flex items-center gap-2 px-6 py-3 bg-navy text-white font-heading font-bold rounded-lg hover:bg-navy-600 transition-colors"
            >
              {t('issues.viewAll')}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* UPCOMING EVENTS */}
      {/* ============================================ */}
      <section className="bg-navy-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy leading-tight">
              {t('events.heading')}
            </h2>
            <p className="mt-4 text-lg text-navy-300">
              {t('events.subtitle')}
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {upcomingEvents.map((event) => {
              const { month, day, weekday } = formatEventDate(event.date);
              const typeBadgeClass = EVENT_TYPE_COLORS[event.type] || 'bg-navy-100 text-navy';

              return (
                <div
                  key={event.id}
                  className="bg-white rounded-xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden group"
                >
                  {/* Date header */}
                  <div className="bg-navy px-6 py-4 flex items-center gap-4">
                    <div className="text-center">
                      <p className="text-sunshine text-xs font-bold uppercase tracking-widest">{month}</p>
                      <p className="text-white font-heading text-3xl font-black leading-none">{day}</p>
                    </div>
                    <div className="flex-1">
                      <p className="text-navy-100 text-sm">{weekday}</p>
                      <p className="text-white text-sm flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {event.time}
                      </p>
                    </div>
                  </div>

                  {/* Event body */}
                  <div className="p-6">
                    <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${typeBadgeClass}`}>
                      {event.type}
                    </span>

                    <h3 className="mt-3 font-heading text-lg font-bold text-navy leading-snug">
                      {event.title}
                    </h3>

                    <p className="mt-2 text-navy-300 text-sm flex items-start gap-1.5">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      {event.location}
                    </p>

                    <p className="mt-3 text-navy-300 text-sm leading-relaxed">
                      {event.description}
                    </p>

                    <button className="mt-4 w-full py-2.5 bg-red text-white font-heading font-bold text-sm rounded-lg hover:bg-red-500 transition-colors">
                      {t('events.rsvp')}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/events"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-navy text-navy font-heading font-bold rounded-lg hover:bg-navy hover:text-white transition-colors"
            >
              {t('events.viewAll')}
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* EMAIL SIGNUP */}
      {/* ============================================ */}
      <section className="bg-navy py-16 md:py-24 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red via-sunshine to-grass" />
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-white" />
        </div>

        <div className="relative container mx-auto px-4 text-center max-w-2xl">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red mb-6">
            <Megaphone className="w-8 h-8 text-white" />
          </div>

          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-white leading-tight">
            {t('signup.heading')}
          </h2>

          <p className="mt-4 text-lg text-navy-100 leading-relaxed">
            {t('signup.subtitle')}
          </p>

          {submitted ? (
            <div className="mt-8 p-6 bg-grass rounded-xl text-white">
              <p className="font-heading text-xl font-bold">You&apos;re in!</p>
              <p className="mt-1 text-grass-50">Welcome to the movement. Check your inbox for a confirmation.</p>
            </div>
          ) : (
            <form onSubmit={handleEmailSubmit} className="mt-8">
              <div className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
                <div className="flex-1 relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-navy-200" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t('signup.placeholder')}
                    className="w-full pl-12 pr-4 py-4 rounded-lg bg-white text-navy placeholder-navy-200 font-medium focus:outline-none focus:ring-4 focus:ring-sunshine/50"
                  />
                </div>
                <button
                  type="submit"
                  className="px-8 py-4 bg-red text-white font-heading font-bold text-lg rounded-lg hover:bg-red-500 transition-colors shadow-lg"
                >
                  {t('signup.button')}
                </button>
              </div>
              <p className="mt-4 text-navy-200 text-sm">
                {t('signup.privacy')}
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
