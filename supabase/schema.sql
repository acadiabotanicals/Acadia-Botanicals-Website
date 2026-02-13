-- Acadia Botanicals - Supabase Database Schema
-- Run this SQL in Supabase SQL Editor to set up your database

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- LOCATIONS TABLE
-- ============================================
create table public.locations (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text not null unique,
  address text not null,
  city text not null,
  state text not null,
  zip text not null,
  phone text not null,
  email text not null,
  hours jsonb not null default '{}',
  is_warehouse boolean not null default false,
  latitude double precision not null,
  longitude double precision not null,
  created_at timestamp with time zone default now() not null
);

-- ============================================
-- PRODUCTS TABLE
-- ============================================
create table public.products (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  slug text not null unique,
  description text not null,
  short_description text not null,
  category text not null check (category in ('kratom', 'kava', 'cbd', 'mushrooms', 'bundles')),
  subcategory text,
  price integer not null, -- Price in cents
  compare_at_price integer,
  images text[] not null default '{}',
  effect_tags text[] not null default '{}',
  potency_level text not null check (potency_level in ('beginner', 'moderate', 'advanced')),
  strain_type text,
  lab_tested boolean not null default true,
  is_featured boolean not null default false,
  is_subscription_eligible boolean not null default false,
  variants jsonb not null default '[]',
  rating numeric(2,1) not null default 0,
  review_count integer not null default 0,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

-- ============================================
-- INVENTORY TABLE (per location)
-- ============================================
create table public.inventory (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid not null references public.products(id) on delete cascade,
  location_id uuid not null references public.locations(id) on delete cascade,
  quantity integer not null default 0,
  low_stock_threshold integer not null default 5,
  updated_at timestamp with time zone default now() not null,
  unique(product_id, location_id)
);

-- ============================================
-- CUSTOMERS TABLE
-- ============================================
create table public.customers (
  id uuid default uuid_generate_v4() primary key,
  auth_id uuid not null unique references auth.users(id) on delete cascade,
  email text not null,
  first_name text not null,
  last_name text not null,
  phone text,
  loyalty_points integer not null default 0,
  addresses jsonb not null default '[]',
  wishlist uuid[] not null default '{}',
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

-- ============================================
-- ORDERS TABLE
-- ============================================
create table public.orders (
  id uuid default uuid_generate_v4() primary key,
  customer_id uuid not null references public.customers(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'confirmed', 'processing', 'shipped', 'ready_for_pickup', 'completed', 'cancelled')),
  fulfillment_type text not null check (fulfillment_type in ('shipping', 'pickup')),
  pickup_location_id uuid references public.locations(id),
  items jsonb not null default '[]',
  subtotal integer not null,
  tax integer not null default 0,
  shipping integer not null default 0,
  total integer not null,
  shipping_address jsonb,
  stripe_payment_intent_id text,
  loyalty_points_earned integer not null default 0,
  created_at timestamp with time zone default now() not null,
  updated_at timestamp with time zone default now() not null
);

-- ============================================
-- REVIEWS TABLE
-- ============================================
create table public.reviews (
  id uuid default uuid_generate_v4() primary key,
  product_id uuid not null references public.products(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  rating integer not null check (rating >= 1 and rating <= 5),
  title text not null,
  body text not null,
  verified_purchase boolean not null default false,
  created_at timestamp with time zone default now() not null
);

-- ============================================
-- INDEXES
-- ============================================
create index idx_products_category on public.products(category);
create index idx_products_slug on public.products(slug);
create index idx_products_featured on public.products(is_featured) where is_featured = true;
create index idx_inventory_product on public.inventory(product_id);
create index idx_inventory_location on public.inventory(location_id);
create index idx_orders_customer on public.orders(customer_id);
create index idx_orders_status on public.orders(status);
create index idx_reviews_product on public.reviews(product_id);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================
alter table public.locations enable row level security;
alter table public.products enable row level security;
alter table public.inventory enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.reviews enable row level security;

-- Public read access for products, locations, inventory, reviews
create policy "Public read access" on public.products for select using (true);
create policy "Public read access" on public.locations for select using (true);
create policy "Public read access" on public.inventory for select using (true);
create policy "Public read access" on public.reviews for select using (true);

-- Customers can read/update their own data
create policy "Users can read own data" on public.customers for select using (auth.uid() = auth_id);
create policy "Users can update own data" on public.customers for update using (auth.uid() = auth_id);

-- Customers can read their own orders
create policy "Users can read own orders" on public.orders for select using (
  customer_id in (select id from public.customers where auth_id = auth.uid())
);

-- Customers can create orders
create policy "Users can create orders" on public.orders for insert with check (
  customer_id in (select id from public.customers where auth_id = auth.uid())
);

-- Customers can create reviews
create policy "Users can create reviews" on public.reviews for insert with check (
  customer_id in (select id from public.customers where auth_id = auth.uid())
);

-- ============================================
-- FUNCTIONS & TRIGGERS
-- ============================================

-- Auto-update updated_at timestamp
create or replace function public.handle_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger set_updated_at before update on public.products
  for each row execute function public.handle_updated_at();

create trigger set_updated_at before update on public.inventory
  for each row execute function public.handle_updated_at();

create trigger set_updated_at before update on public.customers
  for each row execute function public.handle_updated_at();

create trigger set_updated_at before update on public.orders
  for each row execute function public.handle_updated_at();

-- Auto-create customer profile on auth signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.customers (auth_id, email, first_name, last_name)
  values (new.id, new.email, '', '');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Update product rating when review is added
create or replace function public.update_product_rating()
returns trigger as $$
begin
  update public.products
  set
    rating = (select round(avg(rating)::numeric, 1) from public.reviews where product_id = new.product_id),
    review_count = (select count(*) from public.reviews where product_id = new.product_id)
  where id = new.product_id;
  return new;
end;
$$ language plpgsql;

create trigger update_rating_on_review
  after insert on public.reviews
  for each row execute function public.update_product_rating();

-- ============================================
-- SEED DATA: LOCATIONS
-- ============================================
insert into public.locations (name, slug, address, city, state, zip, phone, email, hours, is_warehouse, latitude, longitude) values
('Penfield', 'penfield', '2133 Penfield Road', 'Penfield', 'NY', '14526', '(585) 555-0101', 'penfield@acadiabotanicals.com', '{"monday": {"open": "10:00 AM", "close": "8:00 PM"}, "tuesday": {"open": "10:00 AM", "close": "8:00 PM"}, "wednesday": {"open": "10:00 AM", "close": "8:00 PM"}, "thursday": {"open": "10:00 AM", "close": "8:00 PM"}, "friday": {"open": "10:00 AM", "close": "9:00 PM"}, "saturday": {"open": "10:00 AM", "close": "9:00 PM"}, "sunday": {"open": "11:00 AM", "close": "6:00 PM"}}', false, 43.1548, -77.4494),
('Victor', 'victor', '300 High Street', 'Victor', 'NY', '14564', '(585) 555-0102', 'victor@acadiabotanicals.com', '{"monday": {"open": "10:00 AM", "close": "8:00 PM"}, "tuesday": {"open": "10:00 AM", "close": "8:00 PM"}, "wednesday": {"open": "10:00 AM", "close": "8:00 PM"}, "thursday": {"open": "10:00 AM", "close": "8:00 PM"}, "friday": {"open": "10:00 AM", "close": "9:00 PM"}, "saturday": {"open": "10:00 AM", "close": "9:00 PM"}, "sunday": {"open": "11:00 AM", "close": "6:00 PM"}}', false, 42.9831, -77.4089),
('Stroudsburg', 'stroudsburg', '645 Main Street', 'Stroudsburg', 'PA', '18360', '(570) 555-0103', 'stroudsburg@acadiabotanicals.com', '{"monday": {"open": "10:00 AM", "close": "8:00 PM"}, "tuesday": {"open": "10:00 AM", "close": "8:00 PM"}, "wednesday": {"open": "10:00 AM", "close": "8:00 PM"}, "thursday": {"open": "10:00 AM", "close": "8:00 PM"}, "friday": {"open": "10:00 AM", "close": "9:00 PM"}, "saturday": {"open": "10:00 AM", "close": "9:00 PM"}, "sunday": {"open": "11:00 AM", "close": "6:00 PM"}}', false, 40.9862, -75.1946),
('Warehouse', 'warehouse', '100 Commerce Drive', 'Rochester', 'NY', '14623', '(585) 555-0100', 'warehouse@acadiabotanicals.com', '{}', true, 43.1566, -77.6088);
