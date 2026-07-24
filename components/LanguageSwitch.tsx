"use client";

import { useI18n, type Lang } from "@/lib/i18n";

const options: Lang[] = ["id", "en"];

export default function LanguageSwitch() {
  const { lang, setLang } = useI18n();

  return (
    <div
      role="group"
      aria-label="Language"
      className="flex items-center rounded-full border border-mist bg-white p-0.5"
    >
      {options.map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => setLang(option)}
          aria-pressed={lang === option}
          className={`rounded-full px-2.5 py-1 font-heading text-xs font-semibold uppercase transition-colors ${
            lang === option
              ? "bg-brilian-blue text-white"
              : "text-slate-soft hover:text-brilian-blue"
          }`}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
