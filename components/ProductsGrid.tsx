"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import type { Product, ProductGroup } from "@/lib/seed";

const groupOrder: ProductGroup[] = ["competition", "review", "template"];

function ProductCard({ product }: { product: Product }) {
  const { lang, t } = useI18n();

  return (
    <article className="flex flex-col overflow-hidden rounded-card bg-white shadow-soft transition-transform hover:-translate-y-1">
      {/* Image slot — branded gradient placeholder until admin uploads a real visual */}
      <div className="relative aspect-video w-full bg-brand-gradient">
        {product.imageUrl ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={product.imageUrl}
            alt={product.name}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-5xl drop-shadow" aria-hidden="true">
              {product.icon}
            </span>
          </div>
        )}
        {product.digital && (
          <span className="badge-pill absolute right-3 top-3 bg-aqua-ribbon text-navy-ink">
            {t("products.digital")}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-heading text-lg font-semibold leading-snug">
          {product.name}
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-soft">
          {product.desc[lang]}
        </p>
        <div className="mt-4 flex items-center justify-between gap-3">
          <span className="font-heading text-lg font-bold text-brilian-blue">
            {product.price[lang]}
          </span>
          <Link
            href={`/register/${product.id}`}
            className="btn-primary !px-5 !py-2 text-xs"
          >
            {t("products.choose")}
          </Link>
        </div>
      </div>
    </article>
  );
}

export default function ProductsGrid({ products }: { products: Product[] }) {
  const { t } = useI18n();

  return (
    <section id="products" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-20 lg:px-8">
      <div className="text-center">
        <h2 className="font-heading text-3xl font-bold text-navy-ink sm:text-4xl">
          {t("products.title")}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-slate-soft">
          {t("products.subtitle")}
        </p>
      </div>

      {groupOrder.map((group) => (
        <div key={group} className="mt-12">
          <h3 className="flex items-center gap-3 font-heading text-xl font-semibold text-brilian-blue">
            {t(`products.groups.${group}`)}
            <span className="h-px flex-1 bg-mist" aria-hidden="true" />
          </h3>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products
              .filter((p) => p.group === group)
              .map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
          </div>
        </div>
      ))}
    </section>
  );
}
