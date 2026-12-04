-- =========================================================
-- PRIMAVERA | SUPABASE / POSTGRESQL
-- Ejecutar completo en Supabase > SQL Editor > New query.
-- =========================================================

create extension if not exists pgcrypto;

-- 1. Catálogo público. La administración del catálogo se realiza
-- desde Supabase SQL Editor; no se expone escritura a visitantes.
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name varchar(140) not null,
  description text,
  category varchar(80) not null default 'Colección',
  color varchar(80),
  price numeric(10,2) not null check (price >= 0),
  image_url text not null,
  badge varchar(40),
  active boolean not null default true,
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Suscripciones al boletín.
create table if not exists public.newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email varchar(254) not null unique,
  created_at timestamptz not null default now(),
  constraint newsletter_email_format check (email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$')
);

-- 3. Mensajes de contacto (tabla preparada para una ampliación posterior).
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name varchar(120) not null,
  email varchar(254) not null,
  subject varchar(160),
  message text not null check (char_length(message) between 5 and 5000),
  created_at timestamptz not null default now()
);

create index if not exists products_active_order_idx
  on public.products (active, display_order);
create index if not exists newsletter_created_at_idx
  on public.newsletter_subscribers (created_at desc);

-- RLS obligatorio.
alter table public.products enable row level security;
alter table public.newsletter_subscribers enable row level security;
alter table public.contact_messages enable row level security;

-- Limpieza de políticas previas con los mismos nombres.
drop policy if exists "Public can read active products" on public.products;
drop policy if exists "Visitors can subscribe to newsletter" on public.newsletter_subscribers;
drop policy if exists "Visitors can send contact messages" on public.contact_messages;

create policy "Public can read active products"
on public.products for select
to anon, authenticated
using (active = true);

create policy "Visitors can subscribe to newsletter"
on public.newsletter_subscribers for insert
to anon, authenticated
with check (
  char_length(email) <= 254
  and email ~* '^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$'
);

create policy "Visitors can send contact messages"
on public.contact_messages for insert
to anon, authenticated
with check (
  char_length(name) between 1 and 120
  and char_length(email) between 5 and 254
  and char_length(message) between 5 and 5000
);

grant select on public.products to anon, authenticated;
grant insert on public.newsletter_subscribers to anon, authenticated;
grant insert on public.contact_messages to anon, authenticated;

-- Catálogo inicial. Las imágenes se sirven desde la carpeta assets del sitio.
insert into public.products
  (slug, name, description, category, color, price, image_url, badge, display_order, active)
values
  ('camisa-lino-niebla', 'Camisa Lino Niebla',
   'Camisa de silueta relajada en tono natural, pensada para acompañarte temporada tras temporada.',
   'Camisas', 'Natural', 189.00,
   'assets/images/Image (Camisa Lino Niebla).webp', 'NUEVO', 1, true),
  ('pantalon-aura', 'Pantalón Aura',
   'Pantalón cómodo de líneas limpias y tono piedra.',
   'Pantalones', 'Piedra', 229.00,
   'assets/images/Button - Ver Pantalón Aura.webp', null, 2, true),
  ('polo-esencial', 'Polo Esencial',
   'Una pieza versátil de inspiración minimalista en tono hueso.',
   'Polos', 'Hueso', 119.00,
   'assets/images/Image (Polo Esencial).webp', 'ORGÁNICO', 3, true),
  ('chaqueta-calma', 'Chaqueta Calma',
   'Chaqueta de tono oliva y diseño atemporal.',
   'Chaquetas', 'Oliva', 329.00,
   'assets/images/Image (Chaqueta Calma).webp', null, 4, true)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  category = excluded.category,
  color = excluded.color,
  price = excluded.price,
  image_url = excluded.image_url,
  badge = excluded.badge,
  display_order = excluded.display_order,
  active = excluded.active,
  updated_at = now();

-- Verificación rápida:
select slug, name, price, active from public.products order by display_order;
