"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import type {
  AdminAnalyticsTimeRange,
  AdminDashboardMetrics,
  AdminKpiSummary,
} from "@/features/admin/types";
import KpiMetricGrid from "./KpiMetricGrid";
import KpiRangeFilter from "./KpiRangeFilter";
import AdminCardHeader from "../shared/AdminCardHeader";
import type { KpiMetricKey } from "@/features/admin/utils/kpiMetrics";

// Chart.js is ~200KB of canvas code the metric grid does not need — split it
// into on-demand chunks so the KPI tiles paint without waiting for it. The
// fallback keeps the real cards' chrome (border, padding, header row, h-64
// plot) so the chunk arriving does not reflow the row.
const chartLoading = () => (
  <div className="flex h-full animate-pulse flex-col rounded-2xl border border-(--color-border)/70 bg-(--color-surface-2)/30 p-4 sm:p-5">
    <div className="flex items-center justify-between gap-3">
      <div className="h-4 w-32 rounded bg-(--color-surface-2)" />
      <div className="h-6 w-20 rounded-full bg-(--color-surface-2)" />
    </div>
    <div className="mt-4 h-64 w-full flex-1 rounded-xl bg-(--color-surface-2)/50" />
  </div>
);
const KpiDetailChart = dynamic(() => import("./KpiDetailChart"), {
  ssr: false,
  loading: chartLoading,
});
const RevenueAttendanceChart = dynamic(() => import("../analytics/RevenueAttendanceChart"), {
  ssr: false,
  loading: chartLoading,
});

interface AdminKpiRowProps {
  kpi: AdminKpiSummary;
  analytics: AdminDashboardMetrics["analytics"];
}

/**
 * KPI overview: one shared reporting-window filter drives an 8-tile metric
 * grid in its own card, with the detail chart and revenue/attendance combo
 * chart side by side in a second row so neither is buried under the tiles.
 */
export default function AdminKpiRow({ kpi, analytics }: AdminKpiRowProps) {
  const [selectedRange, setSelectedRange] = useState<AdminAnalyticsTimeRange>("7d");
  const [selectedMetric, setSelectedMetric] = useState<KpiMetricKey>("revenue");

  return (
    <>
      <section
        aria-label="KPI Overview"
        className="rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 shadow-(--shadow-card) transition-colors hover:border-(--color-text-primary)/50"
      >
        <AdminCardHeader
          titleKey="admin.dashboard.kpi_overview_title"
          action={<KpiRangeFilter selectedRange={selectedRange} onRangeChange={setSelectedRange} />}
        />

        <KpiMetricGrid
          kpi={kpi}
          selectedRange={selectedRange}
          selectedMetric={selectedMetric}
          onSelectMetric={setSelectedMetric}
        />
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <KpiDetailChart kpi={kpi} metric={selectedMetric} range={selectedRange} />
        <RevenueAttendanceChart
          range7d={analytics.range7d}
          range30d={analytics.range30d}
          range12m={analytics.range12m}
          selectedRange={selectedRange}
        />
      </div>
    </>
  );
}
