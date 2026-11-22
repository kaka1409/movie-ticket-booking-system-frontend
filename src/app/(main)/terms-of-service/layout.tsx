import type { Metadata } from "next";
import { getRequestLocale } from "@/libs/session";

const TITLES = { en: "Terms of Service", vn: "Điều khoản sử dụng" } as const;

/** Localized document title + canonical for this static page. */
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  return {
    title: TITLES[locale],
    alternates: { canonical: "/terms-of-service" },
  };
}

export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
