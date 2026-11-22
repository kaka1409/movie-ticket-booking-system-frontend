import { SkeletonBar } from "@/components/ui/Skeleton";

/** Route fallback mirroring the privacy page's sidebar + article layout. */
export default function Loading() {
  return (
    <main className="mx-auto w-full max-w-6xl px-5 py-10 md:px-8 md:py-14">
      <div className="lg:flex lg:gap-14">
        <div className="hidden lg:block lg:w-60 lg:shrink-0">
          <SkeletonBar className="h-3 w-24 rounded-full" />
          <div className="mt-4 space-y-2.5">
            {Array.from({ length: 8 }).map((_, index) => (
              <SkeletonBar key={index} className="h-3.5 w-full rounded-full" />
            ))}
          </div>
        </div>
        <div className="min-w-0 flex-1 lg:max-w-[720px]">
          <SkeletonBar className="h-9 w-2/3 rounded-full" />
          <SkeletonBar className="mt-3 h-3.5 w-1/2 rounded-full" />
          <div className="mt-8 space-y-3">
            <SkeletonBar className="h-4 w-full rounded-full" />
            <SkeletonBar className="h-4 w-11/12 rounded-full" />
            <SkeletonBar className="h-4 w-4/5 rounded-full" />
          </div>
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="mt-10 space-y-3">
              <SkeletonBar className="h-6 w-1/2 rounded-full" />
              <SkeletonBar className="h-4 w-full rounded-full" />
              <SkeletonBar className="h-4 w-3/4 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
