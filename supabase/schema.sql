-- Real Sweetener — Supabase schema (integration starting point)
-- Bootstrap this schema before applying timestamped files in supabase/migrations/.
-- Existing installations should apply only the newer migrations after verifying
-- that this baseline schema is already present.
--
-- Compliance data is currently managed through the server-side JSON store
-- (src/lib/server/compliance-store.ts, data/compliance.json + data/uploads/).
-- The compliance tables below mirror that shape for a future Supabase migration.
-- Public visibility is enforced by RLS: only VERIFIED / APPROVED records are
-- readable by anonymous and customer roles; admins listed in
-- public.admin_users have full access via public.is_admin(). Documents should live in a private storage bucket and be
-- served only through the application's document route after verification.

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

-- Admin allowlist checked by public.is_admin() and the admin login route.
create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  email text not null,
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
-- Compliance, transparency & trust
-- ---------------------------------------------------------------------------
create table if not exists public.fssai_licences (
  id text primary key default 'f-1' check (id = 'f-1'),
  licence_number text,
  licence_holder text,
  licence_category text,
  validity_from date,
  validity_to date,
  status text not null default 'PENDING'
    check (status in ('PENDING', 'UNDER_REVIEW', 'VERIFIED')),
  document_url text,
  uploaded_at timestamptz,
  updated_at timestamptz not null default now(),
  constraint fssai_licence_number_format check (
    licence_number is null or licence_number ~ '^[0-9]{14}$'
  )
);

