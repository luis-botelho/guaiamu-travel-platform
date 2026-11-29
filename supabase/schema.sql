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

-- =====================================================================
-- COMUNIDADE, PORTFÓLIO, AVALIAÇÕES E MAPA DE FIGURINHAS
-- =====================================================================

create table if not exists creators (
  id           text primary key,
  -- 'operador' também existe em CreatorKind (lib/types.ts); constraint nomeada abaixo.
  kind         text not null,
  name         text not null,
  handle       text,
  tagline      text,
  bio          text,
  avatar_url   text,
  cover_url    text,
  location     text,
  lat          double precision,
  lng          double precision,
  rating       numeric(3,2) not null default 0,
  reviews_count int not null default 0,
  verified     boolean not null default false,
  badges       text[] not null default '{}',
  guide_id     text,
  place_id     text,
  category     text,
  whatsapp     text,
  owner_id     text,
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);

drop trigger if exists trg_creators_updated on creators;
create trigger trg_creators_updated
  before update on creators for each row execute function set_updated_at();

create table if not exists community_posts (
  id                 text primary key,
  title              text not null,
  subtitle           text,
  excerpt            text,
  body               text[] not null default '{}',
  category           text not null default 'dica',
  author_id          text not null,
  author_name        text,
  author_avatar      text,
  author_kind        text,
  published_at       date not null default current_date,
  read_minutes       int not null default 2,
  cover              text,
  lat                double precision,
  lng                double precision,
  sticker            text,
  place_name         text,
  tags               text[] not null default '{}',
  likes              int not null default 0,
  comments           int not null default 0,
  linked_guide_id    text,
  linked_experience_id text,
  linked_creator_id  text,
  linked_package_id  text,
  place_id           text,
  created_at         timestamptz not null default now(),
  updated_at         timestamptz not null default now()
);

drop trigger if exists trg_community_posts_updated on community_posts;
create trigger trg_community_posts_updated
  before update on community_posts for each row execute function set_updated_at();

