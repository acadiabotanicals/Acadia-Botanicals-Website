'use client';

import { useLanguage } from '@/lib/language-context';
import { ISSUES, CAMPAIGN } from '@/lib/constants';
import Link from 'next/link';
import {
  Heart,
  Leaf,
  Home,
  Scale,
  Wrench,
  GraduationCap,
  Shield,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Heart,
  Leaf,
  Home,
  Scale,
  Wrench,
  GraduationCap,
  Shield,
};

const colorStyles: Record<string, {
  accent: string;
  bg: string;
  bgLight: string;
  border: string;
  iconBg: string;
  iconText: string;
  heading: string;
  shareHover: string;
}> = {
  red: {
    accent: 'text-red',
    bg: 'bg-red',
    bgLight: 'bg-red-50',
    border: 'border-red',
    iconBg: 'bg-red-50',
    iconText: 'text-red',
    heading: 'text-red-500',
    shareHover: 'hover:bg-red hover:text-white',
  },
  grass: {
    accent: 'text-grass',
    bg: 'bg-grass',
    bgLight: 'bg-grass-50',
    border: 'border-grass',
    iconBg: 'bg-grass-50',
    iconText: 'text-grass',
    heading: 'text-grass-500',
    shareHover: 'hover:bg-grass hover:text-white',
  },
  navy: {
    accent: 'text-navy',
    bg: 'bg-navy',
    bgLight: 'bg-navy-50',
    border: 'border-navy',
    iconBg: 'bg-navy-50',
    iconText: 'text-navy',
    heading: 'text-navy-500',
    shareHover: 'hover:bg-navy hover:text-white',
  },
  sunshine: {
    accent: 'text-sunshine-500',
    bg: 'bg-sunshine',
    bgLight: 'bg-sunshine-50',
    border: 'border-sunshine-500',
    iconBg: 'bg-sunshine-50',
    iconText: 'text-sunshine-500',
    heading: 'text-sunshine-500',
    shareHover: 'hover:bg-sunshine-500 hover:text-navy',
  },
};

function ShareButtons({
  title,
  id,
  color,
}: {
  title: string;
  id: string;
  color: string;
}) {
  const styles = colorStyles[color] || colorStyles.red;
  const pageUrl = typeof window !== 'undefined'
    ? `${window.location.origin}/issues#${id}`
    : `/issues#${id}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
    `${title} - Sebastian Megens-Sedor for NY-25`
  )}&url=${encodeURIComponent(pageUrl)}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
    pageUrl
  )}`;

  return (
    <div className="flex items-center gap-3 mt-6">
      <span className="text-sm font-sans font-semibold text-navy-300 uppercase tracking-wider">
        Share
      </span>
      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Share "${title}" on Twitter`}
        className={`inline-flex items-center justify-center w-9 h-9 rounded-full border-2 ${styles.border} ${styles.accent} transition-all duration-200 ${styles.shareHover}`}
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>
      <a
        href={facebookUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Share "${title}" on Facebook`}
        className={`inline-flex items-center justify-center w-9 h-9 rounded-full border-2 ${styles.border} ${styles.accent} transition-all duration-200 ${styles.shareHover}`}
      >
        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      </a>
    </div>
  );
}

