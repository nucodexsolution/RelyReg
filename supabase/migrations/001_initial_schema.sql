-- RelyReg CMS & Enquiry Management Platform
-- Migration 001: Normalized PostgreSQL Schema, Triggers, Storage & RLS

create extension if not exists "pgcrypto";

-- ============================================================================
-- 1. UTILITY TRIGGERS
-- ============================================================================
create or replace function public.handle_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = timezone('utc', now());
  return new;
end;
$$;

-- ============================================================================
-- 2. RBAC: ROLES, PERMISSIONS, PROFILES
-- ============================================================================
create table if not exists public.roles (
  id uuid primary key default gen_random_uuid(),
  name text not null unique, -- super_admin, content_manager, editor, enquiry_manager
  label text not null,
  description text,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.permissions (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  module text not null,
  description text
);

create table if not exists public.role_permissions (
  role_id uuid not null references public.roles(id) on delete cascade,
  permission_id uuid not null references public.permissions(id) on delete cascade,
  primary key (role_id, permission_id)
);

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role_id uuid references public.roles(id) on delete set null,
  avatar_url text,
  is_active boolean not null default true,
  last_login_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_profiles_updated_at
before update on public.profiles
for each row execute function public.handle_updated_at();

-- Helper function to check role name safely inside RLS
create or replace function public.current_user_role()
returns text
language sql
stable
security definer
set search_path = public
as $$
  select r.name
  from public.profiles p
  join public.roles r on r.id = p.role_id
  where p.id = auth.uid() and p.is_active = true
  limit 1;
$$;

create or replace function public.is_admin_user()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.is_active = true
  );
$$;

