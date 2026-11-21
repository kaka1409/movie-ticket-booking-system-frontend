import { getMyReviewsOverview } from "@/features/reviews/api";
import SectionFallback from "@/components/ui/SectionFallback";
import ReviewList from "./components/mobile/ReviewList";
import ReviewContent from "./components/desktop/ReviewContent";

export async function MobileReviewsSection({
  cookie,
  locale,
}: {
  cookie: string | undefined;
  locale: "en" | "vn";
}) {
  const { reviews, total, filters, error } = await getMyReviewsOverview(cookie, locale);
  if (error && error.status !== 401) return <SectionFallback error={error} />;
  return <ReviewList initialReviews={reviews} total={total} filters={filters} />;
}

export async function DesktopReviewsSection({
  cookie,
  locale,
}: {
  cookie: string | undefined;
  locale: "en" | "vn";
}) {
  const { reviews, total, filters, error } = await getMyReviewsOverview(cookie, locale);
  if (error && error.status !== 401) return <SectionFallback error={error} />;
  return <ReviewContent initialReviews={reviews} total={total} filters={filters} />;
}
