"use client";

import Image from "next/image";
import { useI18n } from "@/lib/i18n";

/** Low-opacity diagonal "Z-ribbon" motif from the logo, used as hero decoration. */
function RibbonMotif({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 600 400"
      fill="none"
      className={className}
    >
      <path
        d="M-40 300 L220 140 L120 140 L640 -180"
        stroke="url(#ribbon)"
        strokeWidth="72"
        strokeLinecap="round"
      />
      <defs>
        <linearGradient id="ribbon" x1="0" y1="400" x2="600" y2="0">
          <stop offset="0%" stopColor="#0858B0" />
          <stop offset="100%" stopColor="#1B74D4" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="relative overflow-hidden bg-aqua-ribbon">
      {/* Decorative ribbons */}
      <RibbonMotif className="pointer-events-none absolute -left-24 top-0 h-full w-[38rem] opacity-[0.07]" />
      <RibbonMotif className="pointer-events-none absolute -right-40 bottom-0 h-full w-[44rem] rotate-180 opacity-[0.05]" />

      <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-10 px-4 py-16 sm:px-6 md:flex-row md:gap-14 md:py-24 lg:px-8">
        <div className="max-w-2xl text-center md:text-left">
          <h1 className="font-heading text-4xl font-extrabold italic leading-tight text-brilian-blue sm:text-5xl lg:text-6xl">
            <span className="block">{t("hero.welcome")}</span>
            <span className="block">
              <span className="font-accent font-bold not-italic">
                <em>{t("hero.welcomeAccent")}</em>
              </span>
              <span aria-hidden="true">👋</span>
            </span>
            <span className="mt-3 block">
              <span className="inline-block -rotate-2 rounded-2xl bg-brilian-blue px-4 py-1.5 text-2xl font-bold text-butter-yellow shadow-soft [text-shadow:0_0_10px_rgba(242,201,76,0.55),0_0_24px_rgba(242,201,76,0.35)] sm:text-3xl lg:text-4xl">
                {t("hero.sub")}
              </span>
            </span>
          </h1>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start">
            <a href="#products" className="btn-primary w-full sm:w-auto">
              {t("hero.cta")}
            </a>
          </div>
        </div>

        <div className="relative shrink-0 md:ml-auto md:mr-8 lg:mr-16">
          <div className="absolute inset-0 -m-6 rounded-full bg-white/40 blur-2xl" />
          <Image
            src="/logo.png"
            alt="Logo Brilientia Career"
            width={280}
            height={280}
            priority
            className="relative h-48 w-48 rounded-full object-contain drop-shadow-xl sm:h-60 sm:w-60 lg:h-72 lg:w-72"
          />
        </div>
      </div>
    </section>
  );
}
