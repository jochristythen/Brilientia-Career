-- ============================================================================
-- Brilientia Career — API role grants
--
-- Enabling RLS is not enough on its own: the anon / authenticated roles also
-- need table-level privileges. RLS then decides WHICH rows each role sees.
-- Run this AFTER 0002_rls.sql.
-- ============================================================================

grant usage on schema public to anon, authenticated;

-- Read: RLS policies restrict the visible rows (anon sees only public content).
grant select on all tables in schema public to anon, authenticated;

-- Write: only logged-in users; RLS policies gate exactly what they may change.
grant insert, update, delete on all tables in schema public to authenticated;

-- Sequences (identity columns, if any).
grant usage, select on all sequences in schema public to anon, authenticated;

-- Future tables/sequences inherit the same grants automatically.
alter default privileges in schema public
  grant select on tables to anon, authenticated;
alter default privileges in schema public
  grant insert, update, delete on tables to authenticated;
alter default privileges in schema public
  grant usage, select on sequences to anon, authenticated;
