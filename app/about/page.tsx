import { getAboutTimeline, getAboutStats } from "@/lib/data";
import AboutContent from "./AboutContent";

export default async function AboutPage() {
  const [timeline, stats] = await Promise.all([
    getAboutTimeline(),
    getAboutStats(),
  ]);
  return <AboutContent timeline={timeline} stats={stats} />;
}
