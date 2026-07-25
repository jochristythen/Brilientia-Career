-- ============================================================================
-- Brilientia Career — Schema (Master Prompt §10)
-- Run this first in the Supabase SQL Editor (or via `supabase db push`).
-- ============================================================================

create extension if not exists "pgcrypto";  -- for gen_random_uuid()

-- ----------------------------------------------------------------------------
-- Enums
-- ----------------------------------------------------------------------------
create type user_role       as enum ('mentee', 'mentor', 'admin');
create type auth_provider    as enum ('credentials', 'google');
create type order_status     as enum ('PENDING', 'APPROVED', 'REJECTED');
create type program_status   as enum ('AWAITING', 'ACCEPTED', 'ONGOING', 'COMPLETED');
create type mentee_status    as enum ('ONGOING', 'FINISHED');
create type session_status   as enum ('PENDING', 'SCHEDULED', 'DONE');

-- ----------------------------------------------------------------------------
-- Users  (maps both auth methods to one record, linked by auth.users.id)
-- ----------------------------------------------------------------------------
create table public.users (
  id            uuid primary key references auth.users (id) on delete cascade,
  role          user_role     not null default 'mentee',
  username      text unique,                       -- e.g. BCTEAM004
  email         text unique,
  name          text,
  auth_provider auth_provider  not null default 'credentials',
  avatar_url    text,
  created_at    timestamptz    not null default now()
);

