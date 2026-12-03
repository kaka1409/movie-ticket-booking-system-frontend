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
        {/* Mirrors KpiMetricGrid: 3 hero tiles, then 5 compact tiles. */}
        <div className="mt-4 space-y-3">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-(--color-border)/70 bg-(--color-surface-2)/30 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-(--color-surface-2)" />
                    <div className="h-3 w-20 rounded bg-(--color-surface-2)" />
                  </div>
                  <div className="h-5 w-14 rounded-full bg-(--color-surface-2)" />
                </div>
                <div>
                  <div className="h-8 w-24 rounded bg-(--color-surface-2)" />
                  {index === 2 ? (
                    <>
                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="h-3 w-20 rounded bg-(--color-surface-2)" />
                        <div className="h-3 w-8 rounded bg-(--color-surface-2)" />
                      </div>
                      <div className="mt-1 h-1.5 rounded-full bg-(--color-surface)" />
                    </>
                  ) : (
                    <>
                      <div className="mt-2 h-8 rounded bg-(--color-surface-2)/60" />
                      <div className="mt-1 h-3 w-28 rounded bg-(--color-surface-2)" />
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
            {Array.from({ length: 5 }).map((_, index) => (
              <div
                key={index}
                className="flex flex-col justify-between rounded-xl border border-(--color-border)/70 bg-(--color-surface-2)/20 p-3"
              >
                <div className="flex items-center justify-between gap-1">
                  <div className="h-2.5 w-12 rounded bg-(--color-surface-2)" />
                  <div className="h-2.5 w-7 rounded bg-(--color-surface-2)" />
                </div>
                <div className="mt-2 h-5 w-14 rounded bg-(--color-surface-2)" />
              </div>
            ))}
          </div>
        </div>
      </CardShell>
      {/* Chart cards size themselves like the real ones: h-64 plot for the
          detail chart, min-h-[300px] + two-line header for revenue/attendance. */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-(--color-border)/70 bg-(--color-surface-2)/30 p-4 sm:p-5">
          <div className="h-4 w-32 rounded bg-(--color-surface-2)" />
          <div className="mt-4 h-64 rounded-xl bg-(--color-surface-2)/50" />
        </div>
        <div className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 shadow-(--shadow-card)">
          <div className="space-y-1.5">
            <div className="h-4 w-40 rounded bg-(--color-surface-2)" />
            <div className="h-3 w-56 rounded bg-(--color-surface-2)" />
          </div>
          <div className="mt-4 min-h-[300px] rounded-xl bg-(--color-surface-2)/50" />
        </div>
      </div>
    </>
  );
}

/** Top box office table: header + the 5 rows the backend caps the feed at. */
export function TopMoviesSkeleton({ embedded = false }: { embedded?: boolean } = {}) {
  const body = (
    <>
      <CardHeader width="w-48" />
      <div className="mt-4 space-y-2">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="flex items-center gap-3 rounded-xl border border-(--color-border)/50 bg-(--color-surface-2)/30 p-2.5"
          >
            <div className="h-6 w-6 shrink-0 rounded-lg bg-(--color-surface-2)" />
            <div className="h-10 aspect-[3/2] shrink-0 rounded bg-(--color-surface-2)" />
            <div className="h-3 min-w-0 flex-1 rounded bg-(--color-surface-2)" />
            <div className="h-3 w-16 shrink-0 rounded bg-(--color-surface-2)" />
          </div>
        ))}
      </div>
    </>
  );
  // Embedded = inside the shared operations card: keep the padding the real
  // component keeps, drop the card chrome the parent already drew.
  return embedded ? (
    <div className="animate-pulse p-5" aria-hidden>
      {body}
    </div>
  ) : (
    <CardShell>{body}</CardShell>
  );
}

/** Live showtimes monitor: divide rows like the real feed, capped at 5. */
export function LiveShowtimesSkeleton({ embedded = false }: { embedded?: boolean } = {}) {
  const body = (
    <>
      <CardHeader width="w-40" />
      <div className="mt-4 divide-y divide-(--color-border)/50">
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="py-3">
            <div className="h-10 rounded-xl bg-(--color-surface-2)/50" />
          </div>
        ))}
      </div>
    </>
  );
  return embedded ? (
    <div className="animate-pulse p-5" aria-hidden>
      {body}
    </div>
  ) : (
    <CardShell>{body}</CardShell>
  );
}

/** Recent bookings feed: 5 bordered cards, the backend's live-bookings cap. */
export function LiveBookingsSkeleton() {
  return (
    <CardShell>
      <CardHeader width="w-36" />
      <div className="mt-4 space-y-2.5">
        {Array.from({ length: 5 }).map((_, index) => (
          <div
            key={index}
            className="space-y-2 rounded-xl border border-(--color-border)/50 bg-(--color-surface-2)/30 p-3"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="h-3 w-16 rounded bg-(--color-surface-2)" />
                <div className="h-3 w-20 rounded bg-(--color-surface-2)" />
              </div>
              <div className="h-3 w-10 shrink-0 rounded bg-(--color-surface-2)" />
            </div>
            <div className="flex items-center gap-2">
              <div className="h-9 aspect-[3/2] shrink-0 rounded bg-(--color-surface-2)" />
              <div className="h-3 min-w-0 flex-1 rounded bg-(--color-surface-2)" />
            </div>
            <div className="flex items-center justify-between border-t border-(--color-border)/30 pt-2">
              <div className="h-3 w-28 rounded bg-(--color-surface-2)" />
              <div className="h-3 w-16 rounded bg-(--color-surface-2)" />
            </div>
          </div>
        ))}
      </div>
    </CardShell>
  );
}

/** Payment health: header + method rows in the same single-column list as the real card. */
export function PaymentHealthSkeleton() {
  return (
    <CardShell>
      <CardHeader width="w-44" />
      <div className="mt-4 flex flex-col gap-2">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-[76px] rounded-xl border border-(--color-border)/60 bg-(--color-surface-2)/30"
          />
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
      <div className="overflow-hidden rounded-2xl border border-(--color-border) bg-(--color-surface) shadow-(--shadow-card)">
        <div className="grid grid-cols-1 divide-y divide-(--color-border) lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <LiveShowtimesSkeleton embedded />
          <TopMoviesSkeleton embedded />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <LiveBookingsSkeleton />
        </div>
        <div className="lg:col-span-5">
          <PaymentHealthSkeleton />
        </div>
      </div>
    </div>
  );
}
