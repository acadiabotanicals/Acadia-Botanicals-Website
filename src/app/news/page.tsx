'use client';

import { useState } from 'react';
import { useLanguage } from '@/lib/language-context';
import { NEWS_POSTS } from '@/lib/constants';
import { Newspaper, Tag, Calendar, ArrowRight } from 'lucide-react';

const CATEGORIES = ['All', 'Press Release', 'Endorsement', 'From the Trail', 'Policy'] as const;

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
  'Press Release': { bg: 'bg-navy-50', text: 'text-navy', border: 'border-navy-200' },
  'Endorsement': { bg: 'bg-sunshine-50', text: 'text-navy', border: 'border-sunshine-300' },
  'From the Trail': { bg: 'bg-grass-50', text: 'text-grass', border: 'border-grass-200' },
  'Policy': { bg: 'bg-red-50', text: 'text-red', border: 'border-red-100' },
};

function formatDate(dateStr: string) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function NewsPage() {
  const { t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const filteredPosts = NEWS_POSTS.filter((post) => {
    return selectedCategory === 'All' || post.category === selectedCategory;
  });

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-navy pt-28 pb-16 md:pt-36 md:pb-20">
        <div className="container mx-auto px-4 text-center">
          <Newspaper className="h-12 w-12 text-sunshine mx-auto mb-6" />
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold text-white mb-4 tracking-tight">
            {t('news.heading')}
          </h1>
          <p className="font-sans text-lg md:text-xl text-white/70 max-w-2xl mx-auto leading-relaxed">
            {t('news.subtitle')}
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="sticky top-0 z-30 bg-white border-b border-navy-100 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3 flex-wrap">
            <Tag className="h-5 w-5 text-navy hidden md:block" />
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-navy text-white shadow-md'
                      : 'bg-navy-50 text-navy-500 hover:bg-navy-100'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* News Grid */}
          <div className="lg:col-span-2">
            {filteredPosts.length === 0 ? (
              <div className="text-center py-16">
                <Newspaper className="h-16 w-16 text-navy-200 mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-bold text-navy mb-2">No posts in this category</h3>
                <p className="text-navy-300 mb-6">Check back soon for new updates.</p>
                <button
                  onClick={() => setSelectedCategory('All')}
                  className="text-red font-semibold underline underline-offset-4 hover:text-red-500 transition-colors"
                >
                  View all posts
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredPosts.map((post) => {
                  const colors = CATEGORY_COLORS[post.category] || {
                    bg: 'bg-navy-50',
                    text: 'text-navy',
                    border: 'border-navy-200',
                  };

                  return (
                    <article
                      key={post.id}
                      className="group bg-white border-2 border-navy-100 rounded-xl overflow-hidden hover:border-red hover:shadow-lg transition-all duration-300 flex flex-col"
                    >
                      {/* Colored Top Bar */}
                      <div
                        className={`h-1.5 ${
                          post.category === 'Press Release'
                            ? 'bg-navy'
                            : post.category === 'Endorsement'
                            ? 'bg-sunshine'
                            : post.category === 'From the Trail'
                            ? 'bg-grass'
                            : 'bg-red'
                        }`}
                      />

                      <div className="p-6 flex flex-col flex-1">
                        {/* Category Badge + Date */}
                        <div className="flex items-center justify-between mb-4">
                          <span
                            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${colors.bg} ${colors.text} ${colors.border}`}
                          >
                            <Tag className="h-3 w-3" />
                            {post.category}
                          </span>
                          <span className="flex items-center gap-1.5 text-xs text-navy-300">
                            <Calendar className="h-3 w-3" />
                            {formatDate(post.date)}
                          </span>
                        </div>

                        {/* Title */}
                        <h3 className="font-heading text-xl font-bold text-navy leading-tight mb-3 group-hover:text-red transition-colors">
                          {post.title}
                        </h3>

                        {/* Excerpt */}
                        <p className="text-sm text-navy-300 leading-relaxed mb-5 flex-1">
                          {post.excerpt}
                        </p>

                        {/* Read More Link */}
                        <div className="mt-auto">
                          <span className="inline-flex items-center gap-2 text-red font-bold text-sm group-hover:gap-3 transition-all duration-200 cursor-pointer">
                            Read more
                            <ArrowRight className="h-4 w-4" />
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-20">
              {/* Email Signup */}
              <div className="bg-navy rounded-xl p-6 md:p-8 text-center">
                <Newspaper className="h-10 w-10 text-sunshine mx-auto mb-4" />
                <h3 className="font-heading text-2xl font-extrabold text-white mb-2">
                  {t('signup.heading')}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed mb-6">
                  {t('signup.subtitle')}
                </p>

                {subscribed ? (
                  <div className="bg-grass/20 border border-grass/40 rounded-lg p-4">
                    <p className="text-grass-200 font-bold text-sm">
                      You&apos;re in! Welcome to the movement.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} className="space-y-3">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t('signup.placeholder')}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-sunshine focus:border-transparent text-sm"
                    />
                    <button
                      type="submit"
                      className="w-full bg-sunshine text-navy font-extrabold py-3 px-6 rounded-lg hover:bg-sunshine-300 transition-colors duration-200 text-sm uppercase tracking-wide"
                    >
                      {t('signup.button')}
                    </button>
                  </form>
                )}

                <p className="text-white/40 text-xs mt-4">
                  {t('signup.privacy')}
                </p>
              </div>

              {/* Quick Stats */}
              <div className="mt-6 bg-navy-50 rounded-xl p-6">
                <h4 className="font-heading text-lg font-bold text-navy mb-4">Campaign Updates</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-navy-400">Total posts</span>
                    <span className="font-bold text-navy">{NEWS_POSTS.length}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-navy-400">Press Releases</span>
                    <span className="font-bold text-navy">
                      {NEWS_POSTS.filter((p) => p.category === 'Press Release').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-navy-400">Endorsements</span>
                    <span className="font-bold text-navy">
                      {NEWS_POSTS.filter((p) => p.category === 'Endorsement').length}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-navy-400">Policy</span>
                    <span className="font-bold text-navy">
                      {NEWS_POSTS.filter((p) => p.category === 'Policy').length}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Bottom CTA */}
      <section className="bg-navy py-16 md:py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-white mb-4">
            Media &amp; Press Inquiries
          </h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            For press inquiries, interview requests, or media credentials, contact our communications team.
          </p>
          <a
            href="mailto:press@megenssedorforny25.com"
            className="inline-block bg-sunshine text-navy font-extrabold py-4 px-10 rounded-lg text-lg hover:bg-sunshine-300 transition-colors duration-200 shadow-lg hover:shadow-xl"
          >
            press@megenssedorforny25.com
          </a>
        </div>
      </section>
    </div>
  );
}
