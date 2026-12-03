"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import enMessages from "@/locales/en.json";
import vnMessages from "@/locales/vn.json";
import PolicyText from "@/components/shared/legal/PolicyText";
import LegalBackdrop from "@/components/shared/legal/LegalBackdrop";
import LegalToc from "@/components/shared/legal/LegalToc";
import RefundHeroArt from "./components/RefundHeroArt";
import { PRESS_SOFT_CLASS } from "@/libs/press";

const BODY_CLASS = "text-[15px] leading-7 text-(--color-text-primary)";

const RELATED_LINKS = [
  { href: "/help", titleKey: "help", descKey: "help_desc" },
  { href: "/faq", titleKey: "faq", descKey: "faq_desc" },
  { href: "/contact", titleKey: "contact", descKey: "contact_desc" },
] as const;

/**
 * Refund/cancellation policy in the shared legal-document layout (backdrop,
 * scroll-spy TOC, gold-bar sections). Sections keep their `#section-N`
 * anchors so `/refund-policy#section-3` deep links still resolve; content and
 * dates live in the locale files.
 */
export default function RefundPolicyPage() {
  const { locale, translate } = useLocale();
  const messages = locale === "vn" ? vnMessages : enMessages;
  const policy = messages.refund_policy;

  const tocSections = [
    { id: "how-it-works", title: policy.meta.how_it_works, paragraphs: [] },
    ...policy.sections.map((section, index) => ({
      id: `section-${index}`,
      title: section.title,
      paragraphs: [],
    })),
  ];

  return (
    <main className="relative mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <LegalBackdrop />
      <div className="relative lg:flex lg:gap-14">
        <LegalToc sections={tocSections} label={translate("legal.on_this_page")} />

        <article className="relative min-w-0 flex-1 lg:max-w-[720px]">
          <header>
            <h1 className="flex items-center gap-2.5 text-3xl font-bold text-(--color-text-primary)">
              <span
                aria-hidden
                className="inline-block h-7 w-1 shrink-0 rounded-sm bg-(--color-gold)"
              />
              {policy.title}
            </h1>
            <p className="mt-3 text-xs text-(--color-text-muted)">
              {policy.meta.effective_date} · {translate("legal.updated")} {policy.meta.updated_date}{" "}
              · v{policy.meta.version}
            </p>
          </header>

          <div className="mt-6">
            <RefundHeroArt />
          </div>

          <PolicyText text={policy.intro} className={`mt-6 ${BODY_CLASS}`} />

          <section id="how-it-works" className="mt-10 scroll-mt-24">
            <h2 className="flex items-center gap-2.5 text-xl font-bold text-(--color-text-primary)">
              <span
                aria-hidden
                className="inline-block h-5 w-1 shrink-0 rounded-sm bg-(--color-gold)"
              />
              {policy.meta.how_it_works}
            </h2>
            <ol className="mt-4 space-y-4">
              {policy.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-(--color-gold)/15 text-xs font-bold text-(--color-gold-light)">
                    {index + 1}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-(--color-text-primary)">
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-sm leading-6 text-(--color-text-secondary)">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {policy.sections.map((section, index) => (
            <section key={section.title} id={`section-${index}`} className="mt-10 scroll-mt-24">
              <h2 className="flex items-center gap-2.5 text-xl font-bold text-(--color-text-primary)">
                <span
                  aria-hidden
                  className="inline-block h-5 w-1 shrink-0 rounded-sm bg-(--color-gold)"
                />
                {section.title}
              </h2>
              <PolicyText text={section.body} className={`mt-3 ${BODY_CLASS}`} />
            </section>
          ))}

          <p className="mt-8 text-xs leading-5 text-(--color-text-muted)">{policy.note}</p>

          <section className="mt-12">
            <h2 className="flex items-center gap-2.5 text-xl font-bold text-(--color-text-primary)">
              <span
                aria-hidden
                className="inline-block h-5 w-1 shrink-0 rounded-sm bg-(--color-gold)"
              />
              {policy.meta.related}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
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
                  <span className="text-xs text-(--color-text-muted)">
                    {policy.related[descKey]}
                  </span>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
