// Mock/seed data for the homepage. Replaced by Supabase tables later —
// product list mirrors Master Prompt §3 exactly (single source of truth).

export type ProductGroup = "competition" | "review" | "template";

export type Product = {
  id: string;
  name: string;
  group: ProductGroup;
  desc: { id: string; en: string };
  price: { id: string; en: string };
  digital?: boolean;
  /** Admin-uploaded image (Supabase Storage later). Branded placeholder when absent. */
  imageUrl?: string;
  /** Icon shown on the gradient placeholder. */
  icon: string;
};

export const products: Product[] = [
  {
    id: "P1",
    name: "Mentoring BCC/BPC [Team]",
    group: "competition",
    desc: {
      id: "Mentoring intensif untuk tim 3–5 orang. Sesi 90 menit bersama mentor berpengalaman.",
      en: "Intensive mentoring for teams of 3–5. 90-minute sessions with experienced mentors.",
    },
    price: { id: "Rp100rb/orang", en: "Rp100k/person" },
    icon: "🏆",
  },
  {
    id: "P2",
    name: "Mentoring BCC/BPC [Individu]",
    group: "competition",
    desc: {
      id: "Mentoring BCC/BPC satu-satu, fokus penuh ke progres kamu. Sesi 90 menit.",
      en: "One-on-one BCC/BPC mentoring, fully focused on your progress. 90-minute sessions.",
    },
    price: { id: "Rp250.000", en: "Rp250.000" },
    icon: "🎯",
  },
  {
    id: "P4",
    name: "Mentoring Business Case Final Presentation",
    group: "competition",
    desc: {
      id: "Persiapan khusus presentasi final: storyline, delivery, dan latihan Q&A.",
      en: "Focused final-presentation prep: storyline, delivery, and Q&A practice.",
    },
    price: { id: "Rp99.000", en: "Rp99.000" },
    icon: "🎤",
  },
  {
    id: "P10",
    name: "Essay Mentoring",
    group: "competition",
    desc: {
      id: "Bimbingan menulis esai lomba dari struktur argumen sampai final draft.",
      en: "Competition essay guidance from argument structure to final draft.",
    },
    price: { id: "Harga menyusul", en: "Price TBA" },
    icon: "✍️",
  },
  {
    id: "P3",
    name: "Review BMC / Paper / Pitch Deck",
    group: "review",
    desc: {
      id: "Feedback mendalam untuk BMC, paper, atau pitch deck kamu dari mentor.",
      en: "In-depth mentor feedback on your BMC, paper, or pitch deck.",
    },
    price: { id: "Rp100.000", en: "Rp100.000" },
    icon: "📊",
  },
  {
    id: "P7",
    name: "Review LinkedIn",
    group: "review",
    desc: {
      id: "Review profil LinkedIn kamu dengan rekomendasi perbaikan yang actionable.",
      en: "A review of your LinkedIn profile with actionable improvement tips.",
    },
    price: { id: "Rp50.000", en: "Rp50.000" },
    icon: "🔍",
  },
  {
    id: "P8",
    name: "Review CV Pemula",
    group: "review",
    desc: {
      id: "Review CV untuk pemula: struktur, konten, dan kesan profesional.",
      en: "Beginner CV review: structure, content, and professional impression.",
    },
    price: { id: "Rp75.000", en: "Rp75.000" },
    icon: "📄",
  },
  {
    id: "P6",
    name: "Build Professional LinkedIn",
    group: "review",
    desc: {
      id: "Bangun profil LinkedIn profesional dari nol bareng mentor.",
      en: "Build a professional LinkedIn profile from scratch with a mentor.",
    },
    price: { id: "Rp75.000", en: "Rp75.000" },
    icon: "💼",
  },
  {
    id: "P5",
    name: "Template Kit BPC & BCC",
    group: "template",
    desc: {
      id: "Paket template siap pakai untuk kebutuhan lomba BPC & BCC kamu.",
      en: "Ready-to-use template kit for your BPC & BCC competition needs.",
    },
    price: { id: "Rp100.000", en: "Rp100.000" },
    digital: true,
    icon: "📦",
  },
  {
    id: "P9",
    name: "Template CV ATS",
    group: "template",
    desc: {
      id: "Template CV ATS-friendly yang rapi dan mudah diedit.",
      en: "A clean, easy-to-edit ATS-friendly CV template.",
    },
    price: { id: "Rp19.500", en: "Rp19.500" },
    digital: true,
    icon: "📝",
  },
];

