-- ============================================================================
-- Brilientia Career — Seed data (mock data from lib/seed.ts → real rows)
-- Run AFTER 0001_schema.sql and 0002_rls.sql.
--
-- Safe to re-run: products upsert by id; content tables only seed when empty,
-- so re-running never touches orders / programs / user data.
-- ============================================================================

-- ----------------------------------------------------------------------------
-- Products (§3 — exact names & prices; no invented products). Upsert by id.
-- ----------------------------------------------------------------------------
insert into public.products
  (id, name, description, "group", category, price_label, price_value, icon,
   digital, supports_team, competition_select, ask_purpose, default_mode, sort_order)
values
  ('P1', 'Mentoring BCC/BPC [Team]',
    $${"id":"Mentoring intensif untuk tim 3–5 orang. Sesi 90 menit bersama mentor berpengalaman.","en":"Intensive mentoring for teams of 3–5. 90-minute sessions with experienced mentors."}$$::jsonb,
    'competition', null,
    $${"id":"Rp100rb/orang","en":"Rp100k/person"}$$::jsonb, null, '🏆',
    false, true, true, true, 'team', 1),
  ('P2', 'Mentoring BCC/BPC [Individu]',
    $${"id":"Mentoring BCC/BPC satu-satu, fokus penuh ke progres kamu. Sesi 90 menit.","en":"One-on-one BCC/BPC mentoring, fully focused on your progress. 90-minute sessions."}$$::jsonb,
    'competition', null,
    $${"id":"Rp250.000","en":"Rp250.000"}$$::jsonb, 250000, '🎯',
    false, true, true, true, 'individu', 2),
  ('P4', 'Mentoring Business Case Final Presentation',
    $${"id":"Persiapan khusus presentasi final: storyline, delivery, dan latihan Q&A.","en":"Focused final-presentation prep: storyline, delivery, and Q&A practice."}$$::jsonb,
    'competition', 'BCC [Individu]',
    $${"id":"Rp99.000","en":"Rp99.000"}$$::jsonb, 99000, '🎤',
    false, false, false, true, null, 3),
  ('P10', 'Essay Mentoring',
    $${"id":"Bimbingan menulis esai lomba dari struktur argumen sampai final draft.","en":"Competition essay guidance from argument structure to final draft."}$$::jsonb,
    'competition', 'Essay',
    $${"id":"Harga menyusul","en":"Price TBA"}$$::jsonb, null, '✍️',
    false, false, false, true, null, 4),
  ('P3', 'Review BMC / Paper / Pitch Deck',
    $${"id":"Feedback mendalam untuk BMC, paper, atau pitch deck kamu dari mentor.","en":"In-depth mentor feedback on your BMC, paper, or pitch deck."}$$::jsonb,
    'review', 'BMC',
    $${"id":"Rp100.000","en":"Rp100.000"}$$::jsonb, 100000, '📊',
    false, false, false, false, null, 5),
  ('P7', 'Review LinkedIn',
    $${"id":"Review profil LinkedIn kamu dengan rekomendasi perbaikan yang actionable.","en":"A review of your LinkedIn profile with actionable improvement tips."}$$::jsonb,
    'review', 'LinkedIn',
    $${"id":"Rp50.000","en":"Rp50.000"}$$::jsonb, 50000, '🔍',
    false, false, false, false, null, 6),
  ('P8', 'Review CV Pemula',
    $${"id":"Review CV untuk pemula: struktur, konten, dan kesan profesional.","en":"Beginner CV review: structure, content, and professional impression."}$$::jsonb,
    'review', 'CV Review',
    $${"id":"Rp75.000","en":"Rp75.000"}$$::jsonb, 75000, '📄',
    false, false, false, false, null, 7),
  ('P6', 'Build Professional LinkedIn',
    $${"id":"Bangun profil LinkedIn profesional dari nol bareng mentor.","en":"Build a professional LinkedIn profile from scratch with a mentor."}$$::jsonb,
    'review', 'LinkedIn',
    $${"id":"Rp75.000","en":"Rp75.000"}$$::jsonb, 75000, '💼',
    false, false, false, false, null, 8),
  ('P5', 'Template Kit BPC & BCC',
    $${"id":"Paket template siap pakai untuk kebutuhan lomba BPC & BCC kamu.","en":"Ready-to-use template kit for your BPC & BCC competition needs."}$$::jsonb,
    'template', 'Template',
    $${"id":"Rp100.000","en":"Rp100.000"}$$::jsonb, 100000, '📦',
    true, false, false, false, null, 9),
  ('P9', 'Template CV ATS',
    $${"id":"Template CV ATS-friendly yang rapi dan mudah diedit.","en":"A clean, easy-to-edit ATS-friendly CV template."}$$::jsonb,
    'template', 'Template',
    $${"id":"Rp19.500","en":"Rp19.500"}$$::jsonb, 19500, '📝',
    true, false, false, false, null, 10)
