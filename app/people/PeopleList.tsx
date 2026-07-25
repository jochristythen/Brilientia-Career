"use client";

import { useI18n } from "@/lib/i18n";
import type { Person } from "@/lib/seed";
import InitialsAvatar from "@/components/InitialsAvatar";

export default function PeopleList({ people }: { people: Person[] }) {
  const { lang, t } = useI18n();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
      <div className="text-center">
        <h1 className="font-heading text-3xl font-bold text-navy-ink sm:text-4xl">
          {t("people.title")}
        </h1>
        <p className="mx-auto mt-3 max-w-xl text-slate-soft">
          {t("people.subtitle")}
        </p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {people.map((person) => (
          <article
            key={person.id}
            className="overflow-hidden rounded-card bg-white shadow-soft"
          >
            {/* Large portrait slot — admin-uploaded later; branded placeholder until then */}
            {person.photoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={person.photoUrl}
                alt={person.name}
                className="aspect-[4/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[4/3] w-full items-center justify-center bg-brand-gradient">
                <InitialsAvatar
                  name={person.name}
                  sizeClass="h-24 w-24 text-3xl"
                />
              </div>
            )}

            <div className="p-5">
              <h2 className="font-heading text-lg font-semibold">{person.name}</h2>
              <p className="mt-0.5 font-heading text-sm font-semibold text-brilian-blue">
                {person.role}
              </p>
              <p className="mt-1 text-xs text-slate-soft">{person.university}</p>

              <p className="mt-3 text-sm leading-relaxed text-slate-soft">
                {person.desc[lang]}
              </p>

              <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-soft">
                {t("people.expertise")}
              </p>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {person.expertise.map((tag) => (
                  <span key={tag} className="badge-pill bg-ice-halo text-brilian-blue">
                    {tag}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-xs font-medium uppercase tracking-wide text-slate-soft">
                {t("people.achievements")}
              </p>
              <ul className="mt-1.5 space-y-1 text-sm text-navy-ink">
                {person.achievements.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      className="mt-0.5 h-4 w-4 shrink-0 fill-champion-gold"
                    >
                      <path d="M10 1.5l2.47 5.29 5.8.7-4.28 3.98 1.12 5.73L10 14.35l-5.11 2.85 1.12-5.73L1.73 7.5l5.8-.7L10 1.5z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
