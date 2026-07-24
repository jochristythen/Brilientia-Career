# MASTER PROMPT — Brilientia Career Website
*(Paste this whole file into Claude Design / Claude Code. Written in English for best results; the website itself must be bilingual ID/EN.)*

---

Build a full-stack web application for **Brilientia Career**, an Indonesian mentoring business for high-school and university students competing in **Business Plan Competitions (BPC)**, **Business Case Competitions (BCC)**, essays, and career-prep services (CV/LinkedIn). Founded 2025. Tagline: **It's Time For #JadiBrilliant**. Instagram: @brilientiacareer.

## 0. Tech stack & deployment

- **Next.js 14+ (App Router) + TypeScript + Tailwind CSS**, deployed on **Vercel**.
- **Supabase** for: Postgres database, Auth, and Storage (payment proofs, session documentation, certificates, wall-of-appreciation photos, deck previews). Free tier is fine.
- Auth strategy (build BOTH, phased):
  - **Phase 1 (MVP): admin-issued credentials.** Admin creates accounts with username like `BCTEAM004` (Brilientia Career Team, 4th registrant) + password; admin sends them to the customer's email manually. Login form accepts username + password.
  - **Phase 2 (optional toggle): Google OAuth via Supabase** so mentees can log in with Gmail. Architect the user table so both methods map to the same user record (link by email).
- Mobile-first responsive. Target audience browses on phones.
- i18n: **full Bahasa Indonesia / English switch** in the navbar (persist choice in localStorage). Use a simple dictionary approach (`/locales/id.json`, `/locales/en.json`) — no heavy i18n library needed.

## 1. Design system (follow exactly)

Vibe: **smart, professional, casual** — a consulting-grade product with the warmth of a friendly senior mentor. Take inspiration from the polish level of https://ieindonesia.vercel.app/ , https://sxcjakarta.com/ , https://ticmiedu.co.id/ but the visual identity below wins over all references.

**Colors (sampled from the real Brilientia logo & banner):**
- Brilian Blue `#0858B0` (primary: navbar, buttons, links)
- Deep Ocean `#003A70` (footer, hovers) · Royal Depth `#0A4A8C` (gradient pair)
- Ice Halo `#E8F0F8` (alt section bg) · Frost White `#F4F9FD` (page bg) · Aqua Ribbon `#C9EEF6` (badges/decor)
- Brilliant Lime `#F5F78E` — accent ONLY for hashtag/highlight/winner moments, max 1–2 uses per screen
- Champion Gold `#F2C94C` (medals/stars) · Navy Ink `#14243A` (text) · Slate `#5A6B82` (secondary text) · Mist `#D7E0EA` (borders)
- Signature gradient: `linear-gradient(135deg,#0A4A8C 0%,#0858B0 45%,#1B74D4 100%)`
- Status badge colors: PENDING/AWAITING amber `#D97706` on `#FEF3C7` · APPROVED/ACCEPTED green `#15803D` on `#DCFCE7` · ONGOING blue `#0858B0` on `#E8F0F8` · FINISHED slate on `#EEF2F6` · REJECTED red `#B91C1C` on `#FEE2E2`.

**Typography (Google Fonts):** Poppins (headlines/buttons; hero uses ExtraBold **Italic**, echoing the banner), Plus Jakarta Sans (all body/UI text), Playfair Display (accent only: testimonial quotes, one italic word inside headlines, certificate names).

**Visual language:** rounded 12–16px cards, pill buttons/badges, soft shadow `0 8px 24px rgba(8,88,176,.10)`, and a **signature decorative motif**: the diagonal "Z-ribbon" from the logo used as low-opacity background shapes in the hero and section dividers. The "champion figure on podium" icon appears in achievement contexts.

**Copy voice:** warm bilingual semi-casual. Mentees are addressed as "Brilian". Hero: **"Welcome, Future Brilian! 👋 Udah siap jadi juara?"** / EN: "Welcome, Future Brilian! Ready to become a champion?" Keep system/table/status text clean and emoji-free.

## 2. Roles

1. **Visitor** — browse everything public, add to cart, register/checkout.
2. **Mentee** — logs in with issued credentials (or Google in phase 2); sees My Journey, My History, My Certificate.
3. **Mentor** — logs in; manages availability, claims teams to mentor, uploads session documentation & feedback.
4. **Admin** — everything a mentor can do PLUS: approve payments, create/issue accounts, manage mentee list, upload certificates and Wall of Appreciation photos, manage products, view all orders. **All mentors are also admins.**

