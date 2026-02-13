import React from 'react'
import Link from 'next/link'
import { Calendar, Clock, ArrowRight, Leaf } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Blog & Education',
  description: 'Learn about kratom, kava, CBD, and functional mushrooms. Expert guides, research, and wellness tips.',
}

const BLOG_POSTS = [
  { slug: 'beginners-guide-kratom', title: "Beginner's Guide to Kratom: Everything You Need to Know", excerpt: 'New to kratom? This comprehensive guide covers strains, dosing, effects, and how to choose the right product for your needs.', category: 'Kratom', readTime: '8 min', date: 'Jan 15, 2026', image: '/blog/kratom-guide.jpg' },
  { slug: 'kava-vs-alcohol', title: 'Kava vs. Alcohol: Why People Are Making the Switch', excerpt: 'Discover why kava is becoming the go-to social beverage for people seeking relaxation without the downsides of alcohol.', category: 'Kava', readTime: '6 min', date: 'Jan 10, 2026', image: '/blog/kava-alcohol.jpg' },
  { slug: 'lions-mane-brain-health', title: "The Science Behind Lion's Mane and Brain Health", excerpt: "Research suggests Lion's Mane mushroom may support cognitive function, nerve growth, and neuroprotection. Here's what the science says.", category: 'Mushrooms', readTime: '10 min', date: 'Jan 5, 2026', image: '/blog/lions-mane.jpg' },
  { slug: 'cbd-sleep-guide', title: 'How CBD Can Improve Your Sleep Quality', excerpt: 'Struggling with sleep? Learn how CBD interacts with your endocannabinoid system to promote restful, restorative sleep.', category: 'CBD', readTime: '7 min', date: 'Dec 28, 2025', image: '/blog/cbd-sleep.jpg' },
  { slug: 'functional-mushroom-coffee', title: 'Why Mushroom Coffee Is the Best Morning Upgrade', excerpt: 'Combine the focus of caffeine with the cognitive benefits of medicinal mushrooms for a smoother, more productive morning.', category: 'Mushrooms', readTime: '5 min', date: 'Dec 20, 2025', image: '/blog/mushroom-coffee.jpg' },
  { slug: 'lab-testing-matters', title: 'Why Lab Testing Matters: How We Ensure Product Safety', excerpt: 'Go behind the scenes of our quality assurance process and learn why third-party lab testing is non-negotiable.', category: 'Quality', readTime: '6 min', date: 'Dec 15, 2025', image: '/blog/lab-testing.jpg' },
]

export default function BlogPage() {
  return (
    <div className="pt-20 md:pt-24 bg-cream min-h-screen">
      {/* Header */}
      <div className="bg-forest grain-overlay py-12 md:py-16">
        <div className="container-wide text-center">
          <h1 className="font-serif text-4xl md:text-5xl font-bold text-cream mb-3">Blog & Education</h1>
          <p className="font-sans text-cream/70 max-w-xl mx-auto">
            Expert guides, research, and wellness tips to help you make informed decisions about botanical products.
          </p>
        </div>
      </div>

      {/* Posts grid */}
      <div className="container-wide py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article key={post.slug} className="group bg-white rounded-xl border border-cream-300 overflow-hidden hover-lift">
              <div className="aspect-video bg-gradient-to-br from-cream-200 to-cream-300 flex items-center justify-center">
                <Leaf className="h-12 w-12 text-forest/15" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <Badge variant="secondary">{post.category}</Badge>
                  <span className="font-sans text-xs text-charcoal-light flex items-center gap-1">
                    <Clock className="h-3 w-3" /> {post.readTime}
                  </span>
                </div>
                <h2 className="font-serif text-xl font-semibold text-charcoal mb-2 group-hover:text-forest transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="font-sans text-sm text-charcoal-light mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="font-sans text-xs text-charcoal-light flex items-center gap-1">
                    <Calendar className="h-3 w-3" /> {post.date}
                  </span>
                  <span className="font-sans text-sm font-medium text-forest flex items-center gap-1 group-hover:gap-2 transition-all">
                    Read More <ArrowRight className="h-3 w-3" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
