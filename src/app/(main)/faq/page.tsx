import { Suspense } from "react";
import type { Metadata } from "next";
import { getRequestLocale } from "@/libs/session";
import FaqBrowser from "./components/FaqBrowser";
import StaticPageSkeleton from "@/components/shared/StaticPageSkeleton";

/**
 * Dedicated FAQ page. `?q=` and `?cat=` deep-link from the Help Center cards
 * and footer, so the searchParams hand-off stays on the server — the browser
 * component never calls `useSearchParams`.
 */
export async function generateMetadata(): Promise<Metadata> {
  const locale = await getRequestLocale();
  const title = locale === "vn" ? "Câu hỏi thường gặp" : "FAQ";
  return {
    title,
    alternates: { canonical: "/faq" },
  };
}

export default async function FaqPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; cat?: string }>;
}) {
  const { q, cat } = await searchParams;

  return (
    <Suspense fallback={<StaticPageSkeleton />}>
      <FaqBrowser initialQuery={q ?? ""} initialCategory={cat ?? "all"} />
    </Suspense>
  );
}
