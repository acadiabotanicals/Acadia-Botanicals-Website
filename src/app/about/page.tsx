'use client';

import Link from 'next/link';
import { Heart, Users, Home, Megaphone } from 'lucide-react';
import { useLanguage } from '@/lib/language-context';
import { CAMPAIGN } from '@/lib/constants';

const campaignValues = [
  {
    icon: Users,
    title: 'Multiracial Working-Class Movement',
    description:
      'This campaign is built by and for working people of every background. We believe that when Black, brown, and white workers come together across lines of race and ethnicity, we are an unstoppable force. The billionaire class wants us divided. We choose solidarity.',
    color: 'bg-sunshine/20 text-navy',
  },
  {
    icon: Heart,
    title: 'Medicare for All',
    description:
      'Healthcare is a human right, period. No one should go bankrupt because they got sick, ration their insulin, or skip a doctor\'s visit because they can\'t afford the copay. We fight for a single-payer system that covers every person in this country.',
    color: 'bg-red-50 text-red',
  },
  {
    icon: Home,
    title: 'Housing as a Human Right',
    description:
      'Homes are for living in, not for Wall Street speculation. We fight for universal rent control, massive investment in social housing, and an end to corporate landlord exploitation. No one should spend more than 30% of their income on a roof over their head.',
    color: 'bg-navy-50 text-navy',
  },
  {
    icon: Megaphone,
    title: 'Green New Job Guarantee',
    description:
      'We can tackle the climate crisis and create millions of good-paying union jobs at the same time. Solar manufacturing, building retrofits, public transit expansion — these are the jobs of the future, and they belong right here in Western New York.',
    color: 'bg-grass-50 text-grass-500',
  },
];

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* ============================================
          HERO BANNER
          ============================================ */}
      <section className="bg-navy text-white py-20 md:py-32 relative overflow-hidden">
        {/* Subtle background texture */}
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                'radial-gradient(circle at 25% 25%, rgba(255,255,255,0.15) 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
        </div>

        <div className="container-campaign relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-block bg-red text-white text-sm font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6">
              {CAMPAIGN.district} &middot; {CAMPAIGN.party}
            </span>
            <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-balance">
              {t('about.heading')}
            </h1>
            <p className="text-lg sm:text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl mx-auto">
              This campaign isn&apos;t about one candidate. It&apos;s a movement of working people
              fighting for a government that works for <em>us</em> — not corporate donors, not
              lobbyists, not the billionaire class.
            </p>
            <div className="mt-8 flex items-center justify-center gap-2 text-sunshine font-heading font-bold text-lg">
              <span className="w-8 h-px bg-sunshine/50" />
              {CAMPAIGN.slogan}
              <span className="w-8 h-px bg-sunshine/50" />
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          CANDIDATE BIO SECTION
          ============================================ */}
      <section className="section-padding bg-white">
        <div className="container-campaign">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Photo placeholder */}
            <div className="order-2 lg:order-1">
              <div className="bg-gray-200 rounded-xl aspect-[4/5] flex items-center justify-center relative overflow-hidden">
                <div className="text-center px-8">
                  <div className="w-20 h-20 bg-navy/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-10 h-10 text-navy/40" />
                  </div>
                  <p className="text-gray-500 font-medium text-lg">
                    {CAMPAIGN.name}
                  </p>
                  <p className="text-gray-400 text-sm mt-1">
                    Registered nurse and community organizer
                  </p>
                </div>
                {/* Corner accent */}
                <div className="absolute bottom-0 left-0 w-full h-2 bg-red" />
              </div>
              <p className="text-sm text-gray-500 mt-3 text-center italic">
                Sebastian on the picket line with SEIU nurses at Strong Memorial Hospital, 2023.
              </p>
            </div>

            {/* Bio content */}
            <div className="order-1 lg:order-2">
              <span className="text-red font-bold uppercase tracking-widest text-sm">
                Meet Your Neighbor
              </span>
              <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy mt-3 mb-6">
                A nurse. A union member. A fighter for working families.
              </h2>

              <div className="space-y-5 text-gray-700 leading-relaxed text-base md:text-lg">
                <p>
                  <strong className="text-navy">{CAMPAIGN.name}</strong> was born and raised right here
                  in Rochester. The son of a nursing home worker and a janitor, Sebastian grew up in a
                  household where both his parents worked full time and still struggled to make ends
                  meet. He knows what it means to grow up working class in this country — the pride,
                  the resilience, and the injustice of a system that takes everything from the people
                  who give the most.
                </p>

                <p>
                  When Sebastian was twelve, his mother was diagnosed with cancer. His mother had no health
                  insurance. The bills piled up — tens of thousands of dollars for treatment that should
                  have been a right. Sebastian watched his family nearly lose everything. That experience
                  shaped his life. It shaped his belief that no family should ever have to choose between
                  getting the care they need and keeping a roof over their heads.
                </p>

                <p>
                  Sebastian put himself through nursing school and has spent the last fifteen years as a
                  registered nurse at Strong Memorial Hospital, caring for families just like his. He
                  joined SEIU 1199 on day one and became a shop steward because he understood that
                  workers have power only when they stand together. He has been on the front lines of
                  every fight — for safe staffing ratios, for fair wages, against the hospital
                  administrators who prioritize profits over patients.
                </p>

                <p>
                  Outside the hospital, Sebastian has been a tireless community organizer. He helped lead
                  the fight against hospital closures on Rochester&apos;s east side that would have left
                  Black and brown neighborhoods without access to emergency care. He has stood with
                  tenants fighting illegal evictions and predatory landlords. He has knocked on
                  thousands of doors to build the kind of multiracial, working-class movement that can
                  actually change things.
                </p>

                <p className="text-navy font-semibold text-lg md:text-xl border-l-4 border-red pl-5 py-1">
                  Sebastian is not a career politician. He&apos;s never taken a dime from a corporate PAC.
                  He&apos;s a nurse, a neighbor, a union member, and a father who believes that the
                  people of {CAMPAIGN.district} deserve a representative who actually fights for them.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          WHY I'M RUNNING SECTION
          ============================================ */}
      <section className="section-padding bg-navy-50">
        <div className="container-campaign">
          <div className="max-w-3xl mx-auto">
            <span className="text-red font-bold uppercase tracking-widest text-sm">
              In Sebastian&apos;s Words
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy mt-3 mb-8">
              Why I&apos;m Running
            </h2>

            <div className="space-y-6 text-gray-700 leading-relaxed text-base md:text-lg">
              <p className="text-xl md:text-2xl text-navy font-heading font-semibold leading-snug">
                &ldquo;I&apos;m running because the system is rigged against working people — and
                I&apos;ve seen it with my own eyes.&rdquo;
              </p>

              <p>
                Every day at the hospital, I see families crushed by medical debt. I see patients who
                delayed getting care because they couldn&apos;t afford it, and by the time they come to
                us, it&apos;s too late for an easy fix. I see nurses stretched so thin that we&apos;re
                running from room to room because the hospital cut staff to boost the bottom line. This
                is what happens when healthcare is run for profit.
              </p>

              <p>
                And it&apos;s not just healthcare. Rochester has lost thousands of good union jobs over
                the last two decades — Kodak, Xerox, Bausch &amp; Lomb — while corporations get
                massive tax breaks to ship jobs overseas. Working families are paying more for rent,
                more for groceries, more for childcare, while wages stay flat and the CEOs who laid
                us off are richer than ever.
              </p>

              <p>
                Meanwhile, our current representative takes hundreds of thousands of dollars from
                corporate PACs and the pharmaceutical industry and then votes against lowering
                prescription drug prices. Takes money from real estate developers and then does nothing
                while rents skyrocket. That&apos;s not representation — that&apos;s corruption, plain
                and simple.
              </p>

              <p className="font-semibold text-navy">
                We need a representative who works for us, not for corporate donors. Someone who knows
                what it&apos;s like to check their bank account before filling a prescription. Someone
                who has stood on a picket line, not just given speeches about &ldquo;supporting
                workers.&rdquo; Someone who will fight like hell for Medicare for All, for a living
                wage, for housing as a human right.
              </p>

              <p>
                I don&apos;t have a super PAC. I don&apos;t have billionaire backers. What I have is
                fifteen years of fighting for working people — in the hospital, in the union hall, in
                the streets — and a community that is ready to stand up and demand something better.
              </p>

              <p className="text-navy text-xl font-heading font-bold">
                They have the money. We have the people. And when working people organize, we win.
              </p>
            </div>

            {/* Signature-style element */}
            <div className="mt-8 pt-6 border-t border-navy/10">
              <p className="font-heading text-navy font-bold text-lg">
                — {CAMPAIGN.name}
              </p>
              <p className="text-gray-500 text-sm">
                Nurse, SEIU member, candidate for {CAMPAIGN.districtFull}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================
          CAMPAIGN VALUES SECTION
          ============================================ */}
      <section className="section-padding bg-white">
        <div className="container-campaign">
          <div className="text-center mb-12 md:mb-16">
            <span className="text-red font-bold uppercase tracking-widest text-sm">
              What We Believe
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold text-navy mt-3 mb-4">
              {t('about.values')}
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              These aren&apos;t just talking points. They&apos;re the lived demands of working
              people across {CAMPAIGN.district} — and the foundation of everything we fight for.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {campaignValues.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="card-campaign border border-gray-100 group hover:border-navy/20"
                >
                  <div
                    className={`w-14 h-14 rounded-xl flex items-center justify-center mb-5 ${value.color}`}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="font-heading text-xl md:text-2xl font-bold text-navy mb-3">
                    {value.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/issues"
              className="inline-flex items-center gap-2 text-red font-bold hover:text-red-500 transition-colors text-lg group"
            >
              See our full platform on the Issues page
              <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============================================
          JOIN US CTA SECTION
          ============================================ */}
      <section className="bg-navy text-white py-20 md:py-28 relative overflow-hidden">
        {/* Background accent */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-navy-600 opacity-50 skew-x-[-12deg] translate-x-1/4" />

        <div className="container-campaign relative z-10 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance">
            This Is <span className="text-sunshine">Your</span> Campaign
          </h2>
          <p className="text-white/80 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            We don&apos;t have corporate PAC money — and we don&apos;t want it. This movement is
            powered by working people chipping in what they can and showing up for each other. That
            means we need <strong className="text-white">you</strong>.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={CAMPAIGN.actblueUrl}
              className="btn-primary w-full sm:w-auto text-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              Donate What You Can
            </Link>
            <Link
              href="/get-involved"
              className="btn-outline w-full sm:w-auto text-center"
            >
              Volunteer With Us
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-white/60 text-sm">
            <span>
              <strong className="text-sunshine">{CAMPAIGN.stats.donors.toLocaleString()}</strong>{' '}
              grassroots donors
            </span>
            <span className="hidden sm:inline">|</span>
            <span>
              <strong className="text-sunshine">{CAMPAIGN.stats.volunteers.toLocaleString()}</strong>{' '}
              volunteers
            </span>
            <span className="hidden sm:inline">|</span>
            <span>
              Average donation: <strong className="text-sunshine">$22</strong>
            </span>
          </div>

          <p className="mt-6 text-white/40 text-xs max-w-xl mx-auto">
            Contributions are not tax deductible. Federal law requires us to use our best efforts
            to collect and report the name, mailing address, occupation, and name of employer of
            individuals whose contributions exceed $200 in an election cycle.
          </p>
        </div>
      </section>
    </div>
  );
}