on conflict (id) do update set
  name               = excluded.name,
  description        = excluded.description,
  "group"            = excluded."group",
  category           = excluded.category,
  price_label        = excluded.price_label,
  price_value        = excluded.price_value,
  icon               = excluded.icon,
  digital            = excluded.digital,
  supports_team      = excluded.supports_team,
  competition_select = excluded.competition_select,
  ask_purpose        = excluded.ask_purpose,
  default_mode       = excluded.default_mode,
  sort_order         = excluded.sort_order;

-- ----------------------------------------------------------------------------
-- Mentors (§4 — exact team; placeholder achievements/desc, admin edits later)
-- ----------------------------------------------------------------------------
do $seed$ begin
  if not exists (select 1 from public.mentors) then
    insert into public.mentors (name, role, expertise, achievements, university, description, sort_order) values
      ('Mayla Alifia Rahma', 'CEO', array['BCC','BPC','BMC','LinkedIn Review'],
        array['Juara 1 BPC Nasional (contoh)','Finalis BCC (contoh)'], 'Universitas (placeholder)',
        $${"id":"Deskripsi singkat mentor — bisa diedit admin nanti.","en":"Short mentor description — editable by admin later."}$$::jsonb, 1),
      ('Ade Umairah Talesy', 'Co-Founder', array['BCC','BPC','BMC','LinkedIn Review','CV Review'],
        array['Juara 2 BCC Nasional (contoh)','Top 10 BPC (contoh)'], 'Universitas (placeholder)',
        $${"id":"Deskripsi singkat mentor — bisa diedit admin nanti.","en":"Short mentor description — editable by admin later."}$$::jsonb, 2),
      ('Josephine Christy Then', 'CMO', array['BCC','BPC','BMC','LinkedIn Review','CV Review'],
        array['Finalis BPC Nasional (contoh)','Juara 3 BCC (contoh)'], 'Universitas (placeholder)',
        $${"id":"Deskripsi singkat mentor — bisa diedit admin nanti.","en":"Short mentor description — editable by admin later."}$$::jsonb, 3),
      ('Rasyad', 'CTO', array['BCC'],
        array['Semifinalis BCC (contoh)'], 'Universitas (placeholder)',
        $${"id":"Deskripsi singkat mentor — bisa diedit admin nanti.","en":"Short mentor description — editable by admin later."}$$::jsonb, 4),
      ('Rodo', 'COO', array['BCC','Essay'],
        array['Juara Essay Nasional (contoh)'], 'Universitas (placeholder)',
        $${"id":"Deskripsi singkat mentor — bisa diedit admin nanti.","en":"Short mentor description — editable by admin later."}$$::jsonb, 5);
  end if;
end $seed$;

-- ----------------------------------------------------------------------------
-- Testimonials
-- ----------------------------------------------------------------------------
do $seed$ begin
  if not exists (select 1 from public.testimonials) then
    insert into public.testimonials (name, program, quote, rating, sort_order) values
      ('Nadia Putri', 'BPC [Team]', 'Mentornya sabar banget dan feedback-nya detail. Deck tim kami berubah total setelah tiga sesi.', 5, 1),
      ('Raka Pratama', 'BCC [Individu]', 'Latihan Q&A-nya bikin aku jauh lebih pede pas final. Worth it banget.', 5, 2),
      ('Salsabila Zahra', 'Review CV', 'CV aku langsung kelihatan lebih profesional. Penjelasannya gampang dipahami buat pemula.', 5, 3),
      ('Dimas Aditya', 'BPC [Team]', 'Framework yang diajarin bener-bener kepake. Kami jadi ngerti cara mikir juri.', 4, 4),
      ('Alya Ramadhani', 'LinkedIn', 'Profil LinkedIn aku sekarang jauh lebih rapi dan udah mulai dilirik recruiter.', 5, 5);
  end if;
end $seed$;

-- ----------------------------------------------------------------------------
-- Previous decks
-- ----------------------------------------------------------------------------
do $seed$ begin
  if not exists (select 1 from public.deck_previews) then
    insert into public.deck_previews (team_name, competition, sort_order) values
      ('Tim Aurora', 'BPC Nasional 2025', 1),
      ('Tim Nusantara', 'Business Case Competition UI', 2),
      ('Tim Cakrawala', 'BPC ITB 2025', 3),
      ('Tim Pelita', 'BCC UGM 2025', 4),
      ('Tim Samudra', 'National Business Plan 2025', 5),
      ('Tim Gemilang', 'BCC Binus 2025', 6);
  end if;
end $seed$;

