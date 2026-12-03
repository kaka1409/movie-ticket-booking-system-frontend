"use client";

import Link from "next/link";
import { Mail, Clock, ArrowRight } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import enMessages from "@/locales/en.json";
import vnMessages from "@/locales/vn.json";
import StaticPage, { StaticPageCard, StaticPageText } from "@/components/shared/StaticPage";
import ContactForm from "./components/ContactForm";
import { PRESS_SOFT_CLASS } from "@/libs/press";

const SUPPORT_EMAIL = "primeseat.demo@gmail.com";

const LINK_CARD_CLASS =
  "group flex items-center justify-between gap-4 rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 transition-colors hover:border-(--color-gold)/40";

/**
 * Public contact page — the support-message form (`POST /contact`) plus the
 * support mailbox and pointers into the Help Center and Refund Policy.
 */
export default function ContactPage() {
  const { locale } = useLocale();
  const messages = locale === "vn" ? vnMessages : enMessages;
  const contact = messages.contact;

  return (
    <StaticPage title={contact.title} subtitle={contact.subtitle} wide accentTitle>
      <StaticPageCard>
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--color-gold)/10 text-(--color-gold)">
              <Mail size={16} aria-hidden />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wide text-(--color-text-muted) uppercase">
                {contact.email_label}
              </p>
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className={`mt-1 inline-block text-sm font-semibold text-(--color-gold-light) underline-offset-2 hover:underline ${PRESS_SOFT_CLASS}`}
              >
                {contact.email_value}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-(--color-gold)/10 text-(--color-gold)">
              <Clock size={16} aria-hidden />
            </span>
            <div>
              <p className="text-xs font-semibold tracking-wide text-(--color-text-muted) uppercase">
                {contact.hours_label}
              </p>
              <p className="mt-1 text-sm font-semibold text-(--color-text-primary)">
                {contact.hours_value}
              </p>
              <p className="mt-1 text-xs text-(--color-text-muted)">{contact.response_value}</p>
            </div>
          </div>
        </div>
      </StaticPageCard>

      <ContactForm />

      <Link href="/help" className={LINK_CARD_CLASS}>
        <div>
          <p className="text-sm font-bold text-(--color-text-primary)">{contact.help_label}</p>
          <p className="mt-0.5 text-xs text-(--color-text-muted)">{contact.help_desc}</p>
        </div>
        <ArrowRight
          size={16}
          aria-hidden
          className="shrink-0 text-(--color-text-muted) transition-transform group-hover:translate-x-0.5 group-hover:text-(--color-gold)"
        />
      </Link>

      <Link href="/refund-policy" className={LINK_CARD_CLASS}>
        <div>
          <p className="text-sm font-bold text-(--color-text-primary)">{contact.refund_label}</p>
          <p className="mt-0.5 text-xs text-(--color-text-muted)">{contact.refund_desc}</p>
        </div>
        <ArrowRight
          size={16}
          aria-hidden
          className="shrink-0 text-(--color-text-muted) transition-transform group-hover:translate-x-0.5 group-hover:text-(--color-gold)"
        />
      </Link>

      <StaticPageText>{contact.note}</StaticPageText>
    </StaticPage>
  );
}
