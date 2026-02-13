'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { EVENTS } from '@/lib/constants';
import Link from 'next/link';
import { Calendar, MapPin, Video, Filter, Clock } from 'lucide-react';

const EVENT_TYPES = ['All', 'Town Hall', 'Canvass', 'Phone Bank', 'Rally', 'House Party', 'Text Bank'] as const;

const TYPE_COLORS: Record<string, string> = {
  'Town Hall': 'bg-navy text-white',
  'Canvass': 'bg-grass text-white',
  'Phone Bank': 'bg-sunshine text-navy',
  'Rally': 'bg-red text-white',
  'House Party': 'bg-navy-300 text-white',
  'Text Bank': 'bg-grass-400 text-white',
};

function formatDate(dateStr: string) {
  const date = new Date(dateStr + 'T00:00:00');
  const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const day = date.getDate();
  return { month, day };
}

function formatFullDate(dateStr: string) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function EventsPage() {
  const { t } = useLanguage();
  const [selectedType, setSelectedType] = useState<string>('All');
  const [showVirtualOnly, setShowVirtualOnly] = useState(false);

  const filteredEvents = EVENTS.filter((event) => {
    const matchesType = selectedType === 'All' || event.type === selectedType;
    const matchesVirtual = !showVirtualOnly || event.virtual;
    return matchesType && matchesVirtual;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-navy pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container mx-auto px-4 text-center">
          <Calendar className="h-12 w-12 text-sunshine mx-auto mb-6" />
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
            {t('events.pageHeading')}
          </h1>
          <p className="font-sans text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            {t('events.pageSubtitle')}
          </p>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-0 z-30 bg-white border-b border-navy-100 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            {/* Type Filter */}
            <div className="flex items-center gap-3 flex-wrap">
              <Filter className="h-5 w-5 text-navy hidden md:block" />
              <div className="flex flex-wrap gap-2">
                {EVENT_TYPES.map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                      selectedType === type
                        ? 'bg-navy text-white shadow-md'
                        : 'bg-navy-50 text-navy-500 hover:bg-navy-100'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {/* Virtual Toggle */}
            <button
              onClick={() => setShowVirtualOnly(!showVirtualOnly)}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 self-start md:self-auto ${
                showVirtualOnly
                  ? 'bg-grass text-white shadow-md'
                  : 'bg-navy-50 text-navy-500 hover:bg-navy-100'
              }`}
            >
              <Video className="h-4 w-4" />
              Virtual Only
            </button>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="container mx-auto px-4 py-12 md:py-16">
        {filteredEvents.length === 0 ? (
          <div className="text-center py-16">
            <Calendar className="h-16 w-16 text-navy-200 mx-auto mb-4" />
            <h3 className="font-heading text-2xl font-bold text-navy mb-2">No events match your filters</h3>
            <p className="text-navy-300 mb-6">Try adjusting your filters or check back soon for new events.</p>
            <button
              onClick={() => {
                setSelectedType('All');
                setShowVirtualOnly(false);
              }}
              className="text-red font-semibold underline underline-offset-4 hover:text-red-500 transition-colors"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => {
              const { month, day } = formatDate(event.date);
              return (
                <article
                  key={event.id}
                  className="group bg-white border-2 border-navy-100 rounded-xl overflow-hidden hover:border-red hover:shadow-lg transition-all duration-300"
                >
                  {/* Card Header with Date Block */}
                  <div className="flex items-stretch">
                    {/* Date Block */}
                    <div className="flex-shrink-0 w-20 bg-navy flex flex-col items-center justify-center py-4">
                      <span className="text-sunshine text-xs font-bold tracking-widest">{month}</span>
                      <span className="text-white text-3xl font-extrabold leading-none">{day}</span>
                    </div>

                    {/* Title + Type */}
                    <div className="flex-1 p-4 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${TYPE_COLORS[event.type] || 'bg-navy-100 text-navy'}`}>
                          {event.type}
                        </span>
                        {event.virtual && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-grass-50 text-grass border border-grass-200">
                            <Video className="h-3 w-3" />
                            Virtual
                          </span>
                        )}
                      </div>
                      <h3 className="font-heading text-lg font-bold text-navy leading-tight group-hover:text-red transition-colors">
                        {event.title}
                      </h3>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="px-5 pb-5">
                    {/* Time */}
                    <div className="flex items-center gap-2 text-navy-400 text-sm mb-2">
                      <Clock className="h-4 w-4 flex-shrink-0" />
                      <span>{formatFullDate(event.date)} &middot; {event.time}</span>
                    </div>

                    {/* Location */}
                    <div className="flex items-start gap-2 text-navy-400 text-sm mb-4">
                      <MapPin className="h-4 w-4 flex-shrink-0 mt-0.5" />
                      <span>{event.location}</span>
                    </div>

                    {/* Description */}
                    <p className="text-sm text-navy-300 leading-relaxed mb-5">
                      {event.description}
                    </p>

                    {/* RSVP Button */}
                    <button className="w-full bg-red text-white font-bold py-3 px-6 rounded-lg hover:bg-red-500 active:bg-red-600 transition-colors duration-200 shadow-sm hover:shadow-md text-sm uppercase tracking-wide">
                      {t('events.rsvp')}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* CTA: Host an Event */}
      <section className="bg-navy py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-white mb-4">
            Don&apos;t see an event near you?
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            You don&apos;t need permission to organize. Host a house party, start a phone bank, or
            launch a canvass in your neighborhood. We&apos;ll give you everything you need.
          </p>
          <Link
            href="/get-involved"
            className="inline-block bg-sunshine text-navy font-extrabold py-4 px-10 rounded-lg text-lg hover:bg-sunshine-300 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            Host an Event
          </Link>
        </div>
      </section>
    </div>
  );
}
