export * from './database'

export interface CartItem {
  productId: string
  variantId: string
  name: string
  image: string
  price: number
  size: string
  quantity: number
  slug: string
}

export interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: number
}

export type FulfillmentType = 'shipping' | 'pickup'

export interface CheckoutState {
  fulfillmentType: FulfillmentType
  pickupLocationId?: string
  shippingAddress?: {
    line1: string
    line2?: string
    city: string
    state: string
    zip: string
    country: string
  }
  email: string
  firstName: string
  lastName: string
  phone: string
}
