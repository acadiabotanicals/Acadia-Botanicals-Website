'use client';

import Link from 'next/link';
import { Twitter, Instagram, Facebook, Mail, Phone } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { CAMPAIGN } from '@/lib/constants';

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.66a8.25 8.25 0 0 0 4.76 1.52V6.73a4.82 4.82 0 0 1-1-.04z" />
    </svg>
  );
}

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-navy-700 text-white" role="contentinfo">
      {/* Donation CTA strip */}
      <div className="bg-red py-8">
        <div className="container-campaign text-center">
          <h3 className="font-heading text-2xl md:text-3xl font-bold mb-3">
            Every contribution powers our movement.
          </h3>
          <p className="text-white/90 mb-4 max-w-xl mx-auto">
            When we organize, we win. Chip in today to keep this people-powered campaign going.
          </p>
          <Link
            href="/donate"
            className="inline-block bg-white text-red font-bold py-3 px-10 rounded-lg hover:bg-gray-100 transition-colors text-lg"
          >
            Donate Now
          </Link>
        </div>
      </div>

      <div className="container-campaign py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <h4 className="font-heading text-2xl font-bold mb-3">
              <span className="text-sunshine">Megens-Sedor</span> for Congress
            </h4>
            <p className="text-white/70 text-sm leading-relaxed mb-4">
              A multiracial, multigenerational, working-class campaign for {CAMPAIGN.districtFull}.
            </p>
            <div className="flex gap-4">
              <a
                href={CAMPAIGN.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href={CAMPAIGN.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href={CAMPAIGN.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href={CAMPAIGN.social.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-white transition-colors"
                aria-label="TikTok"
              >
                <TikTokIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h5 className="font-bold text-sm uppercase tracking-wider mb-4 text-sunshine">Quick Links</h5>
            <ul className="space-y-2">
              <li><Link href="/about" className="text-white/70 hover:text-white transition-colors text-sm">About Sebastian</Link></li>
              <li><Link href="/issues" className="text-white/70 hover:text-white transition-colors text-sm">The Issues</Link></li>
              <li><Link href="/events" className="text-white/70 hover:text-white transition-colors text-sm">Events</Link></li>
              <li><Link href="/news" className="text-white/70 hover:text-white transition-colors text-sm">News</Link></li>
              <li><Link href="/get-involved" className="text-white/70 hover:text-white transition-colors text-sm">Volunteer</Link></li>
              <li><Link href="/donate" className="text-white/70 hover:text-white transition-colors text-sm">Donate</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h5 className="font-bold text-sm uppercase tracking-wider mb-4 text-sunshine">Contact</h5>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${CAMPAIGN.email}`} className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm">
                  <Mail className="w-4 h-4" />
                  {CAMPAIGN.email}
                </a>
              </li>
              <li>
                <a href={`tel:${CAMPAIGN.phone}`} className="flex items-center gap-2 text-white/70 hover:text-white transition-colors text-sm">
                  <Phone className="w-4 h-4" />
                  {CAMPAIGN.phone}
                </a>
              </li>
              <li className="text-white/70 text-sm">
                <strong className="text-white/90">Press:</strong>{' '}
                <a href={`mailto:${CAMPAIGN.pressEmail}`} className="hover:text-white transition-colors">
                  {CAMPAIGN.pressEmail}
                </a>
              </li>
            </ul>
          </div>

          {/* Email Signup */}
          <div>
            <h5 className="font-bold text-sm uppercase tracking-wider mb-4 text-sunshine">Stay Updated</h5>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                // Integration point for Mailchimp or similar
              }}
              className="flex flex-col gap-2"
            >
              <input
                type="email"
                placeholder={t('signup.placeholder')}
                required
                className="w-full px-3 py-2 rounded-md bg-white/10 border border-white/20 text-white placeholder:text-white/40 text-sm focus:outline-none focus:ring-2 focus:ring-sunshine"
              />
              <button
                type="submit"
                className="bg-sunshine text-navy font-bold py-2 px-4 rounded-md hover:bg-sunshine-300 transition-colors text-sm"
              >
                {t('signup.button')}
              </button>
            </form>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center">
          <p className="text-white/50 text-xs leading-relaxed max-w-3xl mx-auto">
            {t('footer.paidFor')}
          </p>
          <div className="flex items-center justify-center gap-4 mt-4 text-xs text-white/40">
            <Link href="/privacy" className="hover:text-white/70 transition-colors">{t('footer.privacy')}</Link>
            <span>&middot;</span>
            <a href={`mailto:${CAMPAIGN.email}`} className="hover:text-white/70 transition-colors">{t('footer.contact')}</a>
            <span>&middot;</span>
            <a href={`mailto:${CAMPAIGN.pressEmail}`} className="hover:text-white/70 transition-colors">{t('footer.press')}</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
