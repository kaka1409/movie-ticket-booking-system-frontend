"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";

const LINKS = [
  { href: "/help", labelKey: "layout.footer.help_center" },
  { href: "/contact", labelKey: "layout.footer.contact_us" },
  { href: "/faq", labelKey: "layout.footer.faqs" },
  { href: "/refund-policy", labelKey: "layout.footer.refund_policy" },
  { href: "/privacy-policy", labelKey: "layout.footer.privacy" },
  { href: "/terms-of-service", labelKey: "layout.footer.terms" },
] as const;

/**
 * Compact legal/support link row for the mobile shell — the desktop Footer
 * never renders under `max-w-md`, so without this mobile users had no path to
 * the policy pages. Sits inside the scrollable column, clear of BottomNav.
 */
export default function MobileLegalLinks() {
  const { translate } = useLocale();

  return (
    <nav
      aria-label={translate("layout.footer.support")}
      className="mt-10 border-t border-(--color-border) px-4 pt-5 pb-2"
    >
      <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2">
        {LINKS.map(({ href, labelKey }) => (
          <li key={href}>
            <Link
              href={href}
              className="inline-block text-[11px] tracking-wide text-(--color-text-muted) underline-offset-2 hover:text-(--color-gold-light) hover:underline"
            >
              {translate(labelKey)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
