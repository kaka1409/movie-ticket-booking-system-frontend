"use client";

import { TrendingDown, TrendingUp } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { useAdminChartTheme } from "@/features/admin/hooks/useAdminChartTheme";
import type { AdminAnalyticsTimeRange, AdminKpiSummary } from "@/features/admin/types";
import {
  formatKpiValue,
  getKpiGrowth,
  getKpiWindow,
  isOccupancyWindow,
  KPI_METRICS,
  type KpiMetricKey,
} from "@/features/admin/utils/kpiMetrics";
import { PRESS_SOFT_CLASS } from "@/libs/press";

interface KpiMetricGridProps {
  kpi: AdminKpiSummary;
  selectedRange: AdminAnalyticsTimeRange;
  selectedMetric: KpiMetricKey;
  onSelectMetric: (metric: KpiMetricKey) => void;
}

/** The three metrics that get hero cards; everything else falls to the compact row. */
const PRIMARY_METRIC_KEYS: KpiMetricKey[] = ["revenue", "tickets", "occupancy"];

/**
 * KPI grid with two emphasis levels: three hero pillars and a compact
 * operational row. Both rows drive the same selection and read their labels
 * and accent colours from `KPI_METRICS`, so the dots always match the series
 * colours in `KpiDetailChart`.
 */
export default function KpiMetricGrid({
  kpi,
  selectedRange,
  selectedMetric,
  onSelectMetric,
}: KpiMetricGridProps) {
  const { locale, translate } = useLocale();
  const { palette } = useAdminChartTheme();
  const ticketsSuffix = translate("admin.dashboard.tickets_suffix");
  const seatsSuffix = translate("admin.dashboard.seats_suffix");
  const primaryMetrics = KPI_METRICS.filter((metric) => PRIMARY_METRIC_KEYS.includes(metric.key));
  const secondaryMetrics = KPI_METRICS.filter(
    (metric) => !PRIMARY_METRIC_KEYS.includes(metric.key),
  );

  return (
    <div className="mt-4 space-y-3">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {primaryMetrics.map((metric) => {
          const window = getKpiWindow(kpi, metric.key, selectedRange);
          const growth = getKpiGrowth(window);
          const isSelected = metric.key === selectedMetric;
          const isOccupancy = isOccupancyWindow(window);

          return (
            <button
              key={metric.key}
              type="button"
              onClick={() => onSelectMetric(metric.key)}
              aria-pressed={isSelected}
              className={`group flex cursor-pointer flex-col justify-between rounded-2xl border p-5 text-left transition-all ${PRESS_SOFT_CLASS} ${
                isSelected
                  ? "border-(--color-gold) bg-(--color-surface-2) shadow-(--shadow-glow)"
                  : "border-(--color-border) bg-(--color-surface-2)/30 hover:border-(--color-border-strong) hover:bg-(--color-surface-2)/60"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: palette[metric.paletteKey] }}
                    aria-hidden
                  />
                  <span className="text-2xs font-bold uppercase tracking-wider text-(--color-text-secondary)">
                    {translate(metric.titleKey)}
                  </span>
                </div>

                {growth.percent !== null && (
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-mono text-3xs font-bold tabular-nums ${
                      growth.percent >= 0
                        ? "bg-emerald-500/10 text-emerald-400"
                        : "bg-rose-500/10 text-rose-400"
                    }`}
                  >
                    {growth.percent >= 0 ? (
                      <TrendingUp size={11} aria-hidden />
                    ) : (
                      <TrendingDown size={11} aria-hidden />
                    )}
                    <span>
                      {growth.percent > 0 ? "+" : ""}
                      {growth.percent}%
                    </span>
                  </span>
                )}
              </div>

              <div className="mt-3">
                <span className="font-mono text-2xl font-black tracking-tight text-(--color-text-primary) tabular-nums sm:text-3xl">
                  {formatKpiValue(metric.key, window, locale, ticketsSuffix)}
                </span>

                {isOccupancy ? (
                  <div className="mt-2.5">
                    <div className="flex items-center justify-between text-3xs text-(--color-text-muted)">
                      <span>
                        {window.bookedSeats} / {window.totalSeats} {seatsSuffix}
                      </span>
                      <span className="font-mono font-semibold">{window.ratePercent}%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-(--color-surface)">
                      <div
                        className="h-full rounded-full bg-(--color-gold) transition-all"
                        style={{ width: `${Math.min(100, Math.max(0, window.ratePercent))}%` }}
                      />
                    </div>
                  </div>
                ) : (
                  <p className="mt-1 text-3xs text-(--color-text-muted)">
                    {translate("admin.dashboard.vs_previous_period")}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
        {secondaryMetrics.map((metric) => {
          const window = getKpiWindow(kpi, metric.key, selectedRange);
          const growth = getKpiGrowth(window);
          const isSelected = metric.key === selectedMetric;

          return (
            <button
              key={metric.key}
              type="button"
              onClick={() => onSelectMetric(metric.key)}
              aria-pressed={isSelected}
              className={`flex cursor-pointer flex-col justify-between rounded-xl border p-3 text-left transition-all ${PRESS_SOFT_CLASS} ${
                isSelected
                  ? "border-(--color-gold) bg-(--color-surface-2) shadow-(--shadow-glow)"
                  : "border-(--color-border)/70 bg-(--color-surface-2)/20 hover:border-(--color-border-strong) hover:bg-(--color-surface-2)/50"
              }`}
            >
              <div className="flex items-center justify-between gap-1">
                <span className="truncate text-3xs font-semibold uppercase tracking-wider text-(--color-text-muted)">
                  {translate(metric.titleKey)}
                </span>
                {growth.percent !== null && (
                  <span
                    className={`font-mono text-3xs font-bold tabular-nums ${
                      growth.percent >= 0 ? "text-emerald-400" : "text-rose-400"
                    }`}
                  >
                    {growth.percent > 0 ? "+" : ""}
                    {growth.percent}%
                  </span>
                )}
              </div>

              <div className="mt-2">
                <span className="font-mono text-base font-extrabold tracking-tight text-(--color-text-primary) tabular-nums sm:text-lg">
                  {formatKpiValue(metric.key, window, locale, ticketsSuffix)}
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