## 3. Product catalog (seed data, prices in IDR)

| ID | Product | Price | Notes |
|---|---|---|---|
| P1 | Mentoring BCC/BPC **[Team]** (3–5 people) | Rp100.000 /person | Currently Rp250.000 flat on lynk.id; new price model is per-person. Show as "Rp100rb/orang" |
| P2 | Mentoring BCC/BPC **[Individu]** | Rp250.000 | Adjust if owner specifies otherwise |
| P3 | Review BMC / Paper / Pitch Deck | Rp100.000 | |
| P4 | Mentoring Business Case **Final Presentation** | Rp99.000 | |
| P5 | Template Kit BPC & BCC | Rp100.000 | Digital product |
| P6 | Build Professional LinkedIn | Rp75.000 | |
| P7 | Review LinkedIn | Rp50.000 | |
| P8 | Review CV Pemula | Rp75.000 | |
| P9 | Template CV ATS | Rp19.500 | Digital product |
| P10 | Essay Mentoring | (price TBD — placeholder) | |
| Add-on | Extra mentoring time | Rp30.000 per extra 30 min | Base session = 90 minutes |

Order categories used across the system: `BPC [Team]`, `BPC [Individu]`, `BCC [Team]`, `BCC [Individu]`, `Essay`, `CV Review`, `LinkedIn`, `BMC`, `Template`.

**IMPORTANT — this table is the single source of truth for products.** Do not invent extra products or prices in mockups/seed data. Every product record has an **image** field (Supabase Storage): use a branded placeholder (Brilian Blue gradient + product icon) until the owner uploads real visuals via the admin panel. Product **name, description, price, category, and image are all admin-editable** (see §9).

## 4. Mentor team (seed data — People page & mentor accounts)

| Name | Role | Can mentor |
|---|---|---|
| Mayla Alifia Rahma | CEO | BCC, BPC, BMC, LinkedIn Review |
| Ade Umairah Talesy | Co-Founder | BCC, BPC, BMC, LinkedIn Review, CV Review |
| Josephine Christy Then | CMO | BCC, BPC, BMC, LinkedIn Review, CV Review |
| Rasyad | CTO | BCC |
| Rodo | COO | BCC, Essay |

People page card fields: photo, name, role/title, expertise tags, list of achievements, university, short description. (Use placeholder photos + placeholder achievements; admin can edit later.)

## 5. Public pages

### 5.1 Homepage
Top → bottom:
1. **Navbar:** logo, tabs: Home · People · Schedule · About Us · List Mentee · Wall of Appreciation · Cart (with item-count badge) · Login button · ID/EN switch.
2. **Hero:** gradient background with ribbon motif, logo, headline "Welcome, Future Brilian!" + sub "Udah siap jadi juara?" + CTA "Mulai Journey Kamu" scrolling to products. #JadiBrilliant rendered in Brilliant Lime.
3. **Products grid:** all products above as cards with a **product image at the top of each card** (16:9 or 4:3, rounded top corners, admin-uploaded; branded gradient placeholder if empty), then name, short desc, price, "Pilih Program" button → registration flow. Group visually: Competition Mentoring / Review Services / Templates.
4. **Previous Decks slider:** horizontally slidable carousel previewing deck results made after Brilientia mentoring (admin-uploadable images/PDF thumbnails).
5. **"What They Said About Us":** testimonial carousel — **circular photo of the person** (admin-uploaded; initials-avatar fallback), name, program, quote in Playfair italic, star rating. Admin-manageable (add/edit/delete testimonial incl. photo).
6. **Footer:** phone, email, Instagram, LinkedIn, TikTok links + mini logo + © Brilientia Career 2025.

### 5.2 People — mentor/team cards as in §4. Each card leads with a **large portrait photo** (admin-uploaded per person; initials-avatar placeholder until then). Admin can edit every field of a person's profile: photo, name, role, expertise tags, achievements, university, description.

### 5.3 Schedule
Public read view + role-based edit:
- **Mentors** set availability blocks per day (e.g., 08:00–17:00 blocked "intern", 18:00–22:00 open). Give mentors a clean UI: weekly calendar grid, click-drag or add-slot button, each slot = available/unavailable + label.
- **Bookings shown on the calendar:** team name, time range, category (`BPC [Team]`, `BCC [Individu]`, Essay, CV Review, BMC, …) and progress note e.g. "Mentoring Session 2 of 3" / "Sesi 3 (terakhir)".
- Mentees with ACCEPTED programs can **book** an open slot of their assigned mentor(s) (button "Book slot ini"). Prevent double-booking (a booked slot locks).

