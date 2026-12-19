-- Apply after supabase/schema.sql. This extends the existing schema without
-- replacing catalogue, order, review, or compliance tables.

alter table public.admin_users
  add column if not exists role text not null default 'super_admin';

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'admin_users_role_check'
      and conrelid = 'public.admin_users'::regclass
  ) then
    alter table public.admin_users
      add constraint admin_users_role_check
      check (role in ('super_admin', 'content_manager', 'order_manager', 'review_manager'));
  end if;
end
$$;

create or replace function public.has_admin_role(allowed_roles text[])
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_users
    where user_id = auth.uid()
      and role = any (allowed_roles)
  );
$$;

revoke all on function public.has_admin_role(text[]) from public;
grant execute on function public.has_admin_role(text[]) to authenticated;

alter table public.products
  add column if not exists storefront_id text,
  add column if not exists sku text,
  add column if not exists short_description text,
  add column if not exists primary_image_url text,
  add column if not exists primary_image_alt text,
  add column if not exists image_gallery jsonb not null default '[]'::jsonb,
  add column if not exists seo_title text,
  add column if not exists seo_description text,
  add column if not exists is_published boolean not null default true,
  add column if not exists display_order integer not null default 0,
  add column if not exists deleted_at timestamptz;

create unique index if not exists products_storefront_id_key
  on public.products (storefront_id)
  where storefront_id is not null;

alter table public.product_variants
  add column if not exists storefront_id text,
  add column if not exists sku text,
  add column if not exists stock integer,
  add column if not exists image_url text,
  add column if not exists display_order integer not null default 0;

create unique index if not exists product_variants_storefront_id_key
  on public.product_variants (storefront_id)
  where storefront_id is not null;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'product_variants_stock_nonnegative'
      and conrelid = 'public.product_variants'::regclass
  ) then
    alter table public.product_variants
      add constraint product_variants_stock_nonnegative
      check (stock is null or stock >= 0);
  end if;
end
$$;

alter table public.orders
  add column if not exists tracking_number text,
  add column if not exists admin_notes text,
  add column if not exists status_updated_at timestamptz not null default now();

alter table public.coupons
  add column if not exists starts_at timestamptz,
  add column if not exists max_uses integer,
  add column if not exists usage_count integer not null default 0;

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'coupons_usage_limits_check'
      and conrelid = 'public.coupons'::regclass
  ) then
    alter table public.coupons
      add constraint coupons_usage_limits_check
      check (
        usage_count >= 0
        and (max_uses is null or max_uses > 0)
      );
  end if;
end
$$;

