'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { CAMPAIGN } from '@/lib/constants';
import {
  Users,
  Phone,
  Home,
  Monitor,
  MessageSquare,
  Star,
  ClipboardList,
  Download,
} from 'lucide-react';

const VOLUNTEER_INTERESTS = [
  { id: 'canvass', label: 'Knock doors / canvass' },
  { id: 'phonebank', label: 'Phone bank from home' },
  { id: 'houseparty', label: 'Host a house party' },
  { id: 'digital', label: 'Digital organizing' },
  { id: 'textbank', label: 'Text banking' },
  { id: 'leader', label: 'Become a volunteer leader' },
];

const WAYS_TO_HELP = [
  {
    icon: Users,
    title: 'Canvass',
    description:
      'Hit the doors in your neighborhood and have real conversations with voters. Canvassing is the single most effective way to move votes and build power in our district.',
    color: 'bg-red-50 text-red',
    iconBg: 'bg-red-50',
  },
  {
    icon: Phone,
    title: 'Phone Bank',
    description:
      'Call voters from the comfort of your home and help us reach thousands across NY-25. We provide the script, the training, and the dialer - you bring the energy.',
    color: 'bg-grass-50 text-grass',
    iconBg: 'bg-grass-50',
  },
  {
    icon: Home,
    title: 'House Party',
    description:
      'Host a gathering in your living room to introduce friends and neighbors to the campaign. House parties are how movements grow - one conversation at a time.',
    color: 'bg-navy-50 text-navy',
    iconBg: 'bg-navy-50',
  },
  {
    icon: Monitor,
    title: 'Digital Organizing',
    description:
      'Help us reach voters online through social media, content creation, and digital outreach. If you know your way around the internet, we need your skills.',
    color: 'bg-sunshine-50 text-sunshine-500',
    iconBg: 'bg-sunshine-50',
  },
  {
    icon: MessageSquare,
    title: 'Text Banking',
    description:
      'Send texts to voters and help us have thousands of one-on-one conversations. All you need is a laptop and wifi - we handle everything else.',
    color: 'bg-grass-50 text-grass',
    iconBg: 'bg-grass-50',
  },
  {
    icon: Star,
    title: 'Volunteer Leader',
    description:
      'Step up to lead a team of volunteers in your neighborhood or area of expertise. Volunteer leaders are the backbone of this campaign and the key to winning.',
    color: 'bg-red-50 text-red',
    iconBg: 'bg-red-50',
  },
];

const RESOURCES = [
  {
    title: 'Canvass Talking Points',
    description: 'Key messages and responses for door-to-door conversations with voters.',
    href: '/resources/canvass-talking-points.pdf',
  },
  {
    title: 'Key Issues One-Pager',
    description: 'A quick-reference sheet covering our platform and policy positions.',
    href: '/resources/key-issues-one-pager.pdf',
  },
  {
    title: 'Volunteer Guide',
    description: 'Everything you need to know about volunteering, from first shift to leadership.',
    href: '/resources/volunteer-guide.pdf',
  },
];