### 5.4 About Us — Brilientia's journey since 2025: story timeline, mission, #JadiBrilliant meaning, stats (mentees mentored, wins), plus a **photo gallery / team photos woven into the timeline** (admin-uploadable images with captions). Placeholder copy and placeholder images that the admin can edit.

### 5.5 List Mentee (transparency page)
Public table: **small circular photo/avatar thumbnail (~32–40px)** of the mentee or team (admin-uploaded; initials fallback), mentee/team name, mentoring category, status badge **ONGOING** (sessions remaining) or **FINISHED**. Fed automatically from the database. This is also how referral eligibility is verified.

### 5.6 Wall of Appreciation
Grid of achievement cards: team photo + team name + achievement badge (Semifinalist / Finalist / Top 10 / Winner / custom). **Admin upload UI** (photo + names + achievement + competition name).

### 5.7 Cart
E-commerce cart: line items with category chosen, quantity/team size where relevant, remove button, subtotal, referral code field, checkout button.

## 6. Registration & order flow (applies to ALL products)

1. Click a product → choose **[Individu]** or **[Team]** (segmented control; show both prices). Products without team mode skip this.
2. **Personal Information form:** Nama, Email, No. Telp (WhatsApp), Tanggal Lahir, Asal SMA/Universitas. If **Team**: repeat identical field-sets for **Team Leader, Team Member 1, Team Member 2** (allow up to Member 4 for 5-person teams; min 3 total for team products).
3. **BPC-specific question — "Sudah punya ide bisnis?"**
   - "Sudah" → textarea to describe the business idea.
   - "Belum" → allowed; note "Tenang, mentor akan bantu brainstorming di sesi pertama."
4. **"What is your purpose?"** (radio):
   - a) *Belajar dulu* — "Aku mau mempelajari cara kerja lomba BPC/BCC & cara bikin deck yang bagus (belum ikut lomba tertentu)."
   - b) *Sudah ikut lomba* → reveal fields: Nama lomba, Penyelenggara, Timeline lomba (date range), Link/upload Guidebook, catatan lain.
5. **Terms & Consent** (required checkbox before Submit): "Brilientia Career akan memberikan mentoring terbaik, namun hasil lomba (menang/kalah) berada di luar tanggung jawab kami dan tidak dapat dijamin." Submit is disabled until ticked.
6. Submit → item enters **Cart** → **Checkout**:
   - Optional **referral code** field. Rules: a FINISHED mentee (verified against the mentee database) owns a unique code; a **new customer** using it on their **first checkout** gets **10% off**; the referring alumni earns a **5% reward** (record it in a `referral_rewards` table for admin payout tracking). Validate: code exists, owner status = FINISHED, user's first order.
7. **Payment page:** show BCA account number (**placeholder: BCA 1234567890 a.n. Brilientia Career — template, admin-editable in settings**), the exact amount, and an **upload payment proof** field (screenshot). Order status = **PENDING**.
8. **Admin approval:** admin dashboard lists pending orders with proof preview → button changes status to **APPROVED** (or REJECTED with reason). On approval, admin creates the mentee account (auto-suggest next username, e.g. `BCTEAM004`, auto-generate password) — shown to admin to send manually via email. (Optional later: automated email.)

## 7. Mentee portal (after login)

Tabs: **My Journey · My History · My Certificate · Profile**