create table if not exists public.order_status_history (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  previous_status text,
  next_status text not null
    check (next_status in ('pending', 'confirmed', 'packed', 'shipped', 'delivered', 'cancelled')),
  tracking_number text,
  note text,
  actor_user_id uuid references public.admin_users(user_id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists order_status_history_order_created_idx
  on public.order_status_history (order_id, created_at desc);

create table if not exists public.website_settings (
  id boolean primary key default true check (id),
  draft_settings jsonb not null default '{}'::jsonb,
  published_settings jsonb not null default '{}'::jsonb,
  updated_by uuid references public.admin_users(user_id) on delete set null,
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create table if not exists public.homepage_sections (
  section_key text primary key,
  draft_content jsonb not null default '{}'::jsonb,
  published_content jsonb,
  is_enabled boolean not null default true,
  display_order integer not null default 0,
  updated_by uuid references public.admin_users(user_id) on delete set null,
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create table if not exists public.website_pages (
  slug text primary key,
  draft_content jsonb not null default '{}'::jsonb,
  published_content jsonb,
  seo_title text,
  seo_description text,
  featured_image_url text,
  is_visible boolean not null default true,
  updated_by uuid references public.admin_users(user_id) on delete set null,
  updated_at timestamptz not null default now(),
  published_at timestamptz
);

create table if not exists public.media_library (
  id uuid primary key default gen_random_uuid(),
  storage_path text not null unique,
  public_url text not null,
  original_name text not null,
  mime_type text not null,
  size_bytes bigint not null check (size_bytes > 0),
  category text not null
    check (category in ('products', 'homepage', 'banners', 'reviews', 'certifications', 'promotions', 'website')),
  alt_text text not null default '',
  is_public boolean not null default true,
  uploaded_by uuid references public.admin_users(user_id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists media_library_category_created_idx
  on public.media_library (category, created_at desc);

create table if not exists public.notification_settings (
  id boolean primary key default true check (id),
  review_notifications_enabled boolean not null default true,
  purchase_notifications_enabled boolean not null default true,
  review_popup_duration integer not null default 7000 check (review_popup_duration > 0),
  purchase_popup_duration integer not null default 7000 check (purchase_popup_duration > 0),
  enable_product_images boolean not null default true,
  enable_customer_first_names boolean not null default true,
  max_visible_popups integer not null default 1 check (max_visible_popups > 0),
  updated_by uuid references public.admin_users(user_id) on delete set null,
  updated_at timestamptz not null default now()
);

create table if not exists public.website_content_revisions (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null
    check (entity_type in ('homepage_section', 'website_page', 'website_settings')),
  entity_key text not null,
  action text not null check (action in ('save', 'publish', 'restore')),
  snapshot jsonb not null,
  actor_user_id uuid references public.admin_users(user_id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists website_content_revisions_entity_created_idx
  on public.website_content_revisions (entity_type, entity_key, created_at desc);

create table if not exists public.admin_activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_user_id uuid references public.admin_users(user_id) on delete set null,
  action text not null,
  module text not null,
  record_id text,
  previous_value jsonb,
  updated_value jsonb,
  created_at timestamptz not null default now()
);

create index if not exists admin_activity_logs_created_idx
  on public.admin_activity_logs (created_at desc);

alter table public.order_status_history enable row level security;
alter table public.website_settings enable row level security;
alter table public.homepage_sections enable row level security;
alter table public.website_pages enable row level security;
alter table public.media_library enable row level security;
alter table public.notification_settings enable row level security;
alter table public.website_content_revisions enable row level security;
alter table public.admin_activity_logs enable row level security;

drop policy if exists "admins manage products" on public.products;
create policy "admins manage products"
  on public.products for all
  using (public.has_admin_role(array['super_admin']))
  with check (public.has_admin_role(array['super_admin']));

drop policy if exists "admins manage product variants" on public.product_variants;
create policy "admins manage product variants"
  on public.product_variants for all
  using (public.has_admin_role(array['super_admin']))
  with check (public.has_admin_role(array['super_admin']));

drop policy if exists "admins manage coupons" on public.coupons;
create policy "admins manage coupons"
  on public.coupons for all
  using (public.has_admin_role(array['super_admin']))
  with check (public.has_admin_role(array['super_admin']));

drop policy if exists "admins manage orders" on public.orders;
create policy "admins manage orders"
  on public.orders for all
  using (public.has_admin_role(array['super_admin', 'order_manager']))
  with check (public.has_admin_role(array['super_admin', 'order_manager']));

drop policy if exists "admins manage order items" on public.order_items;
create policy "admins manage order items"
  on public.order_items for all
  using (public.has_admin_role(array['super_admin', 'order_manager']))
  with check (public.has_admin_role(array['super_admin', 'order_manager']));

drop policy if exists "admins manage order status history" on public.order_status_history;
create policy "admins manage order status history"
  on public.order_status_history for all
  using (public.has_admin_role(array['super_admin', 'order_manager']))
  with check (public.has_admin_role(array['super_admin', 'order_manager']));

drop policy if exists "admins manage website settings" on public.website_settings;
create policy "admins manage website settings"
  on public.website_settings for all
  using (public.has_admin_role(array['super_admin', 'content_manager']))
  with check (public.has_admin_role(array['super_admin', 'content_manager']));

create or replace view public.website_settings_public
with (security_barrier = true)
as
select published_settings
from public.website_settings
where id = true;

revoke all on public.website_settings from anon, authenticated;
grant select on public.website_settings_public to anon, authenticated;

drop policy if exists "admins manage homepage sections" on public.homepage_sections;
create policy "admins manage homepage sections"
  on public.homepage_sections for all
  using (public.has_admin_role(array['super_admin', 'content_manager']))
  with check (public.has_admin_role(array['super_admin', 'content_manager']));

create or replace view public.homepage_sections_public
with (security_barrier = true)
as
select section_key, published_content, is_enabled, display_order
from public.homepage_sections
where is_enabled and published_content is not null;

revoke all on public.homepage_sections from anon, authenticated;
grant select on public.homepage_sections_public to anon, authenticated;

drop policy if exists "admins manage website pages" on public.website_pages;
create policy "admins manage website pages"
  on public.website_pages for all
  using (public.has_admin_role(array['super_admin', 'content_manager']))
  with check (public.has_admin_role(array['super_admin', 'content_manager']));

create or replace view public.website_pages_public
with (security_barrier = true)
as
select slug, published_content, seo_title, seo_description, featured_image_url
from public.website_pages
where is_visible and published_content is not null;

revoke all on public.website_pages from anon, authenticated;
grant select on public.website_pages_public to anon, authenticated;

drop policy if exists "admins manage media metadata" on public.media_library;
create policy "admins manage media metadata"
  on public.media_library for all
  using (public.has_admin_role(array['super_admin', 'content_manager']))
  with check (public.has_admin_role(array['super_admin', 'content_manager']));

create or replace view public.media_library_public
with (security_barrier = true)
as
select id, storage_path, public_url, category, alt_text
from public.media_library
where is_public;

revoke all on public.media_library from anon, authenticated;
grant select on public.media_library_public to anon, authenticated;

drop policy if exists "admins manage notification settings" on public.notification_settings;
create policy "admins manage notification settings"
  on public.notification_settings for all
  using (public.has_admin_role(array['super_admin', 'content_manager']))
  with check (public.has_admin_role(array['super_admin', 'content_manager']));

create or replace view public.notification_settings_public
with (security_barrier = true)
as
select
  review_notifications_enabled,
  purchase_notifications_enabled,
  review_popup_duration,
  purchase_popup_duration,
  enable_product_images,
  enable_customer_first_names,
  max_visible_popups
from public.notification_settings
where id = true;

revoke all on public.notification_settings from anon, authenticated;
grant select on public.notification_settings_public to anon, authenticated;

drop policy if exists "admins manage website content revisions" on public.website_content_revisions;
create policy "admins manage website content revisions"
  on public.website_content_revisions for all
  using (public.has_admin_role(array['super_admin', 'content_manager']))
  with check (public.has_admin_role(array['super_admin', 'content_manager']));

drop policy if exists "admins read activity logs" on public.admin_activity_logs;
create policy "admins read activity logs"
  on public.admin_activity_logs for select
  using (public.has_admin_role(array['super_admin']));

drop policy if exists "admins append activity logs" on public.admin_activity_logs;
create policy "admins append activity logs"
  on public.admin_activity_logs for insert
  with check (public.has_admin_role(array['super_admin', 'content_manager', 'order_manager', 'review_manager']));

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'real-sweetener-media',
  'real-sweetener-media',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/avif']
)
on conflict (id) do update
set
  public = excluded.public,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "public read real sweetener media" on storage.objects;
create policy "public read real sweetener media"
  on storage.objects for select
  using (bucket_id = 'real-sweetener-media');
