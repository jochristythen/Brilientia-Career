-- ============================================================================
-- Brilientia Career — Row Level Security (Master Prompt §10)
--   * mentees see only their own data
--   * mentors + admins are staff and see everything (all mentors are admins, §2)
--   * public pages read via anon-safe views (owner-privileged) or public tables
-- Run this AFTER 0001_schema.sql.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Role helpers (SECURITY DEFINER so they can read public.users under RLS)
-- ----------------------------------------------------------------------------
create or replace function public.is_staff() returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.users
    where id = auth.uid() and role in ('mentor', 'admin')
  );
$$;

create or replace function public.is_admin() returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.users where id = auth.uid() and role = 'admin'
  );
$$;

-- Does auth.uid() own the order behind this program?
create or replace function public.owns_program(p_program_id uuid) returns boolean
  language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from public.programs pr
    join public.orders o on o.id = pr.order_id
    where pr.id = p_program_id and o.user_id = auth.uid()
  );
$$;

-- ----------------------------------------------------------------------------
-- Enable RLS on every table
-- ----------------------------------------------------------------------------
alter table public.users               enable row level security;
alter table public.mentors             enable row level security;
alter table public.products            enable row level security;
alter table public.testimonials        enable row level security;
alter table public.about_gallery       enable row level security;
alter table public.about_timeline      enable row level security;
alter table public.teams               enable row level security;
alter table public.orders              enable row level security;
alter table public.programs            enable row level security;
alter table public.program_mentors     enable row level security;
alter table public.availability_slots  enable row level security;
alter table public.sessions            enable row level security;
alter table public.bookings            enable row level security;
alter table public.referral_codes      enable row level security;
alter table public.referral_rewards    enable row level security;
alter table public.deck_previews       enable row level security;
alter table public.wall_of_appreciation enable row level security;
alter table public.certificates        enable row level security;
alter table public.site_settings       enable row level security;

-- ----------------------------------------------------------------------------
-- Public content — readable by everyone (anon), writable by staff only.
-- People / About / Wall / Decks / Testimonials / Products / Schedule / Settings.
-- ----------------------------------------------------------------------------
do $$
declare t text;
begin
  foreach t in array array[
    'mentors','testimonials','about_gallery','about_timeline',
    'deck_previews','wall_of_appreciation','availability_slots',
    'bookings','site_settings'
  ] loop
    execute format('create policy "public read" on public.%I for select using (true);', t);
    execute format('create policy "staff write" on public.%I for all using (public.is_staff()) with check (public.is_staff());', t);
  end loop;
end $$;

-- Products: public sees active rows; staff sees + manages everything.
create policy "public read active" on public.products
  for select using (active or public.is_staff());
create policy "staff write" on public.products
  for all using (public.is_staff()) with check (public.is_staff());

-- ----------------------------------------------------------------------------
-- Users: see/update own row; staff see + manage all.
-- ----------------------------------------------------------------------------
create policy "self read"   on public.users for select using (id = auth.uid() or public.is_staff());
create policy "self update" on public.users for update using (id = auth.uid()) with check (id = auth.uid());
create policy "staff all"   on public.users for all using (public.is_staff()) with check (public.is_staff());

-- ----------------------------------------------------------------------------
-- Teams: staff manage all; a mentee sees teams tied to their own orders.
-- (Public List Mentee reads the anon-safe view below, not this table.)
-- ----------------------------------------------------------------------------
create policy "staff all" on public.teams for all using (public.is_staff()) with check (public.is_staff());
create policy "own teams" on public.teams for select using (
  exists (select 1 from public.orders o where o.team_id = teams.id and o.user_id = auth.uid())
);

-- ----------------------------------------------------------------------------
-- Orders: mentee reads/creates own; staff manage all (approve/reject).
-- ----------------------------------------------------------------------------
create policy "own read"   on public.orders for select using (user_id = auth.uid() or public.is_staff());
create policy "own insert" on public.orders for insert with check (user_id = auth.uid());
create policy "staff all"  on public.orders for all using (public.is_staff()) with check (public.is_staff());

-- ----------------------------------------------------------------------------
-- Programs / sessions / program_mentors / certificates: owner reads, staff all.
-- ----------------------------------------------------------------------------
create policy "own read"  on public.programs for select using (public.is_staff() or public.owns_program(id));
create policy "staff all" on public.programs for all using (public.is_staff()) with check (public.is_staff());

create policy "own read"  on public.sessions for select using (public.is_staff() or public.owns_program(program_id));
create policy "staff all" on public.sessions for all using (public.is_staff()) with check (public.is_staff());

create policy "own read"  on public.program_mentors for select using (public.is_staff() or public.owns_program(program_id));
create policy "staff all" on public.program_mentors for all using (public.is_staff()) with check (public.is_staff());

create policy "own read"  on public.certificates for select using (public.is_staff() or user_id = auth.uid());
create policy "staff all" on public.certificates for all using (public.is_staff()) with check (public.is_staff());

-- ----------------------------------------------------------------------------
-- Referrals: owner sees own code; rewards are staff-only.
-- ----------------------------------------------------------------------------
create policy "own read"  on public.referral_codes for select using (owner_user_id = auth.uid() or public.is_staff());
create policy "staff all" on public.referral_codes for all using (public.is_staff()) with check (public.is_staff());

create policy "staff all" on public.referral_rewards for all using (public.is_staff()) with check (public.is_staff());

-- ----------------------------------------------------------------------------
-- Anon-safe view for the public List Mentee page (limited columns only).
-- Owned by the migration role, so it bypasses teams' RLS for these columns.
-- ----------------------------------------------------------------------------
create or replace view public.public_mentees as
  select id, name, category, status, sessions_done, sessions_total, photo_url, created_at
  from public.teams
  order by created_at;

grant select on public.public_mentees to anon, authenticated;