-- ----------------------------------------------------------------------------
-- Wall of Appreciation
-- ----------------------------------------------------------------------------
do $seed$ begin
  if not exists (select 1 from public.wall_of_appreciation) then
    insert into public.wall_of_appreciation (team_name, achievement, competition, sort_order) values
      ('Tim Aurora', 'Winner', 'BPC Nasional 2025', 1),
      ('Tim Cakrawala', 'Finalist', 'BPC ITB 2025', 2),
      ('Tim Nusantara', 'Top 10', 'Business Case Competition UI', 3),
      ('Tim Samudra', 'Semifinalist', 'National Business Plan 2025', 4),
      ('Tim Gemilang', 'Finalist', 'BCC Binus 2025', 5),
      ('Tim Pelita', 'Winner', 'BCC UGM 2025', 6);
  end if;
end $seed$;

-- ----------------------------------------------------------------------------
-- About Us timeline (§5.4)
-- ----------------------------------------------------------------------------
do $seed$ begin
  if not exists (select 1 from public.about_timeline) then
    insert into public.about_timeline (period, title, body, image_caption, sort_order) values
      ('2025 — Awal',
        $${"id":"Brilientia Career berdiri","en":"Brilientia Career is founded"}$$::jsonb,
        $${"id":"Berangkat dari pengalaman lomba para founder, Brilientia lahir untuk membantu lebih banyak siswa dan mahasiswa berprestasi. (Placeholder — edit via admin.)","en":"Born from the founders' own competition journeys, Brilientia was created to help more students achieve. (Placeholder — edit via admin.)"}$$::jsonb,
        $${"id":"Foto tim pertama (placeholder)","en":"First team photo (placeholder)"}$$::jsonb, 1),
      ('2025 — Pertengahan',
        $${"id":"Batch mentoring pertama","en":"First mentoring batch"}$$::jsonb,
        $${"id":"Tim-tim pertama mulai dimentori untuk BPC dan BCC. (Placeholder — edit via admin.)","en":"The first teams begin BPC and BCC mentoring. (Placeholder — edit via admin.)"}$$::jsonb,
        $${"id":"Dokumentasi sesi mentoring (placeholder)","en":"Mentoring session photo (placeholder)"}$$::jsonb, 2),
      ('2025 — Akhir',
        $${"id":"Prestasi pertama para Brilian","en":"First Brilian achievements"}$$::jsonb,
        $${"id":"Mentee Brilientia mulai membawa pulang gelar dari berbagai lomba. (Placeholder — edit via admin.)","en":"Brilientia mentees start winning titles across competitions. (Placeholder — edit via admin.)"}$$::jsonb,
        $${"id":"Perayaan kemenangan (placeholder)","en":"Celebration photo (placeholder)"}$$::jsonb, 3),
      ('2026',
        $${"id":"Terus bertumbuh","en":"Growing further"}$$::jsonb,
        $${"id":"Layanan berkembang ke essay mentoring dan career prep (CV & LinkedIn). (Placeholder — edit via admin.)","en":"Services expand into essay mentoring and career prep (CV & LinkedIn). (Placeholder — edit via admin.)"}$$::jsonb,
        null, 4);
  end if;
end $seed$;

-- ----------------------------------------------------------------------------
-- Teams → List Mentee transparency page (§5.5)
-- ----------------------------------------------------------------------------
do $seed$ begin
  if not exists (select 1 from public.teams) then
    insert into public.teams (name, category, status, sessions_done, sessions_total) values
      ('Tim Aurora', 'BPC [Team]', 'ONGOING', 2, 4),
      ('Tim Nusantara', 'BCC [Team]', 'ONGOING', 1, 4),
      ('Salsabila Zahra', 'CV Review', 'FINISHED', 0, 4),
      ('Tim Cakrawala', 'BPC [Team]', 'FINISHED', 0, 4),
      ('Raka Pratama', 'BCC [Individu]', 'FINISHED', 0, 4),
      ('Tim Pelita', 'BCC [Team]', 'ONGOING', 3, 4),
      ('Alya Ramadhani', 'LinkedIn', 'FINISHED', 0, 4),
      ('Dimas Aditya', 'Essay', 'ONGOING', 1, 4);
  end if;
end $seed$;

-- ----------------------------------------------------------------------------
-- Site settings (admin-editable): BCA number, feedback form, hero bg, stats.
-- ----------------------------------------------------------------------------
insert into public.site_settings (key, value) values
  ('bca_account',      $${"bank":"BCA","number":"1234567890","name":"Brilientia Career"}$$::jsonb),
  ('feedback_form_url',$${"url":"https://forms.gle/REPLACE_ME"}$$::jsonb),
  ('hero_background',   $${"type":"color","value":"#C9EEF6"}$$::jsonb),
  ('about_stats',      $$[
     {"value":"30+","label":{"id":"Brilian dimentori","en":"Brilians mentored"}},
     {"value":"10+","label":{"id":"Prestasi lomba","en":"Competition wins"}},
     {"value":"5","label":{"id":"Mentor berpengalaman","en":"Experienced mentors"}}
   ]$$::jsonb)
on conflict (key) do nothing;
