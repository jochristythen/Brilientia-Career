"use client";

import { useI18n } from "@/lib/i18n";
import type { WallEntry, WallAchievement } from "@/lib/seed";

// Winner gets the gold "champion" treatment; other tiers stay in the blue family.
const badgeStyles: Record<WallAchievement, string> = {
  Winner: "bg-champion-gold text-navy-ink",
  Finalist: "bg-aqua-ribbon text-navy-ink",
  Semifinalist: "bg-ice-halo text-brilian-blue",
  "Top 10": "bg-ice-halo text-brilian-blue",
};

/** Champion figure on a podium — Brilientia's achievement icon. */
function PodiumIcon({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" className={className} fill="currentColor">
      {/* raised-arms figure */}
      <circle cx="24" cy="10" r="4" />
      <path d="M24 16c-1.7 0-3 1.3-3 3v7h6v-7c0-1.7-1.3-3-3-3z" />
      <path d="M17 12l4 4-1.8 1.8L15 14l2-2zM31 12l-4 4 1.8 1.8L33 14l-2-2z" />
      {/* podium */}
      <path d="M18 28h12v12H18zM6 34h10v6H6zM32 34h10v6H32z" />
    </svg>
  );
}

export default function WallGrid({ entries }: { entries: WallEntry[] }) {
  const { t } = useI18n();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <div className="text-center">
        <h1 className="font-heading text-3xl font-bold text-navy-ink sm:text-4xl">
          {t("wall.title")}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-soft">
          {t("wall.subtitle")}
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {entries.map((entry) => (
          <article
            key={entry.id}
            className="overflow-hidden rounded-card bg-white shadow-soft"
          >
            {/* Team photo slot — admin-uploaded later; branded placeholder until then */}
            {entry.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={entry.photoUrl}
                alt={entry.teamName}
                className="aspect-video w-full object-cover"
              />
            ) : (
              <div className="flex aspect-video w-full items-center justify-center bg-brand-gradient">
                <PodiumIcon className="h-16 w-16 text-white/70" />
              </div>
            )}

            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <h2 className="font-heading text-lg font-semibold">
                  {entry.teamName}
                </h2>
                <span
                  className={`badge-pill shrink-0 font-heading font-semibold ${
                    badgeStyles[entry.achievement] ?? "bg-ice-halo text-brilian-blue"
                  }`}
                >
                  {entry.achievement}
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-soft">{entry.competition}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
