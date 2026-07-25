"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { useCart } from "@/lib/cart";
import { formatIDR } from "@/lib/format";

export default function CartPage() {
  const { t } = useI18n();
  const { items, subtotal, hasTBA, removeItem, hydrated } = useCart();
  const [referral, setReferral] = useState("");

  // Wait for localStorage before rendering, so we don't flash an empty cart.
  if (!hydrated) {
    return <div className="mx-auto max-w-3xl px-4 py-24" aria-busy="true" />;
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="font-heading text-2xl font-bold text-navy-ink sm:text-3xl">
        {t("cart.title")}
      </h1>

      {items.length === 0 ? (
        <div className="mt-10 rounded-card bg-white p-10 text-center shadow-soft">
          <p className="text-slate-soft">{t("cart.empty")}</p>
          <Link href="/#products" className="btn-primary mt-6">
            {t("cart.emptyCta")}
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
          <ul className="space-y-4">
            {items.map((item) => (
              <li key={item.id} className="rounded-card bg-white p-5 shadow-soft">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-heading font-semibold text-navy-ink">
                      {item.productName}
                    </h2>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="badge-pill bg-ice-halo text-brilian-blue">
                        {item.category}
                      </span>
                      {item.mode === "team" && item.teamSize && (
                        <span className="badge-pill bg-aqua-ribbon text-navy-ink">
                          {t("cart.team")} · {item.teamSize} {t("cart.people")}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeItem(item.id)}
                    className="shrink-0 text-xs font-medium text-status-rejected-fg hover:underline"
                  >
                    {t("cart.remove")}
                  </button>
                </div>
                <div className="mt-3 text-right font-heading font-bold text-brilian-blue">
                  {item.lineTotal != null
                    ? formatIDR(item.lineTotal)
                    : t("cart.priceTBA")}
                </div>
              </li>
            ))}
          </ul>

          <aside className="h-fit rounded-card bg-white p-5 shadow-soft">
            <label className="field-label">{t("cart.referralLabel")}</label>
            <div className="flex gap-2">
              <input
                className="field-input"
                value={referral}
                onChange={(e) => setReferral(e.target.value)}
                placeholder={t("cart.referralPlaceholder")}
              />
              <button type="button" className="btn-outline shrink-0">
                {t("cart.referralApply")}
              </button>
            </div>
            <p className="mt-2 text-xs text-slate-soft">{t("cart.referralNote")}</p>

            <div className="mt-5 border-t border-mist pt-4">
              <div className="flex items-center justify-between">
                <span className="font-heading font-semibold text-navy-ink">
                  {t("cart.subtotal")}
                </span>
                <span className="font-heading text-lg font-bold text-brilian-blue">
                  {formatIDR(subtotal)}
                </span>
              </div>
              {hasTBA && (
                <p className="mt-1 text-xs text-slate-soft">{t("cart.tbaNote")}</p>
              )}
            </div>

            <button
              type="button"
              disabled
              className="btn-primary mt-5 w-full disabled:cursor-not-allowed disabled:opacity-60"
            >
              {t("cart.checkout")}
            </button>
            <p className="mt-2 text-center text-xs text-slate-soft">
              {t("cart.checkoutNote")}
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
