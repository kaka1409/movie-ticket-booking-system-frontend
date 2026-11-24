function CardShell({
  className = "",
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  return (
    <div
      className={`animate-pulse rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 ${className}`}
      aria-hidden
    >
      {children}
    </div>
  );
}

function CardHeader({ width = "w-40" }: { width?: string }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="h-8 w-8 rounded-lg bg-(--color-surface-2)" />
      <div className={`h-4 ${width} rounded bg-(--color-surface-2)`} />
    </div>
  );
}

/** Action queue strip: header + 5 inline counters. */
export function ActionQueueSkeleton() {
  return (
    <CardShell className="p-4">
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="shrink-0 xl:w-64">
          <CardHeader width="w-44" />
        </div>
        <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-9 rounded-lg border border-(--color-border)/60 bg-(--color-surface-2)/30"
            />
          ))}
        </div>
      </div>
    </CardShell>
  );
}

/** KPI overview: metric card, then the two charts as their own row. */
export function KpiSectionSkeleton() {
  return (
    <>
      <CardShell>
        <div className="flex items-center justify-between">
          <CardHeader width="w-32" />
          <div className="h-7 w-36 rounded-lg bg-(--color-surface-2)" />
        </div>
        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-col gap-3 rounded-2xl border border-(--color-border)/70 bg-(--color-surface-2)/30 p-4"
            >
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-(--color-surface-2)" />
                <div className="h-3 w-20 rounded bg-(--color-surface-2)" />
              </div>
              <div className="flex items-end justify-between gap-2">
                <div className="h-6 w-24 rounded bg-(--color-surface-2)" />
                <div className="h-5 w-14 rounded-full bg-(--color-surface-2)" />
              </div>
            </div>
          ))}
        </div>
      </CardShell>
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="h-[380px] rounded-2xl border border-(--color-border)/70 bg-(--color-surface-2)/30 p-5">
          <div className="h-4 w-32 rounded bg-(--color-surface-2)" />
          <div className="mt-4 h-64 rounded-xl bg-(--color-surface-2)/50" />
        </div>
        <div className="h-[380px] rounded-2xl border border-(--color-border)/70 bg-(--color-surface-2)/30 p-5">
          <div className="h-4 w-40 rounded bg-(--color-surface-2)" />
          <div className="mt-4 h-64 rounded-xl bg-(--color-surface-2)/50" />
        </div>
      </div>
    </>
  );
}

/** Top box office table: header + 5 ranking rows. */
export function TopMoviesSkeleton() {
  return (
    <CardShell className="h-[400px]">
      <CardHeader width="w-48" />
      <div className="mt-6 space-y-3">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="h-12 rounded-xl bg-(--color-surface-2)/50" />
        ))}
      </div>
    </CardShell>
  );
}

/** Live showtimes monitor rows. */
export function LiveShowtimesSkeleton() {
  return (
    <CardShell className="h-[360px]">
      <CardHeader width="w-40" />
      <div className="mt-5 space-y-3">
        {Array.from({ length: 4 }).map((_, index) => (
          <div key={index} className="h-14 rounded-xl bg-(--color-surface-2)/50" />
        ))}
      </div>
    </CardShell>
  );
}

/** Recent bookings feed rows. */
export function LiveBookingsSkeleton() {
  return (
    <CardShell className="h-[360px]">
      <CardHeader width="w-36" />
      <div className="mt-5 space-y-3">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="h-16 rounded-xl bg-(--color-surface-2)/50" />
        ))}
      </div>
    </CardShell>
  );
}

/** Payment health: header + method rows. */
export function PaymentHealthSkeleton() {
  return (
    <CardShell>
      <CardHeader width="w-44" />
      <div className="mt-4 space-y-2">
        {Array.from({ length: 3 }).map((_, index) => (
          <div key={index} className="h-14 rounded-xl bg-(--color-surface-2)/50" />
        ))}
      </div>
    </CardShell>
  );
}

/**
 * Whole-page fallback for the `(admin)` segment `loading.tsx`: the same
 * composition the dashboard streams in, one skeleton per widget.
 */
export default function AdminDashboardSkeleton() {
  return (
    <div className="space-y-6">
      <ActionQueueSkeleton />
      <KpiSectionSkeleton />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LiveShowtimesSkeleton />
        </div>
        <div className="lg:col-span-5">
          <LiveBookingsSkeleton />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <TopMoviesSkeleton />
        <PaymentHealthSkeleton />
      </div>
    </div>
  );
}