export default function GetInvolvedPage() {
  const { t } = useLanguage();

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    zip: '',
    interests: [] as string[],
    comments: '',
  });

  const [submitted, setSubmitted] = useState(false);

  function handleInputChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleInterestToggle(interestId: string) {
    setFormData((prev) => ({
      ...prev,
      interests: prev.interests.includes(interestId)
        ? prev.interests.filter((id) => id !== interestId)
        : [...prev.interests, interestId],
    }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: Integrate with Action Network API
    // POST to CAMPAIGN.actionNetworkUrl with form data
    setSubmitted(true);
  }

  return (
    <main>
      {/* ============================================ */}
      {/* HERO BANNER */}
      {/* ============================================ */}
      <section className="relative bg-navy overflow-hidden">
        {/* Decorative diagonal accent */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -top-1/2 -left-1/4 w-3/4 h-[200%] bg-red -rotate-12" />
          <div className="absolute -bottom-1/2 -right-1/4 w-1/2 h-[200%] bg-sunshine rotate-12" />
        </div>

        <div className="relative container mx-auto px-4 py-20 md:py-32 lg:py-40 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red mb-6">
            <Users className="w-8 h-8 text-white" />
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-tight tracking-tight max-w-5xl mx-auto">
            {t('involved.heading')}
          </h1>

          <p className="mt-6 md:mt-8 text-lg md:text-xl text-navy-100 max-w-2xl mx-auto leading-relaxed">
            {t('involved.subtitle')}
          </p>

          <div className="mt-8 flex items-center justify-center gap-6 text-navy-200">
            <div className="text-center">
              <p className="font-heading text-3xl md:text-4xl font-black text-white">
                {CAMPAIGN.stats.volunteers.toLocaleString()}
              </p>
              <p className="text-sm uppercase tracking-wider font-medium">Volunteers</p>
            </div>
            <div className="w-px h-12 bg-navy-400" />
            <div className="text-center">
              <p className="font-heading text-3xl md:text-4xl font-black text-white">
                {CAMPAIGN.stats.doorsKnocked.toLocaleString()}
              </p>
              <p className="text-sm uppercase tracking-wider font-medium">Doors Knocked</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* VOLUNTEER SIGNUP FORM */}
      {/* ============================================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-10">
            <ClipboardList className="w-10 h-10 text-red mx-auto mb-4" />
            <h2 className="font-heading text-3xl md:text-4xl font-black text-navy leading-tight">
              Sign Up to Volunteer
            </h2>
            <p className="mt-3 text-navy-300 text-lg max-w-xl mx-auto">
              Fill out the form below and a member of our organizing team will reach out
              with next steps. No experience necessary - just a willingness to fight for
              working people.
            </p>
          </div>

          {submitted ? (
            <div className="bg-grass rounded-xl p-8 md:p-12 text-center text-white">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="font-heading text-2xl md:text-3xl font-black">
                Welcome to the Movement!
              </h3>
              <p className="mt-3 text-grass-100 text-lg max-w-md mx-auto">
                Thank you for signing up. Our organizing team will be in touch within 48
                hours with ways you can jump in right away.
              </p>
              <Link
                href="/events"
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-white text-grass font-heading font-bold rounded-lg hover:bg-grass-50 transition-colors"
              >
                Browse Upcoming Events
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              className="bg-navy-50 rounded-xl p-6 md:p-10 space-y-6"
            >
              {/* Name row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-sm font-bold text-navy mb-1.5"
                  >
                    First Name <span className="text-red">*</span>
                  </label>
                  <input
                    type="text"
                    id="firstName"
                    name="firstName"
                    required
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border-2 border-navy-100 bg-white text-navy placeholder-navy-200 font-medium focus:outline-none focus:border-red focus:ring-2 focus:ring-red/20 transition-colors"
                    placeholder="Sebastian"
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-sm font-bold text-navy mb-1.5"
                  >
                    Last Name <span className="text-red">*</span>
                  </label>
                  <input
                    type="text"
                    id="lastName"
                    name="lastName"
                    required
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border-2 border-navy-100 bg-white text-navy placeholder-navy-200 font-medium focus:outline-none focus:border-red focus:ring-2 focus:ring-red/20 transition-colors"
                    placeholder="Megens-Sedor"
                  />
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-bold text-navy mb-1.5"
                >
                  Email <span className="text-red">*</span>
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-navy-100 bg-white text-navy placeholder-navy-200 font-medium focus:outline-none focus:border-red focus:ring-2 focus:ring-red/20 transition-colors"
                  placeholder="you@example.com"
                />
              </div>

              {/* Phone and Zip row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-sm font-bold text-navy mb-1.5"
                  >
                    Phone
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 rounded-lg border-2 border-navy-100 bg-white text-navy placeholder-navy-200 font-medium focus:outline-none focus:border-red focus:ring-2 focus:ring-red/20 transition-colors"
                    placeholder="(585) 555-0000"
                  />
                </div>
                <div>
                  <label
                    htmlFor="zip"
                    className="block text-sm font-bold text-navy mb-1.5"
                  >
                    Zip Code <span className="text-red">*</span>
                  </label>
                  <input
                    type="text"
                    id="zip"
                    name="zip"
                    required
                    value={formData.zip}
                    onChange={handleInputChange}
                    pattern="[0-9]{5}"
                    maxLength={5}
                    className="w-full px-4 py-3 rounded-lg border-2 border-navy-100 bg-white text-navy placeholder-navy-200 font-medium focus:outline-none focus:border-red focus:ring-2 focus:ring-red/20 transition-colors"
                    placeholder="14604"
                  />
                </div>
              </div>

              {/* Volunteer interests checkboxes */}
              <div>
                <p className="block text-sm font-bold text-navy mb-3">
                  How do you want to help? <span className="text-navy-300 font-normal">(select all that apply)</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {VOLUNTEER_INTERESTS.map((interest) => (
                    <label
                      key={interest.id}
                      className={`flex items-center gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all duration-200 ${
                        formData.interests.includes(interest.id)
                          ? 'border-red bg-red-50 text-navy'
                          : 'border-navy-100 bg-white text-navy-400 hover:border-navy-200'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={formData.interests.includes(interest.id)}
                        onChange={() => handleInterestToggle(interest.id)}
                        className="sr-only"
                      />
                      <div
                        className={`w-5 h-5 rounded flex-shrink-0 flex items-center justify-center border-2 transition-colors ${
                          formData.interests.includes(interest.id)
                            ? 'bg-red border-red'
                            : 'bg-white border-navy-200'
                        }`}
                      >
                        {formData.interests.includes(interest.id) && (
                          <svg
                            className="w-3 h-3 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth={3}
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        )}
                      </div>
                      <span className="text-sm font-medium">{interest.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Comments */}
              <div>
                <label
                  htmlFor="comments"
                  className="block text-sm font-bold text-navy mb-1.5"
                >
                  Anything else you&apos;d like us to know?
                </label>
                <textarea
                  id="comments"
                  name="comments"
                  rows={4}
                  value={formData.comments}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 rounded-lg border-2 border-navy-100 bg-white text-navy placeholder-navy-200 font-medium focus:outline-none focus:border-red focus:ring-2 focus:ring-red/20 transition-colors resize-vertical"
                  placeholder="Skills, availability, languages spoken, or anything else..."
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-4 bg-red text-white font-heading font-bold text-lg rounded-lg hover:bg-red-500 transition-colors shadow-lg animate-pulse-glow"
              >
                Join the Movement
              </button>

              <p className="text-center text-navy-200 text-xs">
                By signing up, you agree to receive campaign updates. You can unsubscribe at
                any time. We will never share your information.
              </p>
            </form>
          )}
        </div>
      </section>

      {/* ============================================ */}
      {/* WAYS TO GET INVOLVED */}
      {/* ============================================ */}
      <section className="bg-navy-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-black text-navy leading-tight">
              Ways to Get Involved
            </h2>
            <p className="mt-4 text-lg text-navy-300">
              There&apos;s a role for everyone in this movement. Whether you have an hour a
              week or ten, your contribution matters.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WAYS_TO_HELP.map((way) => {
              const IconComponent = way.icon;
              return (
                <div
                  key={way.title}
                  className="bg-white rounded-xl p-6 md:p-8 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-b-4 border-transparent hover:border-red"
                >
                  <div
                    className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${way.iconBg}`}
                  >
                    <IconComponent className={`w-7 h-7 ${way.color.split(' ')[1]}`} />
                  </div>

                  <h3 className="mt-4 font-heading text-xl font-bold text-navy">
                    {way.title}
                  </h3>

                  <p className="mt-2 text-navy-300 text-sm leading-relaxed">
                    {way.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* UPCOMING TRAININGS */}
      {/* ============================================ */}
      <section className="bg-white py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="bg-navy rounded-2xl p-8 md:p-16 text-center relative overflow-hidden">
            {/* Decorative accent */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-red via-sunshine to-grass" />
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full border border-white" />
            </div>

            <div className="relative">
              <ClipboardList className="w-10 h-10 text-sunshine mx-auto mb-4" />
              <h2 className="font-heading text-3xl md:text-4xl font-black text-white leading-tight">
                Weekly Volunteer Trainings
              </h2>
              <p className="mt-4 text-navy-100 text-lg max-w-2xl mx-auto leading-relaxed">
                We hold volunteer trainings every week - both in person at our Rochester HQ
                and over Zoom. No experience needed. We&apos;ll teach you everything: how to
                knock doors, make calls, send texts, and have the conversations that win
                elections. New volunteers always welcome.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-red text-white font-heading font-bold text-lg rounded-lg hover:bg-red-500 transition-colors shadow-lg"
                >
                  See Training Schedule
                </Link>
                <a
                  href={`mailto:${CAMPAIGN.email}`}
                  className="inline-flex items-center gap-2 px-8 py-4 border-2 border-white text-white font-heading font-bold text-lg rounded-lg hover:bg-white hover:text-navy transition-colors"
                >
                  Questions? Email Us
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* DOWNLOADABLE RESOURCES */}
      {/* ============================================ */}
      <section className="bg-navy-50 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-heading text-3xl md:text-4xl font-black text-navy leading-tight">
              Downloadable Resources
            </h2>
            <p className="mt-4 text-lg text-navy-300">
              Arm yourself with the facts. These materials will help you have confident,
              informed conversations with voters.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {RESOURCES.map((resource) => (
              <a
                key={resource.title}
                href={resource.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 flex flex-col"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-lg bg-red-50">
                  <Download className="w-6 h-6 text-red" />
                </div>

                <h3 className="mt-4 font-heading text-lg font-bold text-navy group-hover:text-red transition-colors">
                  {resource.title}
                </h3>

                <p className="mt-2 text-navy-300 text-sm leading-relaxed flex-1">
                  {resource.description}
                </p>

                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-red group-hover:gap-2.5 transition-all">
                  <Download className="w-4 h-4" />
                  Download PDF
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ============================================ */}
      {/* MOTIVATIONAL QUOTE */}
      {/* ============================================ */}
      <section className="bg-navy py-16 md:py-24 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-grass via-sunshine to-red" />
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full border border-white" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full border border-white" />
        </div>

        <div className="relative container mx-auto px-4 text-center max-w-4xl">
          <p className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight italic">
            &ldquo;Every door we knock, every call we make, every conversation we have
            &mdash; that&apos;s how we win.&rdquo;
          </p>
          <div className="mt-8 w-20 h-1.5 bg-red rounded-full mx-auto" />
          <p className="mt-6 text-sunshine font-heading text-xl font-bold">
            {CAMPAIGN.name}, {CAMPAIGN.party} for {CAMPAIGN.district}
          </p>

          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/donate"
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 bg-red text-white font-heading font-bold text-lg rounded-lg hover:bg-red-500 transition-colors shadow-lg"
            >
              Chip in to Fund the Fight
            </Link>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-heading font-bold text-lg rounded-lg hover:bg-white hover:text-navy transition-colors"
            >
              Sign Up Now
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
