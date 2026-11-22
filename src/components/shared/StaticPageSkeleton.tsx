import { Skeleton, SkeletonBar } from "@/components/ui/Skeleton";

/**
 * Route fallback for the text-only public pages — mirrors `StaticPage`'s
 * single-column shape so navigation never jumps when content streams in.
 */
export default function StaticPageSkeleton({ wide = false }: { wide?: boolean }) {
  return (
    <main
      className={`mx-auto w-full px-5 py-10 md:px-8 md:py-14 ${wide ? "max-w-7xl" : "max-w-3xl"}`}
    >
      <Skeleton className="h-8 w-2/3 rounded-full" />
      <Skeleton className="mt-3 h-4 w-1/2 rounded-full" />
      <div className="mt-8 space-y-4">
        {Array.from({ length: 3 }).map((_, index) => (
          <div
            key={index}
            className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-6"
          >
            <SkeletonBar className="h-5 w-1/3 rounded-full" />
            <div className="mt-3 space-y-2">
              <SkeletonBar className="h-3.5 w-full rounded-full" />
              <SkeletonBar className="h-3.5 w-5/6 rounded-full" />
              <SkeletonBar className="h-3.5 w-2/3 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
