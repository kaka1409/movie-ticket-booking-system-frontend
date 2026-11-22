import type { Metadata } from "next";
import { getRequestLocale } from "@/libs/session";

const TITLES = { en: "Contact Us", vn: "Liên hệ với chúng tôi" } as const;

/** Localized document title + canonical for this static page. */
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return {
    title: TITLES[locale],
    alternates: { canonical: "/contact" },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