-- ----------------------------------------------------------------------------
-- Mentors  (People page; user_id nullable so a profile can exist before login)
-- ----------------------------------------------------------------------------
create table public.mentors (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid references public.users (id) on delete set null,
  name         text not null,
  role         text,                                -- e.g. CEO, CMO
  expertise    text[]  not null default '{}',
  achievements text[]  not null default '{}',
  university   text,
  description  jsonb,                               -- { "id": "...", "en": "..." }
  photo_url    text,
  sort_order   int not null default 0,
  created_at   timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Products  (§3 — single source of truth; admin-editable, discountable)
-- ----------------------------------------------------------------------------
create table public.products (
  id                   text primary key,           -- P1, P2, ...
  name                 text not null,
  description          jsonb,                       -- { id, en }
  "group"              text,                        -- competition | review | template
  category             text,                        -- fixed order category (nullable)
  price_label          jsonb,                       -- { id, en } display string
  price_value          int,                         -- IDR; null = TBA / dynamic
  original_price_value int,                         -- struck-through price when discounted
  is_discounted        boolean not null default false,
  icon                 text,
  image_url            text,
  digital              boolean not null default false,
  supports_team        boolean not null default false,
  competition_select   boolean not null default false,
  ask_purpose          boolean not null default false,
  default_mode         text,                        -- 'team' | 'individu'
  sort_order           int not null default 0,
  active               boolean not null default true,
  created_at           timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Testimonials
-- ----------------------------------------------------------------------------
create table public.testimonials (
  id         uuid primary key default gen_random_uuid(),
  name       text not null,
  program    text,
  quote      text not null,
  rating     int  not null check (rating between 1 and 5),
  photo_url  text,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- About Us — gallery + timeline
-- ----------------------------------------------------------------------------
create table public.about_gallery (
  id         uuid primary key default gen_random_uuid(),
  image_url  text,
  caption    jsonb,                                 -- { id, en }
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table public.about_timeline (
  id            uuid primary key default gen_random_uuid(),
  period        text,
  title         jsonb,                              -- { id, en }
  body          jsonb,                              -- { id, en }
  image_caption jsonb,                              -- { id, en } nullable
  image_url     text,
  sort_order    int not null default 0,
  created_at    timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Teams  (also feeds the public List Mentee transparency page)
-- ----------------------------------------------------------------------------
create table public.teams (
  id             uuid primary key default gen_random_uuid(),
  name           text not null,
  members        jsonb,                             -- [{ nama, email, telp, birthDate, school }]
  school         text,
  photo_url      text,                              -- List Mentee avatar
  category       text,                              -- BPC [Team], BCC [Individu], ...
  status         mentee_status not null default 'ONGOING',
  sessions_done  int not null default 0,
  sessions_total int not null default 4,
  created_at     timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Orders → Programs → Sessions
-- ----------------------------------------------------------------------------
create table public.orders (
  id                 uuid primary key default gen_random_uuid(),
  user_id            uuid references public.users (id) on delete set null,
  team_id            uuid references public.teams (id) on delete set null,
  product_id         text references public.products (id),
  category           text,
  status             order_status not null default 'PENDING',
  amount             int,
  payment_proof_url  text,
  referral_code_used text,
  discount           int not null default 0,
  rejection_reason   text,
  registration       jsonb,                          -- full §6 form snapshot
  created_at         timestamptz not null default now()
);

create table public.programs (
  id                    uuid primary key default gen_random_uuid(),
  order_id              uuid references public.orders (id) on delete cascade,
  team_id               uuid references public.teams (id) on delete set null,
  category              text,
  status                program_status not null default 'AWAITING',
  mentor_slots_needed   int not null default 3,      -- BPC=3, BCC=2
  competition_name      text,
  competition_organizer text,
  competition_start     date,
  competition_end       date,
  guidebook_url         text,
  idea                  text,
  purpose               text,
  created_at            timestamptz not null default now()
);

create table public.program_mentors (
  program_id uuid references public.programs (id) on delete cascade,
  mentor_id  uuid references public.mentors (id)  on delete cascade,
  created_at timestamptz not null default now(),
  primary key (program_id, mentor_id)
);

create table public.availability_slots (
  id           uuid primary key default gen_random_uuid(),
  mentor_id    uuid references public.mentors (id) on delete cascade,
  slot_date    date,
  start_time   time,
  end_time     time,
  label        text,
  is_available boolean not null default true,
  created_at   timestamptz not null default now()
);

create table public.sessions (
  id                 uuid primary key default gen_random_uuid(),
  program_id         uuid references public.programs (id) on delete cascade,
  number             int not null check (number between 1 and 4),
  status             session_status not null default 'PENDING',
  documentation_url  text,
  output_url         text,
  output_text        text,
  feedback_mentee    text,                            -- mentee -> mentor
  feedback_mentor    text,                            -- mentor -> mentee
  extra_time_minutes int not null default 0,
  created_at         timestamptz not null default now(),
  unique (program_id, number)
);

create table public.bookings (
  id         uuid primary key default gen_random_uuid(),
  slot_id    uuid not null references public.availability_slots (id) on delete cascade,
  program_id uuid references public.programs (id) on delete set null,
  session_id uuid references public.sessions (id)  on delete set null,
  team_name  text,
  category   text,
  note       text,                                    -- "Mentoring Session 2 of 3"
  created_at timestamptz not null default now(),
  unique (slot_id)                                     -- a booked slot locks (no double-booking)
);

-- ----------------------------------------------------------------------------
-- Referrals
-- ----------------------------------------------------------------------------
create table public.referral_codes (
  id            uuid primary key default gen_random_uuid(),
  code          text unique not null,
  owner_user_id uuid references public.users (id) on delete cascade,
  created_at    timestamptz not null default now()
);

create table public.referral_rewards (
  id                uuid primary key default gen_random_uuid(),
  code              text,
  referrer_user_id  uuid references public.users (id) on delete set null,
  order_id          uuid references public.orders (id) on delete set null,
  reward_amount     int not null default 0,           -- 5% of order
  paid              boolean not null default false,
  created_at        timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Media & certificates
-- ----------------------------------------------------------------------------
create table public.deck_previews (
  id          uuid primary key default gen_random_uuid(),
  team_name   text,
  competition text,
  image_url   text,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

create table public.wall_of_appreciation (
  id          uuid primary key default gen_random_uuid(),
  team_name   text not null,
  achievement text not null,                          -- Winner | Finalist | Semifinalist | Top 10 | custom
  competition text,
  photo_url   text,
  sort_order  int not null default 0,
  created_at  timestamptz not null default now()
);

create table public.certificates (
  id           uuid primary key default gen_random_uuid(),
  program_id   uuid references public.programs (id) on delete set null,
  user_id      uuid references public.users (id) on delete cascade,
  image_url    text,
  program_name text,
  date_range   text,
  created_at   timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Site settings  (BCA number, feedback-form URL, hero background, about stats)
-- ----------------------------------------------------------------------------
create table public.site_settings (
  key        text primary key,
  value      jsonb,
  updated_at timestamptz not null default now()
);

-- ----------------------------------------------------------------------------
-- Helpful indexes
-- ----------------------------------------------------------------------------
create index on public.orders (user_id);
create index on public.orders (status);
create index on public.programs (order_id);
create index on public.programs (status);
create index on public.sessions (program_id);
create index on public.bookings (program_id);
create index on public.availability_slots (mentor_id);
create index on public.program_mentors (mentor_id);
