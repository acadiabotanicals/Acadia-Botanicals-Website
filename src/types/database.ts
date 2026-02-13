export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string
          name: string
          slug: string
          description: string
          short_description: string
          category: 'kratom' | 'kava' | 'cbd' | 'mushrooms' | 'bundles'
          subcategory: string | null
          price: number
          compare_at_price: number | null
          images: string[]
          effect_tags: string[]
          potency_level: 'beginner' | 'moderate' | 'advanced'
          strain_type: string | null
          lab_tested: boolean
          is_featured: boolean
          is_subscription_eligible: boolean
          variants: ProductVariant[]
          rating: number
          review_count: number
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['products']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['products']['Insert']>
      }
      inventory: {
        Row: {
          id: string
          product_id: string
          location_id: string
          quantity: number
          low_stock_threshold: number
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['inventory']['Row'], 'id' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['inventory']['Insert']>
      }
      locations: {
        Row: {
          id: string
          name: string
          slug: string
          address: string
          city: string
          state: string
          zip: string
          phone: string
          email: string
          hours: StoreHours
          is_warehouse: boolean
          latitude: number
          longitude: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['locations']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['locations']['Insert']>
      }
      orders: {
        Row: {
          id: string
          customer_id: string
          status: 'pending' | 'confirmed' | 'processing' | 'shipped' | 'ready_for_pickup' | 'completed' | 'cancelled'
          fulfillment_type: 'shipping' | 'pickup'
          pickup_location_id: string | null
          items: OrderItem[]
          subtotal: number
          tax: number
          shipping: number
          total: number
          shipping_address: Address | null
          stripe_payment_intent_id: string | null
          loyalty_points_earned: number
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['orders']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['orders']['Insert']>
      }
      customers: {
        Row: {
          id: string
          auth_id: string
          email: string
          first_name: string
          last_name: string
          phone: string | null
          loyalty_points: number
          addresses: Address[]
          wishlist: string[]
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['customers']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['customers']['Insert']>
      }
      reviews: {
        Row: {
          id: string
          product_id: string
          customer_id: string
          rating: number
          title: string
          body: string
          verified_purchase: boolean
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['reviews']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['reviews']['Insert']>
      }
    }
    Views: {}
    Functions: {}
    Enums: {}
  }
}

export interface ProductVariant {
  id: string
  name: string
  size: string
  price: number
  sku: string
}

export interface StoreHours {
  monday: { open: string; close: string }
  tuesday: { open: string; close: string }
  wednesday: { open: string; close: string }
  thursday: { open: string; close: string }
  friday: { open: string; close: string }
  saturday: { open: string; close: string }
  sunday: { open: string; close: string }
}

export interface Address {
  line1: string
  line2?: string
  city: string
  state: string
  zip: string
  country: string
}

export interface OrderItem {
  product_id: string
  variant_id: string
  name: string
  quantity: number
  price: number
  image: string
}

export type Product = Database['public']['Tables']['products']['Row']
export type Location = Database['public']['Tables']['locations']['Row']
export type Order = Database['public']['Tables']['orders']['Row']
export type Customer = Database['public']['Tables']['customers']['Row']
export type Review = Database['public']['Tables']['reviews']['Row']
export type Inventory = Database['public']['Tables']['inventory']['Row']