export type Mode = "individu" | "team";

/** Competition mentoring pricing (Master Prompt §3: P1 team per-person, P2 individu). */
export const COMP_TEAM_PER_PERSON = 100000;
export const COMP_INDIVIDU_PRICE = 250000;

/**
 * Registration-flow metadata per product, kept separate so the §3 product
 * table above stays the untouched single source of truth for names/prices.
 */
export type ProductMeta = {
  /** Numeric price in IDR for cart subtotals; null when price is TBA / dynamic. */
  priceValue: number | null;
  supportsTeam?: boolean;
  competitionSelect?: boolean;
  askPurpose?: boolean;
  defaultMode?: Mode;
  orderCategory?: string;
};

export const productMeta: Record<string, ProductMeta> = {
  P1: { priceValue: null, supportsTeam: true, competitionSelect: true, askPurpose: true, defaultMode: "team" },
  P2: { priceValue: null, supportsTeam: true, competitionSelect: true, askPurpose: true, defaultMode: "individu" },
  P4: { priceValue: 99000, askPurpose: true, orderCategory: "BCC [Individu]" },
  P10: { priceValue: null, askPurpose: true, orderCategory: "Essay" },
  P3: { priceValue: 100000, orderCategory: "BMC" },
  P7: { priceValue: 50000, orderCategory: "LinkedIn" },
  P8: { priceValue: 75000, orderCategory: "CV Review" },
  P6: { priceValue: 75000, orderCategory: "LinkedIn" },
  P5: { priceValue: 100000, orderCategory: "Template" },
  P9: { priceValue: 19500, orderCategory: "Template" },
};

export function metaOf(id: string): ProductMeta {
  return productMeta[id] ?? { priceValue: null };
}

export type DeckPreview = {
  id: string;
  teamName: string;
  competition: string;
  /** Admin-uploaded thumbnail later; gradient placeholder when absent. */
  imageUrl?: string;
};

export const deckPreviews: DeckPreview[] = [
  { id: "D1", teamName: "Tim Aurora", competition: "BPC Nasional 2025" },
  { id: "D2", teamName: "Tim Nusantara", competition: "Business Case Competition UI" },
  { id: "D3", teamName: "Tim Cakrawala", competition: "BPC ITB 2025" },
  { id: "D4", teamName: "Tim Pelita", competition: "BCC UGM 2025" },
  { id: "D5", teamName: "Tim Samudra", competition: "National Business Plan 2025" },
  { id: "D6", teamName: "Tim Gemilang", competition: "BCC Binus 2025" },
];

// ——— People page (Master Prompt §4 — exact mentor team) ———

export type Person = {
  id: string;
  name: string;
  role: string;
  expertise: string[];
  /** Placeholder achievements — admin edits later. */
  achievements: string[];
  university: string;
  desc: { id: string; en: string };
  /** Admin-uploaded portrait later; initials avatar when absent. */
  photoUrl?: string;
};

