"use client";

import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";

const pageLinks = [
  { key: "nav.people", href: "/people" },
  { key: "nav.schedule", href: "/schedule" },
  { key: "nav.about", href: "/about" },
  { key: "nav.listMentee", href: "/mentees" },
  { key: "nav.wall", href: "/wall-of-appreciation" },
];

const socials = [
  {
    name: "Instagram",
    handle: "@brilientiacareer",
    href: "https://instagram.com/brilientiacareer",
  },
  {
    name: "LinkedIn",
    handle: "Brilientia Career",
    href: "https://www.linkedin.com/company/brilientia-career/posts/?feedView=all",
  },
  {
    name: "TikTok",
    handle: "@brilientiacareer",
    href: "https://www.tiktok.com/@brilientiacareer?_r=1&_t=ZS-98ISyhuGqAs",
  },
];

export default function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-deep-ocean text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <div className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Brilientia Career"
              width={36}
              height={36}
              className="h-9 w-9 rounded-full bg-white/10 object-contain"
            />
            <span className="font-heading text-lg font-bold">
              Brilientia Career
            </span>
          </div>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-aqua-ribbon/90">
            {t("footer.tagline")}
          </p>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-aqua-ribbon">
            {t("footer.links")}
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {pageLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-white/85 transition-colors hover:text-white"
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-aqua-ribbon">
            {t("footer.contact")}
          </h3>
          <ul className="mt-3 space-y-2 text-sm text-white/85">
            <li>
              <a href="tel:+6281234567890" className="hover:text-white">
                +62 812-3456-7890
              </a>
            </li>
            <li>
              <a href="mailto:hello@brilientia.com" className="hover:text-white">
                hello@brilientia.com
              </a>
            </li>
          </ul>
          <h3 className="mt-5 font-heading text-sm font-semibold uppercase tracking-wider text-aqua-ribbon">
            {t("footer.follow")}
          </h3>
          <ul className="mt-3 space-y-2 text-sm">
            {socials.map((s) => (
              <li key={s.name}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white/85 transition-colors hover:text-white"
                >
                  {s.name} · {s.handle}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-white/60 sm:px-6 lg:px-8">
          {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
