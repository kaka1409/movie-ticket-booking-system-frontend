"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import enMessages from "@/locales/en.json";
import vnMessages from "@/locales/vn.json";
import StaticPage, { StaticPageCard, StaticPageText } from "@/components/shared/StaticPage";
import { PRESS_SOFT_CLASS } from "@/libs/press";

const RELATED_LINKS = [
  { href: "/help", titleKey: "help", descKey: "help_desc" },
  { href: "/faq", titleKey: "faq", descKey: "faq_desc" },
  { href: "/contact", titleKey: "contact", descKey: "contact_desc" },
] as const;

/**
 * Refund/cancellation policy. Sections carry stable `#section-N` anchors so
 * the table of contents and external deep links (`/refund-policy#section-3`)
 * always resolve; content and dates live in the locale files.
 */
export default function RefundPolicyPage() {
  const { locale } = useLocale();
  const messages = locale === "vn" ? vnMessages : enMessages;
  const policy = messages.refund_policy;

  return (
    <StaticPage title={policy.title} note={policy.note} wide accentTitle>
      <StaticPageCard>
        <StaticPageText>{policy.intro}</StaticPageText>
        <p className="text-xs text-(--color-text-muted)">
          {policy.meta.effective_date} · {policy.meta.updated_date} · v{policy.meta.version}
        </p>
      </StaticPageCard>

      <StaticPageCard title={policy.meta.how_it_works}>
        <ol className="space-y-4">
          {policy.steps.map((step, index) => (
            <li key={step.title} className="flex gap-4">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-(--color-gold)/15 text-xs font-bold text-(--color-gold-light)">
                {index + 1}
              </span>
              <div>
                <p className="text-sm font-semibold text-(--color-text-primary)">{step.title}</p>
                <p className="mt-0.5 text-sm leading-6 text-(--color-text-secondary)">
                  {step.body}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </StaticPageCard>

      <nav
        aria-label={policy.meta.on_this_page}
        className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-6"
      >
        <h2 className="text-base font-bold text-(--color-text-primary)">
          {policy.meta.on_this_page}
        </h2>
        <ul className="mt-3 flex flex-col gap-2">
          {policy.sections.map((section, index) => (
            <li key={section.title}>
              <a
                href={`#section-${index}`}
                className={`inline-block text-sm text-(--color-gold-light) underline-offset-2 hover:underline ${PRESS_SOFT_CLASS}`}
              >
                {section.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {policy.sections.map((section, index) => (
        <StaticPageCard key={section.title} title={section.title}>
          <div id={`section-${index}`} className="scroll-mt-24">
            <StaticPageText>{section.body}</StaticPageText>
          </div>
        </StaticPageCard>
      ))}

      <section>
        <h2 className="mb-3 text-base font-bold text-(--color-text-primary)">
          {policy.meta.related}
        </h2>
        <div className="grid gap-3 sm:grid-cols-3">
          {RELATED_LINKS.map(({ href, titleKey, descKey }) => (
            <Link
              key={href}
              href={href}
              className={`group flex flex-col gap-1 rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 transition-colors hover:border-(--color-gold)/40 ${PRESS_SOFT_CLASS}`}
            >
              <span className="flex items-center justify-between text-sm font-bold text-(--color-text-primary)">
                {policy.related[titleKey]}
                <ArrowRight
                  size={14}
                  aria-hidden
                  className="text-(--color-text-muted) transition-transform group-hover:translate-x-0.5 group-hover:text-(--color-gold)"
                />
              </span>
              <span className="text-xs text-(--color-text-muted)">{policy.related[descKey]}</span>
            </Link>
          ))}
        </div>
      </section>
    </StaticPage>
  );
}
