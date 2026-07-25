"use client";

import { useI18n } from "@/lib/i18n";
import type { TimelineItem } from "@/lib/seed";
import type { AboutStat } from "@/lib/data";

export default function AboutContent({
  timeline,
  stats,
}: {
  timeline: TimelineItem[];
  stats: AboutStat[];
}) {
  const { lang, t } = useI18n();

  return (
    <div>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="text-center">
          <h1 className="font-heading text-3xl font-bold text-navy-ink sm:text-4xl">
            {t("about.title")}
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-slate-soft">
            {t("about.subtitle")}
          </p>
        </div>

        {/* Stats */}
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-4">
          {stats.map((stat) => (
            <div
              key={stat.label.en}
              className="rounded-card bg-white p-5 text-center shadow-soft"
            >
              <p className="font-heading text-3xl font-extrabold text-brilian-blue">
                {stat.value}
              </p>
              <p className="mt-1 text-xs text-slate-soft sm:text-sm">
                {stat.label[lang]}
              </p>
            </div>
          ))}
        </div>

        {/* Mission + hashtag meaning */}
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 md:grid-cols-2">
          <div className="rounded-card bg-white p-7 shadow-soft">
            <h2 className="font-heading text-xl font-bold text-navy-ink">
              {t("about.missionTitle")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-soft">
              {t("about.missionBody")}
            </p>
          </div>
          <div className="rounded-card bg-deep-ocean p-7 shadow-soft">
            <h2 className="font-heading text-xl font-bold text-white">
              {t("about.hashtagTitle")}{" "}
              <span className="text-brilliant-lime">#JadiBrilliant</span>?
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-white/85">
              {t("about.hashtagBody")}
            </p>
          </div>
        </div>
      </div>

      {/* Timeline with gallery photos woven in */}
      <div className="bg-ice-halo py-14 md:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-center font-heading text-2xl font-bold text-navy-ink sm:text-3xl">
            {t("about.timelineTitle")}
          </h2>

          <ol className="relative mt-10 space-y-10 border-l-2 border-mist pl-6 sm:pl-8">
            {timeline.map((item) => (
              <li key={item.id} className="relative">
                <span
                  aria-hidden="true"
                  className="absolute -left-[31px] top-1 h-4 w-4 rounded-full border-4 border-ice-halo bg-brilian-blue sm:-left-[39px]"
                />
                <p className="font-heading text-sm font-semibold text-brilian-blue">
                  {item.period}
                </p>
                <h3 className="mt-1 font-heading text-lg font-semibold text-navy-ink">
                  {item.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-soft">
                  {item.body[lang]}
                </p>

                {item.imageCaption && (
                  <figure className="mt-4 overflow-hidden rounded-card bg-white shadow-soft">
                    {/* Gallery photo slot — admin upload with caption later */}
                    <div className="flex aspect-video items-center justify-center bg-brand-gradient">
                      <span className="px-6 text-center font-heading text-sm font-semibold text-white/80">
                        {t("about.galleryPlaceholder")}
                      </span>
                    </div>
                    <figcaption className="px-4 py-3 text-xs text-slate-soft">
                      {item.imageCaption[lang]}
                    </figcaption>
                  </figure>
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
