"use client";

import { useRef } from "react";
import { useI18n } from "@/lib/i18n";
import type { DeckPreview } from "@/lib/seed";

function ArrowButton({
  direction,
  onClick,
}: {
  direction: "prev" | "next";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={direction === "prev" ? "Previous" : "Next"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-mist bg-white text-brilian-blue shadow-soft transition-colors hover:bg-ice-halo"
    >
      <svg
        aria-hidden="true"
        className={`h-4 w-4 ${direction === "prev" ? "rotate-180" : ""}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
      </svg>
    </button>
  );
}

export default function DecksSlider({ decks }: { decks: DeckPreview[] }) {
  const { t } = useI18n();
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollByCards = (dir: 1 | -1) => {
    trackRef.current?.scrollBy({ left: dir * 320, behavior: "smooth" });
  };

  return (
    <section className="bg-ice-halo py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="font-heading text-3xl font-bold text-navy-ink sm:text-4xl">
              {t("decks.title")}
            </h2>
            <p className="mt-3 max-w-xl text-slate-soft">{t("decks.subtitle")}</p>
          </div>
          <div className="hidden gap-2 sm:flex">
            <ArrowButton direction="prev" onClick={() => scrollByCards(-1)} />
            <ArrowButton direction="next" onClick={() => scrollByCards(1)} />
          </div>
        </div>

        <div
          ref={trackRef}
          className="-mx-4 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto px-4 pb-4 sm:mx-0 sm:px-0"
        >
          {decks.map((deck) => (
            <figure
              key={deck.id}
              className="w-72 shrink-0 snap-start overflow-hidden rounded-card bg-white shadow-soft"
            >
              {/* Thumbnail slot — gradient placeholder until admin uploads deck previews */}
              <div className="flex aspect-video items-center justify-center bg-brand-gradient px-6 text-center">
                <span className="font-heading text-lg font-bold italic text-white drop-shadow">
                  {deck.teamName}
                </span>
              </div>
              <figcaption className="p-4">
                <p className="font-heading text-sm font-semibold">{deck.teamName}</p>
                <p className="mt-0.5 text-xs text-slate-soft">{deck.competition}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
