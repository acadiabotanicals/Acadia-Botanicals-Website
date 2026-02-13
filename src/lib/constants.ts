export const STORE_LOCATIONS = [
  {
    id: 'penfield',
    name: 'Penfield',
    fullName: 'Acadia Botanicals - Penfield',
    address: '2133 Penfield Road',
    city: 'Penfield',
    state: 'NY',
    zip: '14526',
    phone: '(585) 555-0101',
    email: 'penfield@acadiabotanicals.com',
    hours: {
      monday: { open: '10:00 AM', close: '8:00 PM' },
      tuesday: { open: '10:00 AM', close: '8:00 PM' },
      wednesday: { open: '10:00 AM', close: '8:00 PM' },
      thursday: { open: '10:00 AM', close: '8:00 PM' },
      friday: { open: '10:00 AM', close: '9:00 PM' },
      saturday: { open: '10:00 AM', close: '9:00 PM' },
      sunday: { open: '11:00 AM', close: '6:00 PM' },
    },
    coordinates: { lat: 43.1548, lng: -77.4494 },
    isWarehouse: false,
  },
  {
    id: 'victor',
    name: 'Victor',
    fullName: 'Acadia Botanicals - Victor',
    address: '300 High Street',
    city: 'Victor',
    state: 'NY',
    zip: '14564',
    phone: '(585) 555-0102',
    email: 'victor@acadiabotanicals.com',
    hours: {
      monday: { open: '10:00 AM', close: '8:00 PM' },
      tuesday: { open: '10:00 AM', close: '8:00 PM' },
      wednesday: { open: '10:00 AM', close: '8:00 PM' },
      thursday: { open: '10:00 AM', close: '8:00 PM' },
      friday: { open: '10:00 AM', close: '9:00 PM' },
      saturday: { open: '10:00 AM', close: '9:00 PM' },
      sunday: { open: '11:00 AM', close: '6:00 PM' },
    },
    coordinates: { lat: 42.9831, lng: -77.4089 },
    isWarehouse: false,
  },
  {
    id: 'stroudsburg',
    name: 'Stroudsburg',
    fullName: 'Acadia Botanicals - Stroudsburg',
    address: '645 Main Street',
    city: 'Stroudsburg',
    state: 'PA',
    zip: '18360',
    phone: '(570) 555-0103',
    email: 'stroudsburg@acadiabotanicals.com',
    hours: {
      monday: { open: '10:00 AM', close: '8:00 PM' },
      tuesday: { open: '10:00 AM', close: '8:00 PM' },
      wednesday: { open: '10:00 AM', close: '8:00 PM' },
      thursday: { open: '10:00 AM', close: '8:00 PM' },
      friday: { open: '10:00 AM', close: '9:00 PM' },
      saturday: { open: '10:00 AM', close: '9:00 PM' },
      sunday: { open: '11:00 AM', close: '6:00 PM' },
    },
    coordinates: { lat: 40.9862, lng: -75.1946 },
    isWarehouse: false,
  },
] as const

export const PRODUCT_CATEGORIES = [
  { id: 'kratom', name: 'Kratom', description: 'Premium kratom capsules, powders, extracts & energy shots', icon: 'Leaf', href: '/products?category=kratom' },
  { id: 'kava', name: 'Kava', description: 'Traditional kava powder, tinctures & ready-to-drink', icon: 'Droplets', href: '/products?category=kava' },
  { id: 'cbd', name: 'CBD', description: 'Lab-tested CBD gummies, tinctures & topicals', icon: 'Flower2', href: '/products?category=cbd' },
  { id: 'mushrooms', name: 'Functional Mushrooms', description: "Lion's mane, reishi, cordyceps — capsules, powder & coffee blends", icon: 'TreePine', href: '/products?category=mushrooms' },
  { id: 'bundles', name: 'Bundles & Kits', description: 'Curated starter kits and value bundles', icon: 'Package', href: '/products?category=bundles' },
] as const

export const EFFECT_TAGS = ['Energy', 'Relaxation', 'Focus', 'Sleep', 'Mood', 'Pain Relief', 'Immunity', 'Recovery'] as const

export const POTENCY_LEVELS = [
  { id: 'beginner', label: 'Beginner', description: 'Perfect for those new to botanicals' },
  { id: 'moderate', label: 'Moderate', description: 'For experienced users seeking balanced effects' },
  { id: 'advanced', label: 'Advanced', description: 'Maximum potency for seasoned enthusiasts' },
] as const

export const TRUST_BADGES = [
  { title: 'Lab Tested', description: 'Every batch independently verified for purity and potency', icon: 'FlaskConical' },
  { title: 'GMP Certified', description: 'Manufactured in GMP-compliant facilities', icon: 'ShieldCheck' },
  { title: '5-Star Reviews', description: 'Thousands of satisfied customers nationwide', icon: 'Star' },
  { title: 'Fast Shipping', description: 'Free shipping on orders over $75', icon: 'Truck' },
] as const
