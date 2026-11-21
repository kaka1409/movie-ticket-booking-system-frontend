"use client";

import { useLocale } from "@/contexts/LocaleContext";
import enMessages from "@/locales/en.json";
import vnMessages from "@/locales/vn.json";
import StaticPage, { StaticPageCard, StaticPageText } from "@/components/shared/StaticPage";

/**
 * Public refund/cancellation policy. Content lives in the locale files so EN
 * and VN stay in lockstep; the page is a plain responsive column — no device
 * trees, same as `/credits`.
 */
export default function RefundPolicyPage() {
  const { locale } = useLocale();
  const messages = locale === "vn" ? vnMessages : enMessages;
  const policy = messages.refund_policy;

  return (
    <StaticPage title={policy.title} note={policy.note}>
      <StaticPageCard>
        <StaticPageText>{policy.intro}</StaticPageText>
      </StaticPageCard>
      {policy.sections.map((section) => (
        <StaticPageCard key={section.title} title={section.title}>
          <StaticPageText>{section.body}</StaticPageText>
        </StaticPageCard>
      ))}
    </StaticPage>
  );
}