-- ============================================================================
-- 3. WEBSITE SETTINGS & NAVIGATION
-- ============================================================================
create table if not exists public.website_settings (
  id uuid primary key default gen_random_uuid(),
  company_name text not null default 'RelyReg',
  website_name text not null default 'RelyReg – Regulatory & Quality Consulting',
  logo_url text default '/Logo.png',
  favicon_url text default '/Logo.png',
  company_description text,
  official_email text default 'contact@relyreg.com',
  secondary_email text,
  phone_number text default '+91 96018 93213',
  whatsapp_number text,
  address text default 'Ahmedabad, Gujarat, India',
  business_hours text default 'Monday – Saturday, 9:00 AM – 7:00 PM IST',
  copyright_text text default '© 2026 RelyReg. All rights reserved.',
  header_cta_text text default 'Book a Consultation',
  header_cta_url text default '/consultation',
  footer_description text,
  social_linkedin text default 'https://www.linkedin.com/company/relyreg',
  social_facebook text,
  social_instagram text,
  social_youtube text,
  default_seo_title text default 'RelyReg | Medical Device Regulatory & Quality Consulting',
  default_seo_description text,
  default_og_image text default '/Logo.png',
  robots_txt text default E'User-agent: *\nAllow: /\nSitemap: https://relyreg.com/sitemap.xml',
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_website_settings_updated_at
before update on public.website_settings
for each row execute function public.handle_updated_at();

create table if not exists public.navigation_items (
  id uuid primary key default gen_random_uuid(),
  location text not null default 'header' check (location in ('header', 'footer')),
  label text not null,
  url text not null,
  parent_id uuid references public.navigation_items(id) on delete cascade,
  display_order int not null default 0,
  is_visible boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

-- ============================================================================
-- 4. PAGES & STRUCTURED JSONB SECTIONS
-- ============================================================================
create table if not exists public.pages (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  featured_image text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  seo_title text,
  seo_description text,
  canonical_url text,
  og_title text,
  og_description text,
  og_image text,
  meta_robots_index boolean not null default true,
  meta_robots_follow boolean not null default true,
  deleted_at timestamptz,
  created_by uuid references public.profiles(id) on delete set null,
  updated_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index idx_pages_slug on public.pages(slug);
create index idx_pages_status on public.pages(status);

create trigger trg_pages_updated_at
before update on public.pages
for each row execute function public.handle_updated_at();

create table if not exists public.page_sections (
  id uuid primary key default gen_random_uuid(),
  page_id uuid not null references public.pages(id) on delete cascade,
  section_type text not null, -- hero, text_image, rich_text, service_cards, industry_cards, regulatory_frameworks, process_timeline, cta, faq, article_listing
  title text,
  content jsonb not null default '{}'::jsonb,
  display_order int not null default 0,
  is_enabled boolean not null default true,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index idx_page_sections_page on public.page_sections(page_id, display_order);

create trigger trg_page_sections_updated_at
before update on public.page_sections
for each row execute function public.handle_updated_at();

-- ============================================================================
-- 5. SERVICES, INDUSTRIES, REGULATORY FRAMEWORKS
-- ============================================================================
create table if not exists public.service_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  display_order int not null default 0,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  tagline text,
  short_description text not null,
  full_description text,
  icon_name text default 'FileCheck2',
  featured_image text,
  category_id uuid references public.service_categories(id) on delete set null,
  highlights jsonb not null default '[]'::jsonb,
  deliverables jsonb not null default '[]'::jsonb,
  related_standards jsonb not null default '[]'::jsonb,
  related_service_slugs jsonb not null default '[]'::jsonb,
  faqs jsonb not null default '[]'::jsonb,
  seo_title text,
  seo_description text,
  canonical_url text,
  og_image text,
  meta_robots_index boolean not null default true,
  meta_robots_follow boolean not null default true,
  status text not null default 'draft' check (status in ('draft', 'published')),
  display_order int not null default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index idx_services_slug on public.services(slug);
create index idx_services_status on public.services(status, display_order);

create trigger trg_services_updated_at
before update on public.services
for each row execute function public.handle_updated_at();

create table if not exists public.industries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null,
  detailed_info text,
  image_url text,
  image_alt text,
  icon_name text default 'Activity',
  challenges jsonb not null default '[]'::jsonb,
  solutions jsonb not null default '[]'::jsonb,
  applicable_frameworks jsonb not null default '[]'::jsonb,
  related_services jsonb not null default '[]'::jsonb,
  seo_title text,
  seo_description text,
  status text not null default 'published' check (status in ('draft', 'published')),
  display_order int not null default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_industries_updated_at
before update on public.industries
for each row execute function public.handle_updated_at();

create table if not exists public.regulatory_frameworks (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  name text not null,
  region text not null,
  description text not null,
  applicable_industry text,
  focus_areas jsonb not null default '[]'::jsonb,
  related_services jsonb not null default '[]'::jsonb,
  reference_url text,
  icon_or_image text,
  seo_title text,
  seo_description text,
  status text not null default 'draft' check (status in ('draft', 'in_review', 'published')),
  display_order int not null default 0,
  deleted_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_regulatory_frameworks_updated_at
before update on public.regulatory_frameworks
for each row execute function public.handle_updated_at();

-- ============================================================================
-- 6. BLOG & KNOWLEDGE CENTRE
-- ============================================================================
create table if not exists public.article_categories (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  description text,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.article_tags (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  slug text not null unique,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text,
  content_html text,
  featured_image text,
  category_id uuid references public.article_categories(id) on delete set null,
  author_id uuid references public.profiles(id) on delete set null,
  author_name text,
  author_role text,
  reading_time text default '5 min read',
  key_takeaways jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'scheduled', 'published')),
  published_at timestamptz,
  scheduled_at timestamptz,
  seo_title text,
  seo_description text,
  canonical_url text,
  og_title text,
  og_description text,
  og_image text,
  meta_robots_index boolean not null default true,
  meta_robots_follow boolean not null default true,
  deleted_at timestamptz,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index idx_articles_slug on public.articles(slug);
create index idx_articles_status_pub on public.articles(status, published_at);

create trigger trg_articles_updated_at
before update on public.articles
for each row execute function public.handle_updated_at();

create table if not exists public.article_tag_relations (
  article_id uuid not null references public.articles(id) on delete cascade,
  tag_id uuid not null references public.article_tags(id) on delete cascade,
  primary key (article_id, tag_id)
);

-- ============================================================================
-- 7. MEDIA LIBRARY
-- ============================================================================
create table if not exists public.media_assets (
  id uuid primary key default gen_random_uuid(),
  file_name text not null,
  storage_path text not null unique,
  public_url text not null,
  folder text not null default 'website' check (folder in ('website', 'services', 'articles', 'industries', 'documents', 'branding')),
  mime_type text not null,
  size_bytes bigint not null default 0,
  alt_text text,
  caption text,
  uploaded_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create trigger trg_media_assets_updated_at
before update on public.media_assets
for each row execute function public.handle_updated_at();

-- ============================================================================
-- 8. ENQUIRY & LEAD MANAGEMENT PIPELINE
-- ============================================================================
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  reference_code text not null unique default ('ENQ-' || upper(substr(gen_random_uuid()::text, 1, 8))),
  full_name text not null,
  company_name text not null,
  business_email text not null,
  phone_number text not null,
  country text not null,
  company_type text,
  service_required text not null,
  product_type text,
  message text not null,
  source text not null default 'Consultation Form',
  status text not null default 'New' check (status in ('New', 'Under Review', 'Contacted', 'In Discussion', 'Qualified', 'Converted', 'Closed / Lost')),
  priority text not null default 'Medium' check (priority in ('Low', 'Medium', 'High', 'Urgent')),
  assigned_to uuid references public.profiles(id) on delete set null,
  follow_up_date date,
  submitted_at timestamptz not null default timezone('utc', now()),
  updated_at timestamptz not null default timezone('utc', now())
);

create index idx_enquiries_status on public.enquiries(status);
create index idx_enquiries_submitted on public.enquiries(submitted_at desc);

create trigger trg_enquiries_updated_at
before update on public.enquiries
for each row execute function public.handle_updated_at();

create table if not exists public.enquiry_notes (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries(id) on delete cascade,
  author_id uuid references public.profiles(id) on delete set null,
  note text not null,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.enquiry_activities (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries(id) on delete cascade,
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create table if not exists public.enquiry_assignments (
  id uuid primary key default gen_random_uuid(),
  enquiry_id uuid not null references public.enquiries(id) on delete cascade,
  assigned_to uuid references public.profiles(id) on delete set null,
  assigned_by uuid references public.profiles(id) on delete set null,
  assigned_at timestamptz not null default timezone('utc', now())
);

-- ============================================================================
-- 9. SYSTEM ACTIVITY LOGS
-- ============================================================================
create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  actor_email text,
  action text not null,
  entity_type text not null,
  entity_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default timezone('utc', now())
);

create index idx_activity_logs_created on public.activity_logs(created_at desc);

-- ============================================================================
-- 10. ROW LEVEL SECURITY (RLS)
-- ============================================================================
alter table public.roles enable row level security;
alter table public.permissions enable row level security;
alter table public.role_permissions enable row level security;
alter table public.profiles enable row level security;
alter table public.website_settings enable row level security;
alter table public.navigation_items enable row level security;
alter table public.pages enable row level security;
alter table public.page_sections enable row level security;
alter table public.service_categories enable row level security;
alter table public.services enable row level security;
alter table public.industries enable row level security;
alter table public.regulatory_frameworks enable row level security;
alter table public.article_categories enable row level security;
alter table public.article_tags enable row level security;
alter table public.articles enable row level security;
alter table public.article_tag_relations enable row level security;
alter table public.media_assets enable row level security;
alter table public.enquiries enable row level security;
alter table public.enquiry_notes enable row level security;
alter table public.enquiry_activities enable row level security;
alter table public.enquiry_assignments enable row level security;
alter table public.activity_logs enable row level security;

-- PUBLIC READ POLICIES (Published content only)
create policy "Public read website settings" on public.website_settings for select using (true);
create policy "Public read visible navigation" on public.navigation_items for select using (is_visible = true or public.is_admin_user());
create policy "Public read published pages" on public.pages for select using ((status = 'published' and deleted_at is null) or public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Public read published page sections" on public.page_sections for select using (
  exists (select 1 from public.pages p where p.id = page_id and ((p.status = 'published' and p.deleted_at is null and is_enabled = true) or public.current_user_role() in ('super_admin', 'content_manager', 'editor')))
);
create policy "Public read service categories" on public.service_categories for select using (true);
create policy "Public read published services" on public.services for select using ((status = 'published' and deleted_at is null) or public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Public read published industries" on public.industries for select using ((status = 'published' and deleted_at is null) or public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Public read published frameworks" on public.regulatory_frameworks for select using ((status = 'published' and deleted_at is null) or public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Public read article categories" on public.article_categories for select using (true);
create policy "Public read article tags" on public.article_tags for select using (true);
create policy "Public read published articles" on public.articles for select using (
  (status = 'published' and deleted_at is null and (published_at is null or published_at <= timezone('utc', now())))
  or public.current_user_role() in ('super_admin', 'content_manager', 'editor')
);
create policy "Public read article tag relations" on public.article_tag_relations for select using (true);
create policy "Public read media assets" on public.media_assets for select using (true);

-- ADMIN CONTENT WRITE POLICIES (Super Admin, Content Manager, Editor)
create policy "Content write pages" on public.pages for all using (public.current_user_role() in ('super_admin', 'content_manager', 'editor')) with check (public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Content write page sections" on public.page_sections for all using (public.current_user_role() in ('super_admin', 'content_manager', 'editor')) with check (public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Content write service categories" on public.service_categories for all using (public.current_user_role() in ('super_admin', 'content_manager')) with check (public.current_user_role() in ('super_admin', 'content_manager'));
create policy "Content write services" on public.services for all using (public.current_user_role() in ('super_admin', 'content_manager', 'editor')) with check (public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Content write industries" on public.industries for all using (public.current_user_role() in ('super_admin', 'content_manager', 'editor')) with check (public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Content write frameworks" on public.regulatory_frameworks for all using (public.current_user_role() in ('super_admin', 'content_manager', 'editor')) with check (public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Content write article categories" on public.article_categories for all using (public.current_user_role() in ('super_admin', 'content_manager', 'editor')) with check (public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Content write article tags" on public.article_tags for all using (public.current_user_role() in ('super_admin', 'content_manager', 'editor')) with check (public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Content write articles" on public.articles for all using (public.current_user_role() in ('super_admin', 'content_manager', 'editor')) with check (public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Content write article tag rels" on public.article_tag_relations for all using (public.current_user_role() in ('super_admin', 'content_manager', 'editor')) with check (public.current_user_role() in ('super_admin', 'content_manager', 'editor'));
create policy "Content write media assets" on public.media_assets for all using (public.current_user_role() in ('super_admin', 'content_manager', 'editor')) with check (public.current_user_role() in ('super_admin', 'content_manager', 'editor'));

-- SETTINGS & NAVIGATION (Super Admin & Content Manager)
create policy "Manage website settings" on public.website_settings for all using (public.current_user_role() in ('super_admin', 'content_manager')) with check (public.current_user_role() in ('super_admin', 'content_manager'));
create policy "Manage navigation" on public.navigation_items for all using (public.current_user_role() in ('super_admin', 'content_manager')) with check (public.current_user_role() in ('super_admin', 'content_manager'));

-- ENQUIRY & LEAD MANAGEMENT (Strictly Admin/Enquiry Manager; NO anonymous read or direct insert)
create policy "Manage enquiries" on public.enquiries for all using (public.current_user_role() in ('super_admin', 'enquiry_manager', 'content_manager')) with check (public.current_user_role() in ('super_admin', 'enquiry_manager'));
create policy "Manage enquiry notes" on public.enquiry_notes for all using (public.current_user_role() in ('super_admin', 'enquiry_manager')) with check (public.current_user_role() in ('super_admin', 'enquiry_manager'));
create policy "Manage enquiry activities" on public.enquiry_activities for all using (public.current_user_role() in ('super_admin', 'enquiry_manager')) with check (public.current_user_role() in ('super_admin', 'enquiry_manager'));
create policy "Manage enquiry assignments" on public.enquiry_assignments for all using (public.current_user_role() in ('super_admin', 'enquiry_manager')) with check (public.current_user_role() in ('super_admin', 'enquiry_manager'));

-- PROFILES, ROLES, ACTIVITY LOGS
create policy "Admin read roles" on public.roles for select using (public.is_admin_user());
create policy "Super admin manage roles" on public.roles for all using (public.current_user_role() = 'super_admin') with check (public.current_user_role() = 'super_admin');
create policy "Admin read permissions" on public.permissions for select using (public.is_admin_user());
create policy "Admin read role permissions" on public.role_permissions for select using (public.is_admin_user());
create policy "Super admin manage role permissions" on public.role_permissions for all using (public.current_user_role() = 'super_admin') with check (public.current_user_role() = 'super_admin');

create policy "Users read active profiles" on public.profiles for select using (public.is_admin_user());
create policy "Users update own profile" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy "Super admin manage profiles" on public.profiles for all using (public.current_user_role() = 'super_admin') with check (public.current_user_role() = 'super_admin');

create policy "Admin read activity logs" on public.activity_logs for select using (public.current_user_role() = 'super_admin');
create policy "Admin insert activity logs" on public.activity_logs for insert with check (public.is_admin_user());

-- ============================================================================
-- 11. SUPABASE STORAGE BUCKET
-- ============================================================================
insert into storage.buckets (id, name, public)
values ('relyreg-media', 'relyreg-media', true)
on conflict (id) do nothing;

create policy "Public read relyreg-media"
on storage.objects for select
using (bucket_id = 'relyreg-media');

create policy "Admin upload relyreg-media"
on storage.objects for insert
with check (
  bucket_id = 'relyreg-media'
  and public.current_user_role() in ('super_admin', 'content_manager', 'editor')
);

create policy "Admin delete relyreg-media"
on storage.objects for delete
using (
  bucket_id = 'relyreg-media'
  and public.current_user_role() in ('super_admin', 'content_manager')
);
