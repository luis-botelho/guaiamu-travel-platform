-- =====================================================================
-- GUAIAMU — Schema Supabase (PostgreSQL + PostGIS)
-- MVP: Angra dos Reis & Ilha Grande
--
-- Execute este arquivo no SQL Editor do Supabase (ou via supabase db push).
-- Requer: extensões postgis + pgcrypto (disponíveis no Supabase).
-- As tabelas abaixo atendem ao contrato de dados do app mobile Next.js.
-- =====================================================================

create extension if not exists postgis;
create extension if not exists pgcrypto;

-- ---------- ENUMS ----------
do $$ begin
  create type user_role as enum ('tourist', 'guide', 'operator');
exception when duplicate_object then null; end $$;

do $$ begin
  create type place_category as enum ('lanchas', 'praias', 'gastronomia', 'pousadas', 'trilhas', 'mergulho');
exception when duplicate_object then null; end $$;

do $$ begin
  create type verification_status as enum ('pending', 'verified', 'rejected', 'expired');
exception when duplicate_object then null; end $$;

-- ---------- UTIL ----------
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end $$;

-- ---------- PROFILES ----------
create table if not exists profiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  full_name   text not null,
  avatar_url  text,
  role        user_role not null default 'tourist',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

drop trigger if exists trg_profiles_updated on profiles;
create trigger trg_profiles_updated
  before update on profiles for each row execute function set_updated_at();

-- ---------- GUIDES ----------
create table if not exists guides (
  id               uuid primary key default gen_random_uuid(),
  user_id          uuid not null unique references profiles(id) on delete cascade,
  cadastur_number  text,
  marinha_tie      text,
  bio              text,
  rating           numeric(3,2) not null default 0 check (rating >= 0 and rating <= 5),
  verification     verification_status not null default 'pending',
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);

drop trigger if exists trg_guides_updated on guides;
create trigger trg_guides_updated
  before update on guides for each row execute function set_updated_at();

-- ---------- VESSELS ----------
create table if not exists vessels (
  id                uuid primary key default gen_random_uuid(),
  operator_id       uuid not null references profiles(id) on delete cascade,
  name              text not null,
  feet_size         int not null check (feet_size between 15 and 60),
  engine_type       text not null,
  capacity          int not null check (capacity > 0),
  safety_equipment  jsonb not null default '[]'::jsonb,
  active            boolean not null default true,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

drop trigger if exists trg_vessels_updated on vessels;
create trigger trg_vessels_updated
  before update on vessels for each row execute function set_updated_at();

-- ---------- PLACES (PostGIS) ----------
create table if not exists places (
  id           uuid primary key default gen_random_uuid(),
  name         text not null,
  category     place_category not null default 'praias',
  is_claimed   boolean not null default false,
  owner_id     uuid references profiles(id),
  -- geometry ST_Point em WGS84 (longitude, latitude)
  geom         geometry(Point, 4326) not null,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

create index if not exists places_geom_gix on places using gist (geom);
create index if not exists places_category_idx on places (category);

drop trigger if exists trg_places_updated on places;
create trigger trg_places_updated
  before update on places for each row execute function set_updated_at();

-- ---------- EXPERIENCES (PostGIS) ----------
create table if not exists experiences (
  id                 uuid primary key default gen_random_uuid(),
  guide_id           uuid references guides(id) on delete set null,
  vessel_id          uuid references vessels(id) on delete set null,
  title              text not null,
  description        text,
  price_brl          numeric(10,2) not null check (price_brl >= 0),
  duration_hours     numeric(4,2) not null check (duration_hours > 0),
  departure_location text,
  -- geometry ST_Point em WGS84 (longitude, latitude)
  geom               geometry(Point, 4326),
  is_active          boolean not null default true,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

create index if not exists experiences_geom_gix on experiences using gist (geom);
create index if not exists experiences_active_idx on experiences (is_active, price_brl);

drop trigger if exists trg_experiences_updated on experiences;
create trigger trg_experiences_updated
  before update on experiences for each row execute function set_updated_at();

-- ---------- ITINERARIES ----------
create table if not exists itineraries (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references profiles(id) on delete cascade,
  trip_date     date not null default current_date,
  timeline_json jsonb not null default '[]'::jsonb,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists itineraries_user_date_idx on itineraries (user_id, trip_date);

drop trigger if exists trg_itineraries_updated on itineraries;
create trigger trg_itineraries_updated
  before update on itineraries for each row execute function set_updated_at();

-- ---------- HELPER (evita recursão de RLS) ----------
create or replace function owns_guide(p_guide_id uuid)
returns boolean language sql security definer stable set search_path = public as $$
  select exists (
    select 1 from guides g
    where g.id = p_guide_id and g.user_id = auth.uid()
  );
$$;

create or replace function owns_vessel(p_vessel_id uuid)
returns boolean language sql security definer stable set search_path = public as $$
  select exists (
    select 1 from vessels v
    where v.id = p_vessel_id and v.operator_id = auth.uid()
  );
$$;

-- ---------- ROW LEVEL SECURITY ----------
alter table profiles     enable row level security;
alter table guides       enable row level security;
alter table vessels      enable row level security;
alter table places       enable row level security;
alter table experiences  enable row level security;
alter table itineraries  enable row level security;

-- profiles
drop policy if exists profiles_read on profiles;
create policy profiles_read on profiles for select using (true);

drop policy if exists profiles_insert_own on profiles;
create policy profiles_insert_own on profiles for insert with check (auth.uid() = id);

drop policy if exists profiles_update_own on profiles;
create policy profiles_update_own on profiles for update
  using (auth.uid() = id) with check (auth.uid() = id);

-- guides
drop policy if exists guides_read on guides;
create policy guides_read on guides for select
  using (verification = 'verified' or user_id = auth.uid());

drop policy if exists guides_insert_own on guides;
create policy guides_insert_own on guides for insert with check (user_id = auth.uid());

drop policy if exists guides_update_own on guides;
create policy guides_update_own on guides for update
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- vessels
drop policy if exists vessels_read on vessels;
create policy vessels_read on vessels for select using (active or operator_id = auth.uid());

drop policy if exists vessels_manage_own on vessels;
create policy vessels_manage_own on vessels for all
  using (operator_id = auth.uid()) with check (operator_id = auth.uid());

-- places
drop policy if exists places_read on places;
create policy places_read on places for select using (true);

drop policy if exists places_insert_any on places;
create policy places_insert_any on places for insert with check (true);

drop policy if exists places_update_owner on places;
create policy places_update_owner on places for update
  using (owner_id = auth.uid()) with check (owner_id = auth.uid());

-- experiences
drop policy if exists experiences_read on experiences;
create policy experiences_read on experiences for select
  using (is_active or owns_guide(guide_id) or owns_vessel(vessel_id));

drop policy if exists experiences_manage_guide on experiences;
create policy experiences_manage_guide on experiences for all
  using (owns_guide(guide_id)) with check (owns_guide(guide_id));

-- itineraries
drop policy if exists itineraries_own on itineraries;
create policy itineraries_own on itineraries for all
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- ---------- CONSULTAS ÚTEIS ----------
-- Experiências próximas (raio de 20 km) usando PostGIS:
-- select id, title,
--        st_y(geom::geometry) as lat,
--        st_x(geom::geometry) as lng
-- from experiences
-- where st_dwithin(
--   geom,
--   st_setsrid(st_makepoint(-44.716, -22.995), 4326)::geography,
--   20000
-- );
