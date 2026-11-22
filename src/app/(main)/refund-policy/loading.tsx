import StaticPageSkeleton from "@/components/shared/StaticPageSkeleton";

/** Route fallback while the static page streams in. */
export default function Loading() {
  return <StaticPageSkeleton wide />;
}
