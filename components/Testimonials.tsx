"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import type { Testimonial } from "@/lib/seed";

function initialsOf(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function Stars({ rating }: { rating: number }) {
  return (
    <div
      className="flex justify-center gap-0.5"
      role="img"
      aria-label={`${rating} / 5`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <svg
          key={i}
          aria-hidden="true"
          viewBox="0 0 20 20"
          className={`h-5 w-5 ${i < rating ? "fill-champion-gold" : "fill-mist"}`}
        >
          <path d="M10 1.5l2.47 5.29 5.8.7-4.28 3.98 1.12 5.73L10 14.35l-5.11 2.85 1.12-5.73L1.73 7.5l5.8-.7L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials({
  testimonials,
}: {
  testimonials: Testimonial[];
}) {
  const { t } = useI18n();
  const [index, setIndex] = useState(0);

  if (testimonials.length === 0) return null;
  const current = testimonials[index % testimonials.length];

  const step = (dir: 1 | -1) =>
    setIndex((i) => (i + dir + testimonials.length) % testimonials.length);

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="text-center">
        <h2 className="font-heading text-3xl font-bold text-navy-ink sm:text-4xl">
          {t("testimonials.title")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-soft">
          {t("testimonials.subtitle")}
        </p>
      </div>

      <div className="relative mx-auto mt-10 max-w-2xl">
        <figure className="rounded-card bg-white px-6 py-10 text-center shadow-soft sm:px-12">
          {/* Circular photo — initials avatar until admin uploads a real photo */}
          {current.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={current.photoUrl}
              alt={current.name}
              className="mx-auto h-20 w-20 rounded-full border-4 border-ice-halo object-cover"
            />
          ) : (
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-4 border-ice-halo bg-brand-gradient font-heading text-xl font-bold text-white">
              {initialsOf(current.name)}
            </div>
          )}

          <blockquote className="mt-6 font-accent text-xl font-bold italic leading-relaxed text-navy-ink sm:text-2xl">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <figcaption className="mt-6">
            <p className="font-heading font-semibold">{current.name}</p>
            <p className="mt-0.5 text-sm text-slate-soft">{current.program}</p>
            <div className="mt-3">
              <Stars rating={current.rating} />
            </div>
          </figcaption>
        </figure>

        <div className="mt-6 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label="Previous testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-mist bg-white text-brilian-blue shadow-soft transition-colors hover:bg-ice-halo"
          >
            <svg aria-hidden="true" className="h-4 w-4 rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>

          <div className="flex gap-1.5" role="tablist" aria-label="Testimonials">
            {testimonials.map((item, i) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={item.name}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-brilian-blue" : "w-2 bg-mist hover:bg-slate-soft"
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => step(1)}
            aria-label="Next testimonial"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-mist bg-white text-brilian-blue shadow-soft transition-colors hover:bg-ice-halo"
          >
            <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