### My Journey
- Active programs as cards (layout reference: the attached "Vantage" dashboard screenshots — welcome header "Welcome back, {name}", program cards with mentor pairing + next milestone, and an application-status table. Recreate that structure with Brilientia's design system.)
- Program lifecycle: **AWAITING** (paid & approved, waiting for mentors to claim) → **ACCEPTED** (mentor slots filled) → ONGOING sessions → COMPLETED.
- When ACCEPTED, show **"Will be mentored by:"** with mentor name(s) + photo(s).
- **Mentor slots:** BPC programs need **3 mentors**; BCC needs **2**. Mentors choose teams — mentees can NOT choose mentors.
- **Session tracker:** 3 intensive mentoring sessions + 1 evaluation & feedback session. Per-session card shows: schedule (from booking), status, and after completion both sides must upload: documentation proof (photo), output (text description and/or file: xlsx, docx, pdf, ppt), and feedback (mentee→mentor and mentor→mentee).
- Session curriculum chips (personalizable per team): framework & alur Business Case/Plan, market research & problem analysis, business model & strategy, financial modelling, deck building, storyline & presentation/Q&A prep.
- **Extra time option:** base 90 minutes; button "Propose extra time" → +Rp30.000 per 30 minutes, goes through the same PENDING→APPROVED payment mini-flow.
- **Closing:** before the final session can be submitted, mentee must confirm they filled the feedback Google Form (embed/link — placeholder URL, admin-editable) via checkbox → program closes → moves to **My History**, certificate appears in **My Certificate**.

### My History — completed programs with all session records, read-only.
### My Certificate — certificate images **uploaded manually by admin** per completed program (program name + date range shown), with a Download button.

## 8. Mentor portal (after login)

- **My Availability:** weekly schedule editor (feeds public Schedule page).
- **Open Teams board:** all AWAITING/partially-filled programs matching the mentor's expertise, showing team name, category, competition timeline, idea summary, and **Mentor Slot indicator (e.g., 1/3 filled)**. Button **"Ambil tim ini"** joins if a slot is open AND the timeline fits; disabled/hidden when slots are full.
- **My Teams:** claimed teams, session tracker, upload documentation/output/feedback per session, mark session complete.

## 9. Admin dashboard

- Orders: pending payments queue with proof preview, APPROVE/REJECT.
- Accounts: create mentee & mentor accounts (username pattern `BCTEAM###` auto-increment), reset passwords.
- **Content management (full CRUD + image upload everywhere):**
  - **Products:** edit name, description, price, category, and **upload/replace product image** (drag-and-drop or file picker, preview before save, stored in Supabase Storage). Changes reflect instantly on the homepage grid.
  - **Testimonials:** add/edit/delete incl. **person photo upload**.
  - **People profiles:** edit all fields + **portrait photo upload** per team member.
  - **About Us:** edit copy + **gallery photo uploads with captions**.
  - **List Mentee:** upload/replace the **small avatar photo** per mentee/team.
  - Previous decks slider, Wall of Appreciation uploads, certificate uploads, BCA account number, feedback-form URL.
  - Image handling rules: accept jpg/png/webp, max ~2MB, auto-compress/resize on upload (product 1280px, portrait 800px, avatar 160px), always show current image + "Replace" button, never break layout when an image is missing (use branded placeholder/initials avatar).
- Referrals: codes issued, uses, 5% rewards owed.
- List Mentee auto-syncs from program statuses.

## 10. Database sketch (Supabase)

`users` (id, role: mentee/mentor/admin, username, email, name, auth_provider, avatar_url) · `mentors` (profile, expertise[], photo_url) · `products` (name, description, price, category, **image_url**) · `testimonials` (name, program, quote, rating, **photo_url**) · `about_gallery` (image_url, caption, sort_order) · `teams` (name, members jsonb, school/university, **photo_url** for List Mentee avatar) · `orders` (status: PENDING/APPROVED/REJECTED, payment_proof_url, referral_code_used, discount) · `programs` (order_id, category, status: AWAITING/ACCEPTED/ONGOING/COMPLETED, mentor_slots_needed, competition info, idea, purpose) · `program_mentors` · `sessions` (number 1–4, booking_slot, status, docs/outputs/feedback from both sides, extra_time_minutes) · `availability_slots` · `bookings` · `referral_codes` + `referral_rewards` · `deck_previews` · `wall_of_appreciation` (photo_url, team_name, achievement) · `certificates` · `site_settings`.

Use Supabase Row Level Security: mentees see only their own data; mentors see their teams + open board; admins see all; public pages read via anon-safe views.

## 11. Build order & acceptance checklist

1. Design tokens + layout shell + i18n switch → 2. Public pages with seed data → 3. Cart & registration flow with T&C gate → 4. Checkout + referral + payment proof + PENDING → 5. Auth + role routing → 6. Admin approval & account issuing → 7. Mentee My Journey lifecycle → 8. Mentor availability + Open Teams claiming with slot limits → 9. Session docs/feedback + extra time → 10. Closing flow, certificates, history → 11. Wall of Appreciation & List Mentee → 12. Polish pass (mobile, empty states, loading states, badge colors).

**Must pass:** language switch persists everywhere · submit blocked without T&C tick · referral only works for first-time buyers with a FINISHED referrer · mentor cannot join a full slot · mentee cannot pick mentors · double-booking impossible · final session blocked until feedback-form checkbox · every status uses the exact badge palette above · **product names/prices match §3 exactly (no invented products)** · **admin can edit product name/desc/price and upload images for products, testimonials, People, About Us gallery, and List Mentee avatars — and every image has a graceful placeholder/initials fallback**.