create table if not exists service_packages (
  id          text primary key,
  creator_id  text not null references creators(id) on delete cascade,
  title       text not null,
  summary     text,
  price       numeric(10,2) not null check (price >= 0),
  duration    text,
  group_size  text,
  includes    text[] not null default '{}',
  highlights  text[] not null default '{}',
  image       text,
  lat         double precision,
  lng         double precision,
  rating      numeric(3,2) not null default 0,
  reviews     int not null default 0,
  badge       text,
  active      boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

drop trigger if exists trg_service_packages_updated on service_packages;
create trigger trg_service_packages_updated
  before update on service_packages for each row execute function set_updated_at();

create table if not exists reviews (
  id                 text primary key,
  target_id          text not null,
  target_type        text not null check (target_type in ('guia', 'estabelecimento', 'pacote', 'experiencia')),
  author_id          text,
  author             text not null,
  avatar             text,
  rating             int not null check (rating between 1 and 5),
  criteria           jsonb not null default '{}'::jsonb,
  text               text not null,
  date               date not null default current_date,
  helpful            int not null default 0,
  verified_purchase  boolean not null default false,
  response           jsonb,
  created_at         timestamptz not null default now()
);

create table if not exists map_stickers (
  id          text primary key,
  sticker     text not null,
  label       text not null,
  description text,
  lat         double precision not null,
  lng         double precision not null,
  target_id   text,
  target_type text,
  place_id    text,
  active      boolean not null default true
);

create table if not exists achievements (
  id          text primary key,
  title       text not null,
  description text,
  icon        text,
  earned_by   text[] not null default '{}'
);

create table if not exists post_likes (
  post_id  text not null references community_posts(id) on delete cascade,
  user_id  text not null,
  created_at timestamptz not null default now(),
  primary key (post_id, user_id)
);

-- ---------- ADAPTAÇÃO IDEMPOTENTE DE INSTALAÇÕES JÁ EXISTENTES ----------
-- As definições acima valem para bancos novos; os comandos abaixo cobrem quem
-- já executou uma versão anterior deste arquivo (expand-and-contract sem delete).
alter table community_posts add column if not exists place_id text;
alter table map_stickers    add column if not exists place_id text;
alter table reviews         alter column author_id set default auth.uid()::text;

-- Unions de lib/types.ts espelhadas como checks nomeados (troca segura em reexecução).
alter table creators drop constraint if exists creators_kind_check;
alter table creators add constraint creators_kind_check
  check (kind in ('guia', 'restaurante', 'pousada', 'comercio', 'operador'));

alter table creators drop constraint if exists creators_category_check;
alter table creators add constraint creators_category_check
  check (category is null or category in ('lanchas', 'praias', 'gastronomia', 'pousadas', 'trilhas', 'mergulho'));

alter table community_posts drop constraint if exists community_posts_category_check;
alter table community_posts add constraint community_posts_category_check
  check (category in ('roteiro', 'dica', 'historia', 'gastronomia', 'nautica', 'curiosidade'));

alter table community_posts drop constraint if exists community_posts_sticker_check;
alter table community_posts add constraint community_posts_sticker_check
  check (sticker is null or sticker in ('guaiamu', 'gaivota', 'tartaruga', 'barco', 'restaurante', 'guia', 'tesouro', 'recife', 'lua'));

alter table map_stickers drop constraint if exists map_stickers_sticker_check;
alter table map_stickers add constraint map_stickers_sticker_check
  check (sticker in ('guaiamu', 'gaivota', 'tartaruga', 'barco', 'restaurante', 'guia', 'tesouro', 'recife', 'lua'));

alter table map_stickers drop constraint if exists map_stickers_target_type_check;
alter table map_stickers add constraint map_stickers_target_type_check
  check (target_type is null or target_type in ('guia', 'estabelecimento', 'experiencia', 'post'));

-- ---------- ÍNDICES: creator_id / target_id / created_at ----------
-- community_posts.author_id é o "creator_id" das histórias.
create index if not exists creators_created_at_idx on creators (created_at desc);
create index if not exists community_posts_author_created_idx on community_posts (author_id, created_at desc);
create index if not exists community_posts_linked_creator_idx on community_posts (linked_creator_id) where linked_creator_id is not null;
create index if not exists community_posts_created_at_idx on community_posts (created_at desc);
create index if not exists service_packages_creator_created_idx on service_packages (creator_id, created_at desc);
create index if not exists service_packages_created_at_idx on service_packages (created_at desc);
create index if not exists reviews_target_created_idx on reviews (target_id, target_type, created_at desc);
create index if not exists reviews_author_created_idx on reviews (author_id, created_at desc);
create index if not exists reviews_created_at_idx on reviews (created_at desc);
create index if not exists map_stickers_target_idx on map_stickers (target_id) where target_id is not null;
create index if not exists achievements_earned_by_gin on achievements using gin (earned_by);
create index if not exists post_likes_created_at_idx on post_likes (created_at desc);

-- Habilita RLS nas novas tabelas
alter table creators         enable row level security;
alter table community_posts  enable row level security;
alter table service_packages enable row level security;
alter table reviews          enable row level security;
alter table map_stickers     enable row level security;
alter table achievements     enable row level security;
alter table post_likes       enable row level security;

-- Leitura pública (o conteúdo é o que gera confiança)
drop policy if exists creators_read on creators;
create policy creators_read on creators for select using (true);
drop policy if exists community_posts_read on community_posts;
create policy community_posts_read on community_posts for select using (true);
drop policy if exists service_packages_read on service_packages;
create policy service_packages_read on service_packages for select using (active);
drop policy if exists reviews_read on reviews;
create policy reviews_read on reviews for select using (true);
drop policy if exists map_stickers_read on map_stickers;
create policy map_stickers_read on map_stickers for select using (active);
drop policy if exists achievements_read on achievements;
create policy achievements_read on achievements for select using (true);

-- Escrita apenas pelo próprio autor (demo usa texto do perfil local)
drop policy if exists creators_manage_own on creators;
create policy creators_manage_own on creators for all
  using (owner_id = auth.uid()::text) with check (owner_id = auth.uid()::text);

drop policy if exists community_posts_manage_own on community_posts;
create policy community_posts_manage_own on community_posts for all
  using (author_id = auth.uid()::text) with check (author_id = auth.uid()::text);

drop policy if exists service_packages_manage_own on service_packages;
create policy service_packages_manage_own on service_packages for all
  using (exists (select 1 from creators c where c.id = creator_id and c.owner_id = auth.uid()::text))
  with check (exists (select 1 from creators c where c.id = creator_id and c.owner_id = auth.uid()::text));

-- author_id tem default auth.uid()::text; exigi-lo aqui fecha o insert anônimo
-- que a regra anterior permitia (author_id is null).
drop policy if exists reviews_insert_own on reviews;
create policy reviews_insert_own on reviews for insert
  with check (auth.role() = 'authenticated' and author_id = auth.uid()::text);
drop policy if exists reviews_update_own on reviews;
create policy reviews_update_own on reviews for update
  using (auth.role() = 'authenticated' and author_id = auth.uid()::text)
  with check (auth.role() = 'authenticated' and author_id = auth.uid()::text);

-- Figurinhas e conquistas são curadoria: sem política de escrita para
-- anon/authenticated. Service role (server-side) e SQL editor continuam podendo
-- gravar; nenhum fluxo de login é criado por aqui.
drop policy if exists map_stickers_manage_authenticated on map_stickers;
drop policy if exists achievements_manage_authenticated on achievements;

drop policy if exists post_likes_own on post_likes;
create policy post_likes_own on post_likes for all
  using (user_id = auth.uid()::text) with check (user_id = auth.uid()::text);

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
