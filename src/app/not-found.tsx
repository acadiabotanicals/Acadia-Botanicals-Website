import Link from 'next/link'
import { Leaf, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="pt-20 md:pt-24 bg-cream min-h-screen flex items-center justify-center">
      <div className="text-center px-4">
        <Leaf className="h-16 w-16 text-forest/20 mx-auto mb-6" />
        <h1 className="font-serif text-6xl font-bold text-forest mb-4">404</h1>
        <h2 className="font-serif text-2xl text-charcoal mb-4">Page Not Found</h2>
        <p className="font-sans text-charcoal-light mb-8 max-w-md mx-auto">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
        </p>
        <Button asChild size="lg">
          <Link href="/" className="flex items-center gap-2"><ArrowLeft className="h-4 w-4" /> Back to Home</Link>
        </Button>
      </div>
    </div>
  )
}
