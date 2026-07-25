// Server-side data access. Reads public content from Supabase (anon key + RLS).
// Falls back to [] on any error so public pages render gracefully.
import { createClient } from "@/lib/supabase/server";
import type {
  Product,
  DeckPreview,
  Testimonial,
  Person,
  TimelineItem,
  MenteeRow,
  MenteeStatus,
  WallEntry,
  WallAchievement,
  ProductGroup,
} from "@/lib/seed";

export type AboutStat = { value: string; label: { id: string; en: string } };
type Bilingual = { id: string; en: string };

function hasEnv() {
  return (
    !!process.env.NEXT_PUBLIC_SUPABASE_URL &&
    !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function getProducts(): Promise<Product[]> {
  if (!hasEnv()) return [];
  const supabase = createClient();
  const { data, error } = await supabase
    .from("products")
    .select("*")
    .eq("active", true)
    .order("sort_order");
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    name: r.name,
    group: r.group as ProductGroup,
    desc: (r.description ?? { id: "", en: "" }) as Bilingual,
    price: (r.price_label ?? { id: "", en: "" }) as Bilingual,
    digital: r.digital ?? false,
    imageUrl: r.image_url ?? undefined,
    icon: r.icon ?? "",
  }));
}

export async function getDeckPreviews(): Promise<DeckPreview[]> {
  if (!hasEnv()) return [];
  const supabase = createClient();
  const { data, error } = await supabase
    .from("deck_previews")
    .select("id,team_name,competition,image_url")
    .order("sort_order");
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    teamName: r.team_name,
    competition: r.competition,
    imageUrl: r.image_url ?? undefined,
  }));
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!hasEnv()) return [];
  const supabase = createClient();
  const { data, error } = await supabase
    .from("testimonials")
    .select("id,name,program,quote,rating,photo_url")
    .order("sort_order");
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    name: r.name,
    program: r.program,
    quote: r.quote,
    rating: r.rating,
    photoUrl: r.photo_url ?? undefined,
  }));
}

export async function getMentors(): Promise<Person[]> {
  if (!hasEnv()) return [];
  const supabase = createClient();
  const { data, error } = await supabase
    .from("mentors")
    .select("id,name,role,expertise,achievements,university,description,photo_url")
    .order("sort_order");
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    name: r.name,
    role: r.role ?? "",
    expertise: (r.expertise ?? []) as string[],
    achievements: (r.achievements ?? []) as string[],
    university: r.university ?? "",
    desc: (r.description ?? { id: "", en: "" }) as Bilingual,
    photoUrl: r.photo_url ?? undefined,
  }));
}

export async function getAboutTimeline(): Promise<TimelineItem[]> {
  if (!hasEnv()) return [];
  const supabase = createClient();
  const { data, error } = await supabase
    .from("about_timeline")
    .select("id,period,title,body,image_caption")
    .order("sort_order");
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    period: r.period,
    title: (r.title ?? { id: "", en: "" }) as Bilingual,
    body: (r.body ?? { id: "", en: "" }) as Bilingual,
    imageCaption: (r.image_caption ?? undefined) as Bilingual | undefined,
  }));
}

export async function getAboutStats(): Promise<AboutStat[]> {
  if (!hasEnv()) return [];
  const supabase = createClient();
  const { data, error } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "about_stats")
    .maybeSingle();
  if (error || !data) return [];
  return (data.value ?? []) as AboutStat[];
}

export async function getMentees(): Promise<MenteeRow[]> {
  if (!hasEnv()) return [];
  const supabase = createClient();
  const { data, error } = await supabase
    .from("public_mentees")
    .select("id,name,category,status,sessions_done,sessions_total,photo_url")
    .order("created_at");
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    name: r.name,
    category: r.category,
    status: r.status as MenteeStatus,
    sessionsDone: r.sessions_done ?? undefined,
    sessionsTotal: r.sessions_total ?? undefined,
    photoUrl: r.photo_url ?? undefined,
  }));
}

export async function getWallOfAppreciation(): Promise<WallEntry[]> {
  if (!hasEnv()) return [];
  const supabase = createClient();
  const { data, error } = await supabase
    .from("wall_of_appreciation")
    .select("id,team_name,achievement,competition,photo_url")
    .order("sort_order");
  if (error || !data) return [];
  return data.map((r) => ({
    id: r.id,
    teamName: r.team_name,
    achievement: r.achievement as WallAchievement,
    competition: r.competition,
    photoUrl: r.photo_url ?? undefined,
  }));
}
