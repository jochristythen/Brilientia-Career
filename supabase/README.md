# Supabase setup — Brilientia Career

Everything here is prepared. You just need to create a project, run the SQL, and
plug in the keys. ~10 minutes.

## 1. Create the project (manual — needs your account)
1. Go to https://supabase.com → sign in (you can use **Continue with GitHub** as
   `jochristythen`, same as Vercel).
2. **New project** → name `brilientia-career`, pick a strong database password
   (save it), region **Southeast Asia (Singapore)** is closest to Indonesia.
3. Wait ~2 minutes for it to provision.

## 2. Run the SQL (in order)
Open **SQL Editor** in the Supabase dashboard, then run each file's contents:
1. `supabase/migrations/0001_schema.sql`  — tables + enums
2. `supabase/migrations/0002_rls.sql`     — Row Level Security + public view
3. `supabase/migrations/0003_grants.sql`  — table privileges for the API roles
4. `supabase/seed.sql`                     — seed data (products, mentors, etc.)

Paste the contents of each file into a new query and click **Run**. Do them in
that order. (Alternative, if you install the Supabase CLI later:
`supabase link` then `supabase db push` + `supabase db seed`.)

## 3. Get your keys → fill `.env.local`
Dashboard → **Project Settings → API**. Copy into the `.env.local` file at the
repo root (already created, gitignored):
- **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
- **anon public** key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- **service_role** secret key → `SUPABASE_SERVICE_ROLE_KEY`

Then restart the dev server (`npm run dev`).

> ⚠️ Never share or commit the **service_role** key — it bypasses all security.
> `.env.local` is gitignored so this stays safe automatically.

## 4. Add the same variables to Vercel (so the live site works)
Vercel → project **brilientia-career** → **Settings → Environment Variables**.
Add all three (same names/values), for **Production** + **Preview**, then redeploy.

## What's in here
- `migrations/0001_schema.sql` — 19 tables from Master Prompt §10 + enums/indexes.
- `migrations/0002_rls.sql` — RLS: mentees see own data, staff see all, public
  read for content, plus the `public_mentees` anon-safe view for List Mentee.
- `seed.sql` — the former mock data as real rows.

## Next step (I can do this once your keys are in)
Wire the pages (products grid, People, testimonials, List Mentee, Wall, About) to
read from Supabase instead of `lib/seed.ts`, and generate typed DB types with
`supabase gen types typescript`.