export default function IssuesPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="bg-red relative overflow-hidden">
        {/* Decorative background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'repeating-linear-gradient(45deg, transparent, transparent 20px, rgba(255,255,255,0.1) 20px, rgba(255,255,255,0.1) 22px)',
            }}
          />
        </div>

        <div className="container-campaign relative z-10 py-20 md:py-32 text-center">
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white mb-6 leading-tight text-balance">
            {t('issues.pageHeading')}
          </h1>
          <p className="font-sans text-lg md:text-xl text-white/90 max-w-3xl mx-auto leading-relaxed">
            {t('issues.pageSubtitle')}
          </p>

          {/* Quick-nav pills */}
          <nav
            className="mt-10 flex flex-wrap justify-center gap-3"
            aria-label="Jump to issue"
          >
            {ISSUES.map((issue) => (
                <a
                  key={issue.id}
                  href={`#${issue.id}`}
                  className="inline-flex items-center gap-2 bg-white/15 hover:bg-white hover:text-navy text-white font-sans font-semibold text-sm px-4 py-2 rounded-full transition-all duration-200 backdrop-blur-sm"
                >
                  {issue.title}
                </a>
            ))}
          </nav>
        </div>
      </section>

      {/* Issues List */}
      <section className="section-padding">
        <div className="container-campaign">
          <div className="space-y-20 md:space-y-28">
            {ISSUES.map((issue, index) => {
              const Icon = iconMap[issue.icon];
              const styles = colorStyles[issue.color] || colorStyles.red;
              const isEven = index % 2 === 0;

              return (
                <article
                  key={issue.id}
                  id={issue.id}
                  className="scroll-mt-24"
                >
                  <div
                    className={`flex flex-col ${
                      isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                    } gap-8 lg:gap-16 items-start`}
                  >
                    {/* Icon & visual side */}
                    <div className="lg:w-1/3 flex-shrink-0">
                      <div
                        className={`${styles.bgLight} rounded-2xl p-8 md:p-10 flex flex-col items-center text-center border-b-4 ${styles.border}`}
                      >
                        <div
                          className={`w-20 h-20 rounded-2xl ${styles.iconBg} flex items-center justify-center mb-5`}
                        >
                          {Icon && (
                            <Icon
                              className={`w-10 h-10 ${styles.iconText}`}
                              strokeWidth={2}
                              aria-hidden="true"
                            />
                          )}
                        </div>
                        <span
                          className={`inline-block text-xs font-sans font-bold uppercase tracking-widest ${styles.accent} mb-2`}
                        >
                          Issue #{index + 1}
                        </span>
                        <h2 className="font-heading text-2xl md:text-3xl font-black text-navy leading-tight">
                          {issue.title}
                        </h2>
                        <p className="font-sans text-sm text-navy-300 mt-3 leading-relaxed">
                          {issue.shortDesc}
                        </p>
                        <ShareButtons
                          title={issue.title}
                          id={issue.id}
                          color={issue.color}
                        />
                      </div>
                    </div>

                    {/* Content side */}
                    <div className="lg:w-2/3">
                      {/* Mobile-only heading (hidden on desktop since it's in the card) */}
                      <div className="lg:hidden mb-6">
                        <div
                          className={`w-1 h-8 ${styles.bg} rounded-full mb-3`}
                        />
                      </div>

                      {/* Desktop accent bar */}
                      <div className="hidden lg:block mb-6">
                        <div
                          className={`w-16 h-1.5 ${styles.bg} rounded-full`}
                        />
                      </div>

                      <div className="space-y-5 max-w-2xl">
                        {issue.content.map((paragraph, pIndex) => (
                          <p
                            key={pIndex}
                            className={`font-sans text-base md:text-lg leading-relaxed md:leading-8 ${
                              pIndex === 0
                                ? 'text-navy font-medium text-lg md:text-xl'
                                : 'text-navy-400'
                            }`}
                          >
                            {paragraph}
                          </p>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Divider between issues */}
                  {index < ISSUES.length - 1 && (
                    <div className="mt-16 md:mt-24 flex items-center justify-center">
                      <div className="w-2 h-2 rounded-full bg-navy-100" />
                      <div className="w-24 h-px bg-navy-100 mx-3" />
                      <div className="w-2 h-2 rounded-full bg-navy-100" />
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="bg-navy relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 50%, rgba(211,47,47,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 50%, rgba(255,213,79,0.2) 0%, transparent 50%)',
            }}
          />
        </div>

        <div className="container-campaign relative z-10 py-20 md:py-28 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-black text-white mb-4 leading-tight text-balance">
            Ready to fight for these issues?
          </h2>
          <p className="font-sans text-lg text-white/80 max-w-2xl mx-auto mb-10 leading-relaxed">
            This campaign is powered by people like you. No corporate PAC money
            -- just working people standing together. Join us.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/get-involved"
              className="btn-outline w-full sm:w-auto text-center"
            >
              Volunteer
            </Link>
            <a
              href={CAMPAIGN.actblueUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto text-center"
            >
              Donate Now
            </a>
          </div>
          <p className="font-sans text-sm text-white/50 mt-8">
            Not a cent from fossil fuel executives, Big Pharma, or Wall Street.
          </p>
        </div>
      </section>
    </div>
  );
}
