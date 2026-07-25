"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import LanguageSwitch from "@/components/LanguageSwitch";

const navLinks = [
  { key: "nav.home", href: "/" },
  { key: "nav.people", href: "/people" },
  { key: "nav.schedule", href: "/schedule" },
  { key: "nav.about", href: "/about" },
  { key: "nav.listMentee", href: "/mentees" },
  { key: "nav.wall", href: "/wall-of-appreciation" },
];

export default function Navbar() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const { count, hydrated } = useCart();
  const cartCount = hydrated ? count : 0;

  return (
    <header className="sticky top-0 z-50 border-b border-mist/60 bg-frost-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center gap-2.5">
          <Image
            src="/logo.png"
            alt="Brilientia Career"
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-contain"
            priority
          />
          <span className="font-heading text-lg font-bold text-brilian-blue">
            Brilientia
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="ml-6 hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="rounded-full px-3 py-2 text-sm font-medium text-navy-ink transition-colors hover:bg-ice-halo hover:text-brilian-blue"
              >
                {t(link.key)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2.5">
          <Link
            href="/cart"
            aria-label={t("nav.cart")}
            className="relative rounded-full p-2 text-navy-ink transition-colors hover:bg-ice-halo hover:text-brilian-blue"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.924-7.138a60.114 60.114 0 0 0-16.536-1.84M7.5 14.25 5.106 5.272M6 20.25a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Zm12.75 0a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
              />
            </svg>
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brilian-blue px-1 text-[10px] font-semibold text-white">
                {cartCount}
              </span>
            )}
          </Link>

          <div className="hidden sm:block">
            <LanguageSwitch />
          </div>

          <Link href="/login" className="btn-primary hidden !px-5 !py-2 sm:inline-flex">
            {t("nav.login")}
          </Link>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Menu"
            className="rounded-full p-2 text-navy-ink hover:bg-ice-halo lg:hidden"
          >
            <svg
              aria-hidden="true"
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.8}
            >
              {open ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="border-t border-mist/60 bg-frost-white px-4 pb-4 pt-2 lg:hidden">
          <ul className="flex flex-col">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-card-sm px-3 py-2.5 text-sm font-medium text-navy-ink hover:bg-ice-halo hover:text-brilian-blue"
                >
                  {t(link.key)}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-3 flex items-center gap-3 px-3 sm:hidden">
            <LanguageSwitch />
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="btn-primary flex-1 !py-2"
            >
              {t("nav.login")}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
