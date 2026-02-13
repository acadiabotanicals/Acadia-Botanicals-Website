import React from 'react'
import { FlaskConical, ShieldCheck, Star, Truck } from 'lucide-react'
import { TRUST_BADGES } from '@/lib/constants'

const iconMap: Record<string, React.ReactNode> = {
  FlaskConical: <FlaskConical className="h-8 w-8" />,
  ShieldCheck: <ShieldCheck className="h-8 w-8" />,
  Star: <Star className="h-8 w-8" />,
  Truck: <Truck className="h-8 w-8" />,
}

export function TrustBadges() {
  return (
    <section className="py-16 bg-forest grain-overlay">
      <div className="container-wide">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {TRUST_BADGES.map((badge) => (
            <div key={badge.title} className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center text-gold">
                {iconMap[badge.icon]}
              </div>
              <h3 className="font-serif text-lg font-semibold text-cream mb-1">{badge.title}</h3>
              <p className="font-sans text-xs text-cream/60 leading-relaxed">{badge.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
