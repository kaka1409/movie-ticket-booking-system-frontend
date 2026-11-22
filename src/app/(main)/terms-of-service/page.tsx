"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import PolicyText, { policyNodes } from "@/components/shared/legal/PolicyText";
import LegalBackdrop from "@/components/shared/legal/LegalBackdrop";
import LegalToc from "@/components/shared/legal/LegalToc";
import TermsHeroArt from "./components/TermsHeroArt";
import { TERMS_OF_SERVICE_EN } from "@/content/legal/en/terms";
import { TERMS_OF_SERVICE_VN } from "@/content/legal/vn/terms";
import { PRESS_SOFT_CLASS } from "@/libs/press";

const BODY_CLASS = "text-[15px] leading-7 text-(--color-text-primary)";

export default function TermsOfServicePage() {
  const { locale, translate } = useLocale();
  const document = locale === "vn" ? TERMS_OF_SERVICE_VN : TERMS_OF_SERVICE_EN;

  const relatedLinks = [
    {
      href: "/privacy-policy",
      title: translate("legal.privacy"),
      description: translate("legal.privacy_desc"),
    },
    {
      href: "/refund-policy",
      title: translate("legal.refund"),
      description: translate("legal.refund_desc"),
    },
    {
      href: "/contact",
      title: translate("legal.contact"),
      description: translate("legal.help_desc"),
    },
  ];

  return (
    <main className="relative mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <LegalBackdrop />
      <div className="relative lg:flex lg:gap-14">
        <LegalToc sections={document.sections} label={translate("legal.on_this_page")} />

        <article className="relative min-w-0 flex-1 lg:max-w-[720px]">
          <header>
            <h1 className="flex items-center gap-2.5 text-3xl font-bold text-(--color-text-primary)">
              <span
                aria-hidden
                className="inline-block h-7 w-1 shrink-0 rounded-sm bg-(--color-gold)"
              />
              {document.title}
            </h1>
            <p className="mt-3 text-xs text-(--color-text-muted)">
              {document.effectiveDate} · {translate("legal.updated")} {document.updatedDate} · v
              {document.version}
            </p>
          </header>

          <div className="mt-6">
            <TermsHeroArt />
          </div>

          <PolicyText text={document.intro} className={`mt-6 ${BODY_CLASS}`} />

          {document.sections.map((section) => (
            <section key={section.id} id={section.id} className="mt-10 scroll-mt-24">
              <h2 className="flex items-center gap-2.5 text-xl font-bold text-(--color-text-primary)">
                <span
                  aria-hidden
                  className="inline-block h-5 w-1 shrink-0 rounded-sm bg-(--color-gold)"
                />
                {section.title}
              </h2>
              <div className="mt-3 space-y-4">
                {section.paragraphs.map((paragraph) => (
                  <PolicyText
                    key={paragraph.slice(0, 40)}
                    text={paragraph}
                    className={BODY_CLASS}
                  />
                ))}
                {section.items && (
                  <ul className="space-y-2.5">
                    {section.items.map((item) => (
                      <li key={item.slice(0, 40)} className="flex gap-3">
                        <span
                          aria-hidden
                          className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-(--color-gold)"
                        />
                        <p className={`flex-1 ${BODY_CLASS}`}>{policyNodes(item)}</p>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </section>
          ))}

          <section className="mt-12">
            <h2 className="flex items-center gap-2.5 text-xl font-bold text-(--color-text-primary)">
              <span
                aria-hidden
                className="inline-block h-5 w-1 shrink-0 rounded-sm bg-(--color-gold)"
              />
              {translate("legal.related_pages")}
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">
              {relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`group flex flex-col gap-1 rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 transition-colors hover:border-(--color-gold)/40 ${PRESS_SOFT_CLASS}`}
                >
                  <span className="flex items-center justify-between text-sm font-bold text-(--color-text-primary)">
                    {link.title}
                    <ArrowRight
                      size={14}
                      aria-hidden
                      className="text-(--color-text-muted) transition-transform group-hover:translate-x-0.5 group-hover:text-(--color-gold)"
                    />
                  </span>
                  <span className="text-xs text-(--color-text-muted)">{link.description}</span>
                </Link>
              ))}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
