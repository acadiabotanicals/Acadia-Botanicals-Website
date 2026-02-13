import type { Metadata } from 'next'
import './globals.css'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { CartDrawer } from '@/components/layout/CartDrawer'
import { AgeVerification } from '@/components/layout/AgeVerification'
import { EmailPopup } from '@/components/layout/EmailPopup'
import { ChatWidget } from '@/components/chat/ChatWidget'
import { Toaster } from '@/components/ui/toaster'

export const metadata: Metadata = {
  title: {
    default: 'Acadia Botanicals | Premium Kratom, Kava, CBD & Mushrooms',
    template: '%s | Acadia Botanicals',
  },
  description: 'Premium lab-tested botanical products including kratom, kava, CBD, and functional mushrooms. Shop online or visit our stores in Penfield NY, Victor NY, and Stroudsburg PA.',
  keywords: ['kratom', 'kava', 'CBD', 'functional mushrooms', 'botanicals', 'wellness', 'natural supplements'],
  openGraph: {
    title: 'Acadia Botanicals | Nature. Science. Wellness.',
    description: 'Premium lab-tested botanical products. Shop kratom, kava, CBD, and functional mushrooms.',
    url: 'https://acadiabotanicals.com',
    siteName: 'Acadia Botanicals',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">
        <AgeVerification />
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <CartDrawer />
        <ChatWidget />
        <EmailPopup />
        <Toaster />
      </body>
    </html>
  )
}
