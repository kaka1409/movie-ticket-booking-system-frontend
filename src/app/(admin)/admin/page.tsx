import type { Metadata } from "next";
import { Suspense } from "react";
import AdminPageHeader from "@/app/(admin)/admin/components/shared/AdminPageHeader";
import {
  ActionQueueSkeleton,
  KpiSectionSkeleton,
  LiveBookingsSkeleton,
  LiveShowtimesSkeleton,
  PaymentHealthSkeleton,
  TopMoviesSkeleton,
} from "./components/skeletons/AdminDashboardSkeleton";
import {
  ActionQueueSection,
  KpiSection,
  LiveBookingsSection,
  LiveShowtimesSection,
  PaymentHealthSection,
  TopMoviesSection,
} from "./sections";

export const metadata: Metadata = {
  title: "Dashboard",
};

/**
 * Admin dashboard. Each widget streams behind its own Suspense boundary so a
 * slow aggregate never blanks the rest of the console.
 */
export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <AdminPageHeader
        eyebrowKey="admin.nav.overview"
        titleKey="admin.dashboard.title"
        descriptionKey="admin.dashboard.description"
      />

      <Suspense fallback={<ActionQueueSkeleton />}>
        <ActionQueueSection />
      </Suspense>

      <Suspense fallback={<KpiSectionSkeleton />}>
        <KpiSection />
      </Suspense>

      {/* One card, two feeds: today's screenings beside the box-office
          leaderboard, split by a divider on desktop and stacked on mobile. */}
      <div className="overflow-hidden rounded-2xl border border-(--color-border) bg-(--color-surface) shadow-(--shadow-card) transition-colors hover:border-(--color-text-primary)/50">
        <div className="grid grid-cols-1 divide-y divide-(--color-border) lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          <Suspense fallback={<LiveShowtimesSkeleton embedded />}>
            <LiveShowtimesSection embedded />
          </Suspense>
          <Suspense fallback={<TopMoviesSkeleton embedded />}>
            <TopMoviesSection embedded />
          </Suspense>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Suspense fallback={<LiveBookingsSkeleton />}>
            <LiveBookingsSection />
          </Suspense>
        </div>
        <div className="lg:col-span-5">
          <Suspense fallback={<PaymentHealthSkeleton />}>
            <PaymentHealthSection />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
