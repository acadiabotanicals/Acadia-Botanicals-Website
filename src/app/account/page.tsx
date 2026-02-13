"use client"

import React, { useState } from 'react'
import { User, Package, Heart, MapPin, Star, LogIn, Mail, Lock, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'

export default function AccountPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [isSignUp, setIsSignUp] = useState(false)

  if (!isLoggedIn) {
    return (
      <div className="pt-20 md:pt-24 bg-cream min-h-screen flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-forest/10 flex items-center justify-center">
              <User className="h-8 w-8 text-forest" />
            </div>
            <CardTitle className="font-serif text-2xl">{isSignUp ? 'Create Account' : 'Welcome Back'}</CardTitle>
            <CardDescription>{isSignUp ? 'Join Acadia Botanicals for exclusive perks' : 'Sign in to your Acadia Botanicals account'}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isSignUp && (
              <div className="grid grid-cols-2 gap-4">
                <div><Label htmlFor="firstName">First Name</Label><Input id="firstName" placeholder="John" /></div>
                <div><Label htmlFor="lastName">Last Name</Label><Input id="lastName" placeholder="Doe" /></div>
              </div>
            )}
            <div><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="you@example.com" /></div>
            <div><Label htmlFor="password">Password</Label><Input id="password" type="password" placeholder="Enter your password" /></div>
            <Button className="w-full" size="lg" onClick={() => setIsLoggedIn(true)}>
              <LogIn className="h-4 w-4 mr-2" /> {isSignUp ? 'Create Account' : 'Sign In'}
            </Button>
            <div className="text-center">
              <button onClick={() => setIsSignUp(!isSignUp)} className="font-sans text-sm text-forest hover:underline">
                {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
              </button>
            </div>
            <p className="font-sans text-[10px] text-charcoal-light/50 text-center">
              Authentication powered by Supabase. Connect your Supabase project to enable full auth functionality.
            </p>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="pt-20 md:pt-24 bg-cream min-h-screen">
      <div className="container-wide py-8 md:py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="font-serif text-3xl font-bold text-charcoal">My Account</h1>
            <p className="font-sans text-charcoal-light">Welcome back, John!</p>
          </div>
          <Button variant="outline" onClick={() => setIsLoggedIn(false)}>Sign Out</Button>
        </div>

        {/* Loyalty points banner */}
        <div className="bg-gradient-to-r from-forest to-forest-600 rounded-xl p-6 mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
              <Award className="h-6 w-6 text-gold" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-cream">Loyalty Points</h3>
              <p className="font-sans text-xs text-cream/70">Earn 1 point per $1 spent</p>
            </div>
          </div>
          <div className="text-right">
            <span className="font-serif text-3xl font-bold text-gold">1,250</span>
            <p className="font-sans text-xs text-cream/70">points available</p>
          </div>
        </div>

        <Tabs defaultValue="orders" className="w-full">
          <TabsList className="bg-cream-200 rounded-xl p-1 w-full justify-start overflow-x-auto">
            <TabsTrigger value="orders" className="rounded-lg gap-2"><Package className="h-4 w-4" /> Orders</TabsTrigger>
            <TabsTrigger value="wishlist" className="rounded-lg gap-2"><Heart className="h-4 w-4" /> Wishlist</TabsTrigger>
            <TabsTrigger value="addresses" className="rounded-lg gap-2"><MapPin className="h-4 w-4" /> Addresses</TabsTrigger>
            <TabsTrigger value="settings" className="rounded-lg gap-2"><User className="h-4 w-4" /> Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="orders" className="mt-6 space-y-4">
            <Card><CardContent className="p-6 text-center"><Package className="h-12 w-12 text-cream-400 mx-auto mb-3" /><p className="font-serif text-lg text-charcoal">No orders yet</p><p className="font-sans text-sm text-charcoal-light mt-1">Your order history will appear here.</p></CardContent></Card>
          </TabsContent>

          <TabsContent value="wishlist" className="mt-6 space-y-4">
            <Card><CardContent className="p-6 text-center"><Heart className="h-12 w-12 text-cream-400 mx-auto mb-3" /><p className="font-serif text-lg text-charcoal">Your wishlist is empty</p><p className="font-sans text-sm text-charcoal-light mt-1">Save products you love for later.</p></CardContent></Card>
          </TabsContent>

          <TabsContent value="addresses" className="mt-6 space-y-4">
            <Card><CardContent className="p-6 text-center"><MapPin className="h-12 w-12 text-cream-400 mx-auto mb-3" /><p className="font-serif text-lg text-charcoal">No saved addresses</p><p className="font-sans text-sm text-charcoal-light mt-1">Add an address for faster checkout.</p><Button className="mt-4">Add Address</Button></CardContent></Card>
          </TabsContent>

          <TabsContent value="settings" className="mt-6">
            <Card><CardContent className="p-6 space-y-4">
              <h3 className="font-serif text-lg font-semibold">Profile Settings</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div><Label>First Name</Label><Input defaultValue="John" /></div>
                <div><Label>Last Name</Label><Input defaultValue="Doe" /></div>
                <div><Label>Email</Label><Input defaultValue="john@example.com" type="email" /></div>
                <div><Label>Phone</Label><Input defaultValue="(555) 123-4567" type="tel" /></div>
              </div>
              <Button>Save Changes</Button>
            </CardContent></Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
