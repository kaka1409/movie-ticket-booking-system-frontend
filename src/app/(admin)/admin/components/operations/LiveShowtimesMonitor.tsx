"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { getRoomDisplayName } from "@/libs/utils";
import type { AdminLiveShowtimeItem } from "@/features/admin/types";
import AdminPoster from "../shared/AdminPoster";

interface LiveShowtimesMonitorProps {
  showtimes: AdminLiveShowtimeItem[];
}

/**
 * Cinema auditorium & screening operations monitor.
 * Displays real-time auditorium capacity, occupancy progress, and session status
 * in an authoritative operational board format.
 */
export default function LiveShowtimesMonitor({ showtimes }: LiveShowtimesMonitorProps) {
  const { translate, locale } = useLocale();

  // Board shows the 5 nearest operations: anything not ended outranks ended
  // rows, and the API's start-time order is kept inside each group.
  const visibleShowtimes = [
    ...showtimes.filter((item) => item.status !== "ended"),
    ...showtimes.filter((item) => item.status === "ended"),
  ].slice(0, 5);

  const getStatusBadge = (status: AdminLiveShowtimeItem["status"]) => {
    switch (status) {
      case "in_screen":
        return {
          label: translate("admin.dashboard.status_in_screen"),
          className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
          hasPulse: true,
        };
      case "almost_full":
        return {
          label: translate("admin.dashboard.status_almost_full"),
          className: "bg-amber-500/10 text-amber-400 border-amber-500/30",
          hasPulse: false,
        };
      case "sold_out":
        return {
          label: translate("admin.dashboard.status_sold_out"),
          className: "bg-rose-500/10 text-rose-400 border-rose-500/30",
          hasPulse: false,
        };
      case "ended":
        return {
          label: translate("admin.dashboard.status_ended"),
          className: "bg-(--color-surface-2) text-(--color-text-muted) border-(--color-border)",
          hasPulse: false,
        };
      case "selling":
      default:
        return {
          label: translate("admin.dashboard.status_selling"),
          className: "bg-sky-500/10 text-sky-400 border-sky-500/30",
          hasPulse: false,
        };
    }
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 shadow-(--shadow-card)">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--color-gold) opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-(--color-gold)" />
          </span>
          <div>
            <h2 className="text-sm font-bold text-(--color-text-primary)">
              {translate("admin.dashboard.live_showtimes_title")}
            </h2>
            <p className="text-3xs text-(--color-text-muted)">
              {translate("admin.dashboard.live_showtimes_subtitle")}
            </p>
          </div>
        </div>

        <Link
          href="/admin/showtimes"
          prefetch={false}
          className="group inline-flex items-center gap-1 font-mono text-3xs font-bold text-(--color-gold) transition-colors hover:text-(--color-gold-light)"
        >
          <span>{translate("admin.dashboard.view_all_showtimes")}</span>
          <ChevronRight size={12} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {visibleShowtimes.length === 0 ? (
        <p className="mt-4 flex-1 rounded-xl border border-dashed border-(--color-border) px-4 py-8 text-center text-xs text-(--color-text-muted)">
          {translate("admin.dashboard.empty_showtimes")}
        </p>
      ) : (
        <div className="mt-4 flex-1 divide-y divide-(--color-border)/50 overflow-x-auto">
          <div className="min-w-[540px]">
            {visibleShowtimes.map((item) => {
              const statusBadge = getStatusBadge(item.status);
              const fillPercent = Math.min(
                100,
                Math.round((item.bookedSeats / (item.totalSeats || 1)) * 100),
              );

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-3 py-3 transition-colors hover:bg-(--color-surface-2)/40 px-2 rounded-lg"
                >
                  <div className="w-24 shrink-0">
                    <div className="font-mono text-xs font-bold text-(--color-text-primary) tabular-nums">
                      {item.startTime}
                      <span className="text-3xs font-normal text-(--color-text-muted)">
                        {" "}
                        → {item.endTime}
                      </span>
                    </div>
                    <span className="mt-1 inline-block rounded border border-(--color-border) bg-(--color-surface-2) px-1.5 py-0.2 font-mono text-3xs font-semibold text-(--color-text-secondary)">
                      {item.format}
                    </span>
                  </div>

                  <div className="flex min-w-0 flex-1 items-center gap-2.5 px-2">
                    <AdminPoster
                      src={item.posterUrl}
                      alt={item.movieTitle}
                      className="h-10 w-7 shrink-0 rounded object-cover shadow-sm"
                    />
                    <div className="min-w-0">
                      <h3 className="truncate text-xs font-bold text-(--color-text-primary)">
                        {item.movieTitle}
                      </h3>
                      <p className="truncate text-3xs text-(--color-text-muted)">
                        <span className="font-semibold text-(--color-text-secondary)">
                          {getRoomDisplayName(
                            { name: item.roomName, nameVi: item.roomNameVi },
                            locale,
                          )}
                        </span>{" "}
                        · {item.cinemaName}
                      </p>
                    </div>
                  </div>

                  <div className="w-32 shrink-0 text-right">
                    <div className="font-mono text-xs font-semibold text-(--color-text-primary) tabular-nums">
                      {item.bookedSeats} / {item.totalSeats}{" "}
                      <span className="text-3xs text-(--color-text-muted)">
                        {translate("admin.dashboard.seats_suffix")}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-end gap-1.5">
                      <div className="h-1.5 w-20 overflow-hidden rounded-full bg-(--color-surface-2)">
                        <div
                          className={`h-full rounded-full transition-all ${
                            fillPercent >= 90
                              ? "bg-rose-500"
                              : fillPercent >= 70
                                ? "bg-amber-500"
                                : "bg-(--color-gold)"
                          }`}
                          style={{ width: `${fillPercent}%` }}
                        />
                      </div>
                      <span className="font-mono text-3xs font-semibold tabular-nums text-(--color-text-muted)">
                        {fillPercent}%
                      </span>
                    </div>
                  </div>

                  <div className="w-24 shrink-0 text-right">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-3xs font-semibold ${statusBadge.className}`}
                    >
                      {statusBadge.hasPulse && (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400 animate-pulse" />
                      )}
                      <span>{statusBadge.label}</span>
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
