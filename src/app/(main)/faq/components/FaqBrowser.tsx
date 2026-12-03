"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowRight, SearchX } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { FAQ_CATEGORIES_EN } from "@/content/faq/en";
import { FAQ_CATEGORIES_VN } from "@/content/faq/vn";
import type { FaqCategory, FaqItem } from "@/content/faq/types";
import { StaticPageCard } from "@/components/shared/StaticPage";
import FaqAccordion from "@/components/shared/FaqAccordion";
import LegalBackdrop from "@/components/shared/legal/LegalBackdrop";
import { PRESS_SOFT_CLASS } from "@/libs/press";

const ALL = "all";

/**
 * Searchable, filterable FAQ browser. Filtering is client-side over the
 * localized corpus (~26 items) — no fetch, no debounce needed. Deep links
 * arrive as props from the server page (`?q=`, `?cat=`).
 */
export default function FaqBrowser({
  initialQuery,
  initialCategory,
}: {
  initialQuery: string;
  initialCategory: string;
}) {
  const { locale, translate } = useLocale();
  const categories: FaqCategory[] = locale === "vn" ? FAQ_CATEGORIES_VN : FAQ_CATEGORIES_EN;

  const validCategoryIds = useMemo(
    () => new Set(categories.map((category) => category.id)),
    [categories],
  );
  const [query, setQuery] = useState(initialQuery);
  const [activeCategory, setActiveCategory] = useState(() =>
    validCategoryIds.has(initialCategory) ? initialCategory : ALL,
  );

  const normalizedQuery = query.trim().toLowerCase();

  const { popularItems, visibleCategories, flatResults } = useMemo(() => {
    const popular = categories.flatMap((category) => category.items.filter((item) => item.popular));

    const inCategory =
      activeCategory === ALL
        ? categories
        : categories.filter((category) => category.id === activeCategory);

    if (!normalizedQuery) {
      // Popular items render in their own block on the unfiltered view —
      // strip them from the grouped list so no FAQ id appears twice in the DOM.
      const grouped =
        activeCategory === ALL
          ? inCategory.map((category) => ({
              ...category,
              items: category.items.filter((item) => !item.popular),
            }))
          : inCategory;
      return {
        popularItems: popular,
        visibleCategories: grouped,
        flatResults: null as FaqItem[] | null,
      };
    }

    const matched = inCategory.flatMap((category) =>
      category.items.filter(
        (item) =>
          item.q.toLowerCase().includes(normalizedQuery) ||
          item.a.toLowerCase().includes(normalizedQuery),
      ),
    );
    return { popularItems: [], visibleCategories: [], flatResults: matched };
  }, [categories, activeCategory, normalizedQuery]);

  const hasResults = flatResults ? flatResults.length > 0 : visibleCategories.length > 0;
  const showPopular = !normalizedQuery && activeCategory === ALL && popularItems.length > 0;

  return (
    <main className="relative mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <LegalBackdrop />
      <article className="relative mx-auto w-full max-w-[720px]">
        <header>
          <h1 className="flex items-center gap-2.5 text-3xl font-bold text-(--color-text-primary)">
            <span
              aria-hidden
              className="inline-block h-7 w-1 shrink-0 rounded-sm bg-(--color-gold)"
            />
            {translate("faq.title")}
          </h1>
          <p className="mt-3 text-sm leading-6 text-(--color-text-secondary)">
            {translate("faq.subtitle")}
          </p>
        </header>

        <div className="relative mt-8">
          <Search
            size={16}
            aria-hidden
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-(--color-text-muted)"
          />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder={translate("faq.search_placeholder")}
            aria-label={translate("faq.search_placeholder")}
            className="w-full rounded-(--radius-lg) border border-(--color-border) bg-(--color-surface) py-3 pl-11 pr-4 text-sm text-white outline-none placeholder:text-(--color-text-muted) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-gold)"
          />
        </div>

        <div
          className="mt-4 flex flex-wrap gap-2"
          role="group"
          aria-label={translate("faq.filter_label")}
        >
          {[ALL, ...categories.map((category) => category.id)].map((id) => {
            const label =
              id === ALL
                ? translate("faq.all_categories")
                : (categories.find((category) => category.id === id)?.title ?? id);
            const isActive = activeCategory === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveCategory(id)}
                aria-pressed={isActive}
                className={`cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${PRESS_SOFT_CLASS} ${
                  isActive
                    ? "border-(--color-gold) bg-(--color-gold)/15 text-(--color-gold-light)"
                    : "border-(--color-border) bg-(--color-surface) text-(--color-text-muted) hover:border-(--color-gold)/40 hover:text-(--color-text-primary)"
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        {showPopular && (
          <section className="mt-8">
            <h2 className="mb-3 text-base font-bold text-(--color-text-primary)">
              {translate("faq.popular_title")}
            </h2>
            <FaqAccordion flatItems={popularItems} />
          </section>
        )}

        <div className="mt-8">
          {hasResults ? (
            <FaqAccordion categories={visibleCategories} flatItems={flatResults ?? undefined} />
          ) : (
            <StaticPageCard>
              <div className="flex flex-col items-center gap-3 py-6 text-center">
                <SearchX size={28} className="text-(--color-border-strong)" aria-hidden />
                <p className="text-sm font-semibold text-(--color-text-primary)">
                  {translate("faq.no_results")}
                </p>
                <p className="text-xs text-(--color-text-muted)">
                  {translate("faq.no_results_desc")}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveCategory(ALL);
                  }}
                  className={`mt-1 cursor-pointer text-xs font-bold text-(--color-gold) underline underline-offset-2 ${PRESS_SOFT_CLASS}`}
                >
                  {translate("faq.clear_search")}
                </button>
              </div>
            </StaticPageCard>
          )}
        </div>

        <div className="mt-8">
          <StaticPageCard>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-bold text-(--color-text-primary)">
                  {translate("faq.contact_cta")}
                </h2>
                <p className="mt-1 text-sm text-(--color-text-secondary)">
                  {translate("faq.contact_cta_desc")}
                </p>
              </div>
              <Link
                href="/contact"
                className={`inline-flex shrink-0 items-center gap-2 rounded-(--radius-md) bg-(--color-gold) px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-(--color-gold-dark) ${PRESS_SOFT_CLASS}`}
              >
                {translate("faq.contact_link")}
                <ArrowRight size={15} aria-hidden />
              </Link>
            </div>
          </StaticPageCard>
        </div>
      </article>
    </main>
  );
}
