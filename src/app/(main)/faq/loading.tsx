import StaticPageSkeleton from "@/components/shared/StaticPageSkeleton";

/** Route fallback while the FAQ browser streams in. */
export default function Loading() {
  return <StaticPageSkeleton wide />;
}
