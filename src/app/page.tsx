import { HeroSection } from '@/components/home/HeroSection'
import { CategoryTiles } from '@/components/home/CategoryTiles'
import { FeaturedProducts } from '@/components/home/FeaturedProducts'
import { ChatbotBanner } from '@/components/home/ChatbotBanner'
import { HowItWorks } from '@/components/home/HowItWorks'
import { TrustBadges } from '@/components/home/TrustBadges'
import { NewsletterSection } from '@/components/home/NewsletterSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CategoryTiles />
      <FeaturedProducts />
      <ChatbotBanner />
      <HowItWorks />
      <TrustBadges />
      <NewsletterSection />
    </>
  )
}
