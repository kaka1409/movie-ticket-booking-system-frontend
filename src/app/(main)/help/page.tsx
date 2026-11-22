"use client";

import Link from "next/link";
import { Search, ArrowRight } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { FAQ_CATEGORIES_EN } from "@/content/faq/en";
import { FAQ_CATEGORIES_VN } from "@/content/faq/vn";
import StaticPage, { StaticPageCard } from "@/components/shared/StaticPage";
import FaqAccordion from "@/components/shared/FaqAccordion";
import { PRESS_SOFT_CLASS } from "@/libs/press";

/**
 * Help Center hub: search hand-off to `/faq`, category cards deep-linking to
 * filtered views, the popular-questions subset, quick navigation and the
 * contact CTA. The full corpus lives in `src/content/faq/` — this page only
 * surfaces pointers into it, so `/help` and `/faq` never duplicate content.
 */
export default function HelpPage() {
  const { locale, translate } = useLocale();
  const categories = locale === "vn" ? FAQ_CATEGORIES_VN : FAQ_CATEGORIES_EN;

  const popularItems = categories.flatMap((category) =>
    category.items.filter((item) => item.popular),
  );

  return (
    <StaticPage
      title={translate("help.title")}
      subtitle={translate("help.subtitle")}
      wide
      accentTitle
    >
      <form action="/faq" method="get" role="search">
        <div className="relative">
          <Search
            size={16}
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-(--color-text-muted)"
          />
          <input
            type="search"
            name="q"
            placeholder={translate("help.search_placeholder")}
            aria-label={translate("help.search_placeholder")}
            className="w-full rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-(--color-text-muted) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-gold)"
          />
        </div>
      </form>

      <div className="grid gap-3 sm:grid-cols-2">
        {categories.map((category) => (
          <Link
            key={category.id}
            href={`/faq?cat=${category.id}`}
            className={`group flex items-center justify-between gap-3 rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 transition-colors hover:border-(--color-gold)/40 ${PRESS_SOFT_CLASS}`}
          >
            <div>
              <p className="text-sm font-bold text-(--color-text-primary)">{category.title}</p>
              <p className="mt-0.5 text-xs text-(--color-text-muted)">
                {translate("help.question_count").replace("{count}", String(category.items.length))}
              </p>
            </div>
            <ArrowRight
              size={16}
              aria-hidden
              className="shrink-0 text-(--color-text-muted) transition-transform group-hover:translate-x-0.5 group-hover:text-(--color-gold)"
            />
          </Link>
        ))}
      </div>

      {popularItems.length > 0 && (
        <section>
          <h2 className="mb-3 text-base font-bold text-(--color-text-primary)">
            {translate("help.popular_title")}
          </h2>
          <FaqAccordion flatItems={popularItems} />
        </section>
      )}

      <StaticPageCard>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-(--color-text-primary)">
              {translate("help.contact_cta")}
            </h2>
            <p className="mt-1 text-sm text-(--color-text-secondary)">
              {translate("help.contact_cta_desc")}
            </p>
          </div>
          <Link
            href="/contact"
            className={`inline-flex shrink-0 items-center gap-2 rounded-(--radius-md) bg-(--color-gold) px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-(--color-gold-dark) ${PRESS_SOFT_CLASS}`}
          >
            {translate("help.contact_link")}
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
      </StaticPageCard>
    </StaticPage>
  );
}
