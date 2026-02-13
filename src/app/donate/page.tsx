'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { CAMPAIGN } from '@/lib/constants';
import Link from 'next/link';
import { Heart, Shield, Users, DollarSign, Ban } from 'lucide-react';

const SUGGESTED_AMOUNTS = [3, 10, 27, 50, 100];

const IMPACT_CARDS = [
  {
    amount: 3,
    description: 'Prints 50 campaign flyers for canvassers',
    icon: Heart,
    color: 'bg-sunshine',
  },
  {
    amount: 27,
    description: 'Funds a full day of phone banking',
    icon: Users,
    color: 'bg-red-50',
  },
  {
    amount: 100,
    description: 'Covers a community town hall event',
    icon: DollarSign,
    color: 'bg-navy-50',
  },
];

function formatNumber(num: number): string {
  return num.toLocaleString('en-US');
}

export default function DonatePage() {
  const { t } = useLanguage();
  const [selectedAmount, setSelectedAmount] = useState<number | null>(27);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isMonthly, setIsMonthly] = useState<boolean>(false);

  const isCustomSelected = selectedAmount === null;

  const displayAmount = isCustomSelected
    ? customAmount
      ? `$${customAmount}`
      : '$0'
    : `$${selectedAmount}`;

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomSelect = () => {
    setSelectedAmount(null);
    setCustomAmount('');
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setCustomAmount(value);
  };

  const contributionUrl = CAMPAIGN.actblueUrl;

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <section className="bg-red pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <Heart className="h-10 w-10 text-sunshine mx-auto mb-6 animate-pulse" />
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-white mb-4 leading-tight">
            {t('donate.heading')}
          </h1>
          <p className="font-sans text-lg md:text-xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            {t('donate.subtitle')}
          </p>
        </div>
      </section>

      {/* No Corporate PAC Pledge */}
      <section className="bg-navy">
        <div className="max-w-4xl mx-auto px-4 py-6 md:py-8">
          <div className="flex items-center justify-center gap-3 md:gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
              <Shield className="h-6 w-6 text-sunshine" />
            </div>
            <div className="flex items-center gap-2">
              <Ban className="h-5 w-5 text-red-300 flex-shrink-0" />
              <p className="font-sans text-white font-bold text-sm md:text-lg">
                {t('donate.noPac')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Donation Form Section */}
      <section className="py-12 md:py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-4">
          {/* Donor Counter */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 bg-navy/5 border border-navy/10 rounded-full px-6 py-3">
              <Users className="h-5 w-5 text-navy" />
              <p className="font-sans text-navy font-bold text-lg">
                Join {formatNumber(CAMPAIGN.stats.donors)}{' '}
                <span className="font-normal">{t('donate.joinDonors')}</span>
              </p>
            </div>
          </div>

          {/* Form Card */}
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            {/* Selected Amount Display */}
            <div className="bg-navy px-6 py-8 text-center">
              <p className="font-sans text-navy-200 text-sm uppercase tracking-wider mb-2">
                Your Contribution
              </p>
              <p className="font-heading text-5xl md:text-6xl font-extrabold text-white">
                {displayAmount}
              </p>
              {isMonthly && (
                <p className="font-sans text-sunshine text-sm mt-2 font-semibold">
                  /month
                </p>
              )}
            </div>

            <div className="p-6 md:p-10">
              {/* Suggested Amounts */}
              <div className="grid grid-cols-3 md:grid-cols-6 gap-3 mb-6">
                {SUGGESTED_AMOUNTS.map((amount) => (
                  <button
                    key={amount}
                    onClick={() => handleAmountSelect(amount)}
                    className={`
                      relative py-4 md:py-5 rounded-xl font-heading text-xl md:text-2xl font-bold
                      transition-all duration-150 border-2
                      focus:outline-none focus:ring-2 focus:ring-red focus:ring-offset-2
                      ${
                        selectedAmount === amount
                          ? 'bg-red border-red text-white shadow-lg scale-105'
                          : 'bg-white border-gray-200 text-navy hover:border-red hover:text-red'
                      }
                    `}
                    aria-pressed={selectedAmount === amount}
                    aria-label={`Donate $${amount}`}
                  >
                    ${amount}
                    {amount === 27 && selectedAmount !== 27 && (
                      <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-sunshine text-navy text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        Popular
                      </span>
                    )}
                  </button>
                ))}

                {/* Other / Custom */}
                <button
                  onClick={handleCustomSelect}
                  className={`
                    py-4 md:py-5 rounded-xl font-heading text-lg md:text-xl font-bold
                    transition-all duration-150 border-2
                    focus:outline-none focus:ring-2 focus:ring-red focus:ring-offset-2
                    ${
                      isCustomSelected
                        ? 'bg-red border-red text-white shadow-lg scale-105'
                        : 'bg-white border-gray-200 text-navy hover:border-red hover:text-red'
                    }
                  `}
                  aria-pressed={isCustomSelected}
                >
                  {t('donate.other')}
                </button>
              </div>

              {/* Custom Amount Input */}
              {isCustomSelected && (
                <div className="mb-6">
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-navy font-heading text-2xl font-bold">
                      $
                    </span>
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      placeholder="Enter amount"
                      value={customAmount}
                      onChange={handleCustomChange}
                      className="w-full pl-10 pr-4 py-4 text-2xl font-heading font-bold text-navy
                        border-2 border-gray-200 rounded-xl
                        focus:outline-none focus:border-red focus:ring-2 focus:ring-red/20
                        placeholder:text-gray-300"
                      autoFocus
                      aria-label="Custom donation amount in dollars"
                    />
                  </div>
                </div>
              )}

              {/* Monthly Toggle */}
              <div className="flex items-center justify-center gap-3 mb-8 py-4 bg-sunshine/10 rounded-xl border border-sunshine/30">
                <input
                  type="checkbox"
                  id="monthly-toggle"
                  checked={isMonthly}
                  onChange={(e) => setIsMonthly(e.target.checked)}
                  className="w-5 h-5 rounded border-gray-300 text-red focus:ring-red cursor-pointer accent-red"
                />
                <label
                  htmlFor="monthly-toggle"
                  className="font-sans text-navy font-bold text-base md:text-lg cursor-pointer select-none"
                >
                  {t('donate.monthly')}
                </label>
                <span className="text-xs font-sans text-navy/60 bg-sunshine/40 px-2 py-1 rounded-full font-semibold">
                  Sustaining donor
                </span>
              </div>

              {/* Contribute Button */}
              <Link
                href={contributionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full bg-red hover:bg-red-500 text-white text-center
                  font-heading text-xl md:text-2xl font-extrabold
                  py-5 md:py-6 rounded-xl
                  transition-all duration-150
                  shadow-lg hover:shadow-xl hover:scale-[1.02]
                  animate-pulse-glow
                  focus:outline-none focus:ring-4 focus:ring-red/30"
              >
                {t('donate.contribute')} {displayAmount}
                {isMonthly ? '/mo' : ''}
              </Link>

              {/* Security note */}
              <p className="text-center text-gray-400 text-xs mt-4 font-sans">
                <Shield className="inline h-3 w-3 mr-1 -mt-0.5" />
                Secure donation via ActBlue
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Your Donation Matters */}
      <section className="py-12 md:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-navy text-center mb-4">
            Why Your Donation Matters
          </h2>
          <p className="font-sans text-gray-500 text-center mb-10 max-w-xl mx-auto">
            Every dollar goes directly to building people-powered infrastructure.
            Here&apos;s what your contribution makes possible:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {IMPACT_CARDS.map((card) => {
              const IconComponent = card.icon;
              return (
                <div
                  key={card.amount}
                  className="relative bg-white border-2 border-gray-100 rounded-2xl p-6 md:p-8
                    hover:border-red/30 hover:shadow-lg transition-all duration-200 text-center group"
                >
                  <div
                    className={`w-14 h-14 ${card.color} rounded-xl flex items-center justify-center mx-auto mb-4
                      group-hover:scale-110 transition-transform duration-200`}
                  >
                    <IconComponent className="h-7 w-7 text-navy" />
                  </div>
                  <p className="font-heading text-3xl font-extrabold text-red mb-3">
                    ${card.amount}
                  </p>
                  <p className="font-sans text-navy/80 text-sm md:text-base leading-relaxed">
                    {card.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social Proof Bar */}
      <section className="bg-navy py-8 md:py-10">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 text-center">
            <div className="flex items-center gap-2">
              <DollarSign className="h-5 w-5 text-sunshine" />
              <p className="font-sans text-white font-bold text-sm md:text-base">
                Average donation: <span className="text-sunshine">$22</span>
              </p>
            </div>
            <span className="hidden md:block text-white/30">|</span>
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-sunshine" />
              <p className="font-sans text-white font-bold text-sm md:text-base">
                <span className="text-sunshine">100%</span> grassroots funded
              </p>
            </div>
            <span className="hidden md:block text-white/30">|</span>
            <div className="flex items-center gap-2">
              <Ban className="h-5 w-5 text-sunshine" />
              <p className="font-sans text-white font-bold text-sm md:text-base">
                <span className="text-sunshine">$0</span> from corporate PACs
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Legal Disclaimer */}
      <section className="bg-gray-50 py-8">
        <div className="max-w-3xl mx-auto px-4">
          <p className="font-sans text-gray-400 text-xs md:text-sm leading-relaxed text-center">
            {t('donate.legal')}
          </p>
          <p className="font-sans text-gray-300 text-xs text-center mt-3">
            Paid for by Megens-Sedor for Congress
          </p>
        </div>
      </section>
    </div>
  );
}