create table if not exists public.certifications (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  authority text,
  product text,
  issue_date date,
  expiry_date date,
  status text not null default 'PENDING'
    check (status in ('PENDING', 'UNDER_REVIEW', 'VERIFIED')),
  document_url text,
  uploaded_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.product_compliance (
  product_id uuid primary key references public.products(id) on delete cascade,
  ingredient_statement text,
  ingredient_quantities text,
  ingredient_function text,
  allergen_info text,
  additives_preservatives text,
  serving_size text,
  storage_instructions text,
  manufacturer_details text,
  nutritional_info text,
  verification_status text not null default 'PENDING'
    check (verification_status in ('PENDING', 'UNDER_REVIEW', 'VERIFIED')),
  updated_at timestamptz not null default now()
);

create table if not exists public.customer_reviews (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  customer_email text,
  customer_city text not null,
  customer_state text not null,
  language text not null default 'English'
    check (language in ('Tamil', 'Thanglish', 'English', 'Kannada', 'Malayalam', 'Telugu')),
  product_purchased text not null,
  product_id uuid references public.products(id) on delete set null,
  review_title text,
  description text not null,
  rating integer not null check (rating between 1 and 5),
  review_date date not null,
  image_url text,
  verified_purchase boolean not null default false,
  status text not null default 'PENDING'
    check (status in ('PENDING', 'APPROVED', 'REJECTED', 'DELETED')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  approved_at timestamptz
);

-- Safe upgrades for projects where customer_reviews already exists.
alter table public.customer_reviews add column if not exists customer_email text;
alter table public.customer_reviews add column if not exists customer_city text;
alter table public.customer_reviews add column if not exists customer_state text;
alter table public.customer_reviews add column if not exists language text not null default 'English';
alter table public.customer_reviews add column if not exists product_id uuid references public.products(id) on delete set null;
alter table public.customer_reviews add column if not exists review_title text;
alter table public.customer_reviews add column if not exists image_url text;
alter table public.customer_reviews add column if not exists approved_at timestamptz;

do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'customer_reviews_language_check'
  ) then
    alter table public.customer_reviews
      add constraint customer_reviews_language_check
      check (language in ('Tamil', 'Thanglish', 'English', 'Kannada', 'Malayalam', 'Telugu'));
  end if;

  -- Allow DELETED status for soft deletion.
  if not exists (
    select 1 from pg_constraint where conname = 'customer_reviews_status_check'
  ) then
    alter table public.customer_reviews
      add constraint customer_reviews_status_check
      check (status in ('PENDING', 'APPROVED', 'REJECTED', 'DELETED'));
  end if;
end
$$;

create index if not exists customer_reviews_status_created_idx
  on public.customer_reviews (status, created_at desc);
create index if not exists customer_reviews_location_idx
  on public.customer_reviews (customer_state, customer_city);
create index if not exists customer_reviews_language_idx
  on public.customer_reviews (language);
create index if not exists customer_reviews_product_idx
  on public.customer_reviews (product_purchased);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text,
  category text not null
    check (category in ('Products', 'Usage', 'Orders', 'Shipping', 'Support')),
  status text not null default 'PENDING'
    check (status in ('PENDING', 'APPROVED', 'REJECTED')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.claim_audits (
  id uuid primary key default gen_random_uuid(),
  claim text not null,
  location text,
  supporting_document text,
  status text not null default 'UNVERIFIED'
    check (status in ('UNVERIFIED', 'UNDER_REVIEW', 'APPROVED_FOR_PUBLICATION', 'REJECTED')),
  responsible_reviewer text,
  approval_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.compliance_audit_logs (
  id uuid primary key default gen_random_uuid(),
  "timestamp" timestamptz not null default now(),
  actor text not null,
  action text not null,
  section text not null
    check (section in ('licence', 'certifications', 'reviews', 'faqs', 'claims', 'products')),
  summary text not null
);

-- Admin check used by RLS policies. Membership is controlled by admin_users.
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admin_users
    where user_id = auth.uid()
  );
$$;

-- ---------------------------------------------------------------------------
-- Indexes
-- ---------------------------------------------------------------------------
create index if not exists orders_user_id_idx on public.orders(user_id);
create index if not exists orders_status_idx on public.orders(status);
create index if not exists orders_created_at_idx on public.orders(created_at desc);
create index if not exists order_items_order_id_idx on public.order_items(order_id);
create index if not exists products_slug_idx on public.products(slug);
create index if not exists certifications_status_idx on public.certifications(status);
create index if not exists customer_reviews_status_idx on public.customer_reviews(status);
create index if not exists customer_reviews_product_id_idx on public.customer_reviews(product_id);
create index if not exists customer_reviews_rating_idx on public.customer_reviews(rating);
create index if not exists customer_reviews_status_created_idx
  on public.customer_reviews(status, created_at desc);
create index if not exists customer_reviews_region_idx
  on public.customer_reviews(customer_state, customer_city);
create index if not exists faqs_status_idx on public.faqs(status);
create index if not exists compliance_audit_logs_timestamp_idx
  on public.compliance_audit_logs("timestamp" desc);

-- ---------------------------------------------------------------------------
-- Row Level Security
-- ---------------------------------------------------------------------------
alter table public.products enable row level security;
alter table public.product_variants enable row level security;
alter table public.profiles enable row level security;
alter table public.admin_users enable row level security;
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
-- Compliance RLS: public reads verified/approved records only; admins manage all
-- ---------------------------------------------------------------------------
alter table public.fssai_licences enable row level security;
alter table public.certifications enable row level security;
alter table public.product_compliance enable row level security;
alter table public.customer_reviews enable row level security;
alter table public.faqs enable row level security;
alter table public.claim_audits enable row level security;
alter table public.compliance_audit_logs enable row level security;

create policy "verified licence is publicly readable"
  on public.fssai_licences for select using (
    status = 'VERIFIED'
    and licence_number is not null
    and licence_holder is not null
    and licence_category is not null
    and document_url is not null
    and (validity_to is null or validity_to >= current_date)
  );

create policy "verified certifications are publicly readable"
  on public.certifications for select using (
    status = 'VERIFIED'
    and authority is not null
    and expiry_date is not null
    and expiry_date >= current_date
    and document_url is not null
  );

create policy "verified product compliance is publicly readable"
  on public.product_compliance for select using (
    verification_status = 'VERIFIED'
    and ingredient_statement is not null and btrim(ingredient_statement) <> ''
    and allergen_info is not null and btrim(allergen_info) <> ''
    and additives_preservatives is not null and btrim(additives_preservatives) <> ''
    and serving_size is not null and btrim(serving_size) <> ''
    and storage_instructions is not null and btrim(storage_instructions) <> ''
    and manufacturer_details is not null and btrim(manufacturer_details) <> ''
    and nutritional_info is not null and btrim(nutritional_info) <> ''
  );

-- Public visitors never read public.customer_reviews directly, because that
-- table stores private customer_email values. Instead they read the safe
-- public.customer_reviews_public view defined below, which exposes only
-- APPROVED reviews and omits customer email addresses.
create policy "visitors submit pending reviews"
  on public.customer_reviews for insert
  with check (
    status = 'PENDING'
    and verified_purchase = false
    and customer_name is not null and btrim(customer_name) <> ''
    and customer_email is not null and btrim(customer_email) <> ''
    and customer_city is not null and btrim(customer_city) <> ''
    and customer_state is not null and btrim(customer_state) <> ''
    and customer_state in (
      'Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Telangana',
      'Madhya Pradesh', 'Chhattisgarh'
    )
    and language in ('Tamil', 'Thanglish', 'English', 'Kannada', 'Malayalam', 'Telugu')
    and description is not null and btrim(description) <> ''
    and rating between 1 and 5
  );

create policy "approved faqs are publicly readable"
  on public.faqs for select using (
    status = 'APPROVED'
    and answer is not null and btrim(answer) <> ''
  );

-- Claim audits and audit logs are internal-only (no public policies).
create policy "admins manage fssai licences"
  on public.fssai_licences for all
  using (public.is_admin()) with check (public.is_admin());

create policy "admins manage certifications"
  on public.certifications for all
  using (public.is_admin()) with check (public.is_admin());

create policy "admins manage product compliance"
  on public.product_compliance for all
  using (public.is_admin()) with check (public.is_admin());

create policy "admins manage customer reviews"
  on public.customer_reviews for all
  using (public.is_admin()) with check (public.is_admin());

-- Safe public projection: only APPROVED reviews, no customer email addresses.
-- Public visitors query this view instead of the base table.
create or replace view public.customer_reviews_public as
select
  id,
  customer_name,
  customer_city,
  customer_state,
  language,
  product_purchased,
  product_id,
  review_title,
  description,
  rating,
  review_date,
  image_url,
  verified_purchase,
  created_at
from public.customer_reviews
where status = 'APPROVED'
  and customer_name is not null and btrim(customer_name) <> ''
  and customer_city is not null and btrim(customer_city) <> ''
  and customer_state is not null and btrim(customer_state) <> ''
  and customer_state in (
    'Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Telangana',
    'Madhya Pradesh', 'Chhattisgarh'
  )
  and language in ('Tamil', 'Thanglish', 'English', 'Kannada', 'Malayalam', 'Telugu')
  and description is not null and btrim(description) <> '';

grant select on public.customer_reviews_public to anon, authenticated;

create policy "admins manage faqs"
  on public.faqs for all
  using (public.is_admin()) with check (public.is_admin());

create policy "admins manage claim audits"
  on public.claim_audits for all
  using (public.is_admin()) with check (public.is_admin());

create policy "admins read compliance audit logs"
  on public.compliance_audit_logs for select
  using (public.is_admin());

create policy "admins append compliance audit logs"
  on public.compliance_audit_logs for insert
  with check (public.is_admin());

-- Storage (apply separately in the Supabase dashboard or migrations):
-- create a PRIVATE bucket named "compliance-documents"; do not add public read
-- policies. Uploads go through server-side admin routes using the service role
-- and are served to visitors only after verification via the app's document
-- route. Expired or unverified files must never be exposed.

-- ---------------------------------------------------------------------------
-- Seed coupons (match src/lib/data/content.ts)
-- ---------------------------------------------------------------------------
insert into public.coupons (code, description, type, value, min_subtotal)
values
  ('SWEET10', '10% off orders over ₹499', 'percent', 10, 499),
  ('FIRSTSWEET', '₹100 off your first order over ₹999', 'flat', 100, 999)
on conflict (code) do nothing;