export const people: Person[] = [
  {
    id: "M1",
    name: "Mayla Alifia Rahma",
    role: "CEO",
    expertise: ["BCC", "BPC", "BMC", "LinkedIn Review"],
    achievements: ["Juara 1 BPC Nasional (contoh)", "Finalis BCC (contoh)"],
    university: "Universitas (placeholder)",
    desc: {
      id: "Deskripsi singkat mentor — bisa diedit admin nanti.",
      en: "Short mentor description — editable by admin later.",
    },
  },
  {
    id: "M2",
    name: "Ade Umairah Talesy",
    role: "Co-Founder",
    expertise: ["BCC", "BPC", "BMC", "LinkedIn Review", "CV Review"],
    achievements: ["Juara 2 BCC Nasional (contoh)", "Top 10 BPC (contoh)"],
    university: "Universitas (placeholder)",
    desc: {
      id: "Deskripsi singkat mentor — bisa diedit admin nanti.",
      en: "Short mentor description — editable by admin later.",
    },
  },
  {
    id: "M3",
    name: "Josephine Christy Then",
    role: "CMO",
    expertise: ["BCC", "BPC", "BMC", "LinkedIn Review", "CV Review"],
    achievements: ["Finalis BPC Nasional (contoh)", "Juara 3 BCC (contoh)"],
    university: "Universitas (placeholder)",
    desc: {
      id: "Deskripsi singkat mentor — bisa diedit admin nanti.",
      en: "Short mentor description — editable by admin later.",
    },
  },
  {
    id: "M4",
    name: "Rasyad",
    role: "CTO",
    expertise: ["BCC"],
    achievements: ["Semifinalis BCC (contoh)"],
    university: "Universitas (placeholder)",
    desc: {
      id: "Deskripsi singkat mentor — bisa diedit admin nanti.",
      en: "Short mentor description — editable by admin later.",
    },
  },
  {
    id: "M5",
    name: "Rodo",
    role: "COO",
    expertise: ["BCC", "Essay"],
    achievements: ["Juara Essay Nasional (contoh)"],
    university: "Universitas (placeholder)",
    desc: {
      id: "Deskripsi singkat mentor — bisa diedit admin nanti.",
      en: "Short mentor description — editable by admin later.",
    },
  },
];

// ——— About Us (§5.4 — timeline, stats; placeholder copy & images) ———

export type TimelineItem = {
  id: string;
  period: string;
  title: { id: string; en: string };
  body: { id: string; en: string };
  /** When set, a gallery photo slot is woven into the timeline at this item. */
  imageCaption?: { id: string; en: string };
};

export const aboutTimeline: TimelineItem[] = [
  {
    id: "TL1",
    period: "2025 — Awal",
    title: { id: "Brilientia Career berdiri", en: "Brilientia Career is founded" },
    body: {
      id: "Berangkat dari pengalaman lomba para founder, Brilientia lahir untuk membantu lebih banyak siswa dan mahasiswa berprestasi. (Placeholder — edit via admin.)",
      en: "Born from the founders' own competition journeys, Brilientia was created to help more students achieve. (Placeholder — edit via admin.)",
    },
    imageCaption: { id: "Foto tim pertama (placeholder)", en: "First team photo (placeholder)" },
  },
  {
    id: "TL2",
    period: "2025 — Pertengahan",
    title: { id: "Batch mentoring pertama", en: "First mentoring batch" },
    body: {
      id: "Tim-tim pertama mulai dimentori untuk BPC dan BCC. (Placeholder — edit via admin.)",
      en: "The first teams begin BPC and BCC mentoring. (Placeholder — edit via admin.)",
    },
    imageCaption: { id: "Dokumentasi sesi mentoring (placeholder)", en: "Mentoring session photo (placeholder)" },
  },
  {
    id: "TL3",
    period: "2025 — Akhir",
    title: { id: "Prestasi pertama para Brilian", en: "First Brilian achievements" },
    body: {
      id: "Mentee Brilientia mulai membawa pulang gelar dari berbagai lomba. (Placeholder — edit via admin.)",
      en: "Brilientia mentees start winning titles across competitions. (Placeholder — edit via admin.)",
    },
    imageCaption: { id: "Perayaan kemenangan (placeholder)", en: "Celebration photo (placeholder)" },
  },
  {
    id: "TL4",
    period: "2026",
    title: { id: "Terus bertumbuh", en: "Growing further" },
    body: {
      id: "Layanan berkembang ke essay mentoring dan career prep (CV & LinkedIn). (Placeholder — edit via admin.)",
      en: "Services expand into essay mentoring and career prep (CV & LinkedIn). (Placeholder — edit via admin.)",
    },
  },
];

export const aboutStats: { value: string; label: { id: string; en: string } }[] = [
  { value: "30+", label: { id: "Brilian dimentori", en: "Brilians mentored" } },
  { value: "10+", label: { id: "Prestasi lomba", en: "Competition wins" } },
  { value: "5", label: { id: "Mentor berpengalaman", en: "Experienced mentors" } },
];

