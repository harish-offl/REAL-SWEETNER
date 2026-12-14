-- Real Sweetner — Supabase schema (integration starting point)
-- Run in the Supabase SQL editor. The storefront currently runs in demo mode
-- using localStorage until these tables are wired into the app.

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Catalogue
-- ---------------------------------------------------------------------------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  short_name text not null,
  tagline text,
  description text,
  category text not null check (category in ('Drops', 'Powder', 'Sachets', 'Value Packs')),
  format text,
  weight text,
  price integer not null check (price >= 0),
  compare_at_price integer check (compare_at_price >= price),
  currency text not null default 'INR',
  stock integer not null default 0 check (stock >= 0),
  in_stock boolean not null default true,
  featured boolean not null default false,
  bestseller boolean not null default false,
  is_new boolean not null default false,
  badge text,
  accent text,
  accent_soft text,
  highlights jsonb not null default '[]'::jsonb,
  ingredients text,
  how_to_use jsonb not null default '[]'::jsonb,
  storage text,
  specifications jsonb not null default '[]'::jsonb,
  nutrition jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_variants (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  label text not null,
  price integer not null check (price >= 0),
  compare_at_price integer check (compare_at_price >= price),
  in_stock boolean not null default true,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Customers & orders
-- ---------------------------------------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  role text not null default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  user_id uuid references public.profiles(id) on delete set null,
  email text not null,
  phone text not null,
  customer_name text not null,
  shipping_name text not null,
  address_line1 text not null,
  address_line2 text,
  city text not null,
  state text not null,
  pincode text not null,
  subtotal integer not null check (subtotal >= 0),
  shipping integer not null default 0 check (shipping >= 0),
  discount integer not null default 0 check (discount >= 0),
  total integer not null check (total >= 0),
  currency text not null default 'INR',
  coupon_code text,
  payment_method text not null check (payment_method in ('razorpay', 'cod')),
  payment_status text not null default 'pending'
    check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled')),
  razorpay_order_id text,
  razorpay_payment_id text,
  is_demo boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  variant_id uuid references public.product_variants(id) on delete set null,
  name text not null,
  variant_label text,
  quantity integer not null check (quantity > 0),
  unit_price integer not null check (unit_price >= 0),
  line_total integer not null check (line_total >= 0)
);

-- ---------------------------------------------------------------------------
-- Marketing & support
-- ---------------------------------------------------------------------------
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  source text,
  created_at timestamptz not null default now()
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text,
  message text not null,
  status text not null default 'new' check (status in ('new', 'open', 'closed')),
  created_at timestamptz not null default now()
);

create table if not exists public.coupons (
  code text primary key,
  description text,
  type text not null check (type in ('percent', 'flat')),
  value integer not null check (value > 0),
  min_subtotal integer not null default 0 check (min_subtotal >= 0),
  active boolean not null default true,
  expires_at timestamptz,
  created_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------
create index if not exists orders_user_id_idx on public.orders(user_id);
create index if not exists orders_status_idx on public.orders(status);
create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists order_items_order_id_idx on public.order_items(order_id);
create index if not exists products_slug_idx on public.products(slug);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.profiles enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.contact_messages enable row level security;
alter table public.coupons enable row level security;

-- Public can read the catalogue and active coupons.
create policy "products are publicly readable"
  on public.products for select using (true);

create policy "variants are publicly readable"
  on public.product_variants for select using (true);

create policy "active coupons are publicly readable"
  on public.coupons for select using (active = true);

-- Customers can read their own profile and orders.
create policy "profiles are self readable"
  on public.profiles for select using (auth.uid() = id);

create policy "orders are self readable"
  on public.orders for select using (auth.uid() = user_id);

create policy "order items follow their order"
  on public.order_items for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_id and o.user_id = auth.uid()
    )
  );

-- Writes to newsletter/contact are done through the service role in API routes,
-- so no public insert policies are defined here. Catalogue, order and coupon
-- mutations should also go through server routes or an admin role check.

-- ---------------------------------------------------------------------------
-- Seed coupons (match src/lib/data/content.ts)
-- ---------------------------------------------------------------------------
insert into public.coupons (code, description, type, value, min_subtotal)
values
  ('SWEET10', '10% off orders over ₹499', 'percent', 10, 499),
  ('FIRSTSWEET', '₹100 off your first order over ₹999', 'flat', 100, 999)
on conflict (code) do nothing;
