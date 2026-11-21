"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import enMessages from "@/locales/en.json";
import vnMessages from "@/locales/vn.json";
import StaticPage, { StaticPageCard } from "@/components/shared/StaticPage";
import FaqAccordion from "./components/FaqAccordion";
import { PRESS_SOFT_CLASS } from "@/libs/press";

/**
 * Public Help Center: categorized FAQ plus a contact CTA. Content comes from
 * the locale files; the accordion is the only interactive piece, so the page
 * stays a single responsive column on both device trees.
 */
export default function HelpPage() {
  const { locale } = useLocale();
  const messages = locale === "vn" ? vnMessages : enMessages;
  const help = messages.help;

  return (
    <StaticPage title={help.title} subtitle={help.subtitle}>
      <FaqAccordion categories={help.categories} />

      <StaticPageCard>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-base font-bold text-(--color-text-primary)">{help.contact_cta}</h2>
            <p className="mt-1 text-sm text-(--color-text-secondary)">{help.contact_cta_desc}</p>
          </div>
          <Link
            href="/contact"
            className={`inline-flex shrink-0 items-center gap-2 rounded-(--radius-md) bg-(--color-gold) px-5 py-2.5 text-sm font-bold text-black transition-colors hover:bg-(--color-gold-dark) ${PRESS_SOFT_CLASS}`}
          >
            {help.contact_link}
            <ArrowRight size={15} aria-hidden />
          </Link>
        </div>
      </StaticPageCard>
    </StaticPage>
  );
}