// ——— List Mentee (§5.5 — public transparency table) ———

export type MenteeStatus = "ONGOING" | "FINISHED";

export type MenteeRow = {
  id: string;
  name: string;
  category: string; // exact order categories from §3
  status: MenteeStatus;
  sessionsDone?: number;
  sessionsTotal?: number;
  /** Admin-uploaded small avatar later; initials when absent. */
  photoUrl?: string;
};

export const mentees: MenteeRow[] = [
  { id: "ME1", name: "Tim Aurora", category: "BPC [Team]", status: "ONGOING", sessionsDone: 2, sessionsTotal: 4 },
  { id: "ME2", name: "Tim Nusantara", category: "BCC [Team]", status: "ONGOING", sessionsDone: 1, sessionsTotal: 4 },
  { id: "ME3", name: "Salsabila Zahra", category: "CV Review", status: "FINISHED" },
  { id: "ME4", name: "Tim Cakrawala", category: "BPC [Team]", status: "FINISHED" },
  { id: "ME5", name: "Raka Pratama", category: "BCC [Individu]", status: "FINISHED" },
  { id: "ME6", name: "Tim Pelita", category: "BCC [Team]", status: "ONGOING", sessionsDone: 3, sessionsTotal: 4 },
  { id: "ME7", name: "Alya Ramadhani", category: "LinkedIn", status: "FINISHED" },
  { id: "ME8", name: "Dimas Aditya", category: "Essay", status: "ONGOING", sessionsDone: 1, sessionsTotal: 4 },
];

// ——— Wall of Appreciation (§5.6) ———

export type WallAchievement = "Winner" | "Finalist" | "Semifinalist" | "Top 10";

export type WallEntry = {
  id: string;
  teamName: string;
  achievement: WallAchievement;
  competition: string;
  /** Admin-uploaded team photo later; gradient placeholder when absent. */
  photoUrl?: string;
};

export const wallOfAppreciation: WallEntry[] = [
  { id: "W1", teamName: "Tim Aurora", achievement: "Winner", competition: "BPC Nasional 2025" },
  { id: "W2", teamName: "Tim Cakrawala", achievement: "Finalist", competition: "BPC ITB 2025" },
  { id: "W3", teamName: "Tim Nusantara", achievement: "Top 10", competition: "Business Case Competition UI" },
  { id: "W4", teamName: "Tim Samudra", achievement: "Semifinalist", competition: "National Business Plan 2025" },
  { id: "W5", teamName: "Tim Gemilang", achievement: "Finalist", competition: "BCC Binus 2025" },
  { id: "W6", teamName: "Tim Pelita", achievement: "Winner", competition: "BCC UGM 2025" },
];

export type Testimonial = {
  id: string;
  name: string;
  program: string;
  quote: string;
  rating: number; // 1–5
  /** Admin-uploaded photo later; initials avatar when absent. */
  photoUrl?: string;
};

export const testimonials: Testimonial[] = [
  {
    id: "T1",
    name: "Nadia Putri",
    program: "BPC [Team]",
    quote:
      "Mentornya sabar banget dan feedback-nya detail. Deck tim kami berubah total setelah tiga sesi.",
    rating: 5,
  },
  {
    id: "T2",
    name: "Raka Pratama",
    program: "BCC [Individu]",
    quote:
      "Latihan Q&A-nya bikin aku jauh lebih pede pas final. Worth it banget.",
    rating: 5,
  },
  {
    id: "T3",
    name: "Salsabila Zahra",
    program: "Review CV",
    quote:
      "CV aku langsung kelihatan lebih profesional. Penjelasannya gampang dipahami buat pemula.",
    rating: 5,
  },
  {
    id: "T4",
    name: "Dimas Aditya",
    program: "BPC [Team]",
    quote:
      "Framework yang diajarin bener-bener kepake. Kami jadi ngerti cara mikir juri.",
    rating: 4,
  },
  {
    id: "T5",
    name: "Alya Ramadhani",
    program: "LinkedIn",
    quote:
      "Profil LinkedIn aku sekarang jauh lebih rapi dan udah mulai dilirik recruiter.",
    rating: 5,
  },
];
