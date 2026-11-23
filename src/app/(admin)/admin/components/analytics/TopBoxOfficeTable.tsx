"use client";

import Link from "next/link";
import { ChevronRight, Trophy } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { formatVND, toLocaleTag } from "@/libs/utils";
import AdminPoster from "../shared/AdminPoster";
import type { AdminTopMoviePerformance } from "@/features/admin/types";

interface TopBoxOfficeTableProps {
  movies: AdminTopMoviePerformance[];
}

/**
 * Top box office ranking table with movie artwork, revenue, and occupancy progress bars.
 * Styled as an executive leaderboard with clear ranking badges and tabular alignment.
 */
export default function TopBoxOfficeTable({ movies }: TopBoxOfficeTableProps) {
  const { locale, translate } = useLocale();

  const getRankBadge = (rank: number) => {
    if (rank === 1)
      return {
        bg: "bg-amber-500/15 text-amber-400 border-amber-500/40",
        label: "1",
      };
    if (rank === 2)
      return {
        bg: "bg-slate-300/15 text-slate-200 border-slate-300/30",
        label: "2",
      };
    if (rank === 3)
      return {
        bg: "bg-amber-700/15 text-amber-500 border-amber-700/30",
        label: "3",
      };
    return {
      bg: "bg-(--color-surface-2) text-(--color-text-muted) border-transparent",
      label: `${rank}`,
    };
  };

  return (
    <div className="flex h-full flex-col rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 shadow-(--shadow-card)">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <Trophy size={16} className="text-(--color-gold)" aria-hidden />
          <div>
            <h2 className="text-sm font-bold text-(--color-text-primary)">
              {translate("admin.dashboard.top_movies_title")}
            </h2>
            <p className="text-3xs text-(--color-text-muted)">
              {translate("admin.dashboard.top_movies_subtitle")}
            </p>
          </div>
        </div>

        <Link
          href="/admin/movies"
          prefetch={false}
          className="group inline-flex items-center gap-1 font-mono text-3xs font-bold text-(--color-gold) transition-colors hover:text-(--color-gold-light)"
        >
          <span>{translate("admin.dashboard.view_all_movies")}</span>
          <ChevronRight size={12} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      {movies.length === 0 ? (
        <p className="mt-4 flex-1 rounded-xl border border-dashed border-(--color-border) px-4 py-8 text-center text-xs text-(--color-text-muted)">
          {translate("admin.dashboard.empty_top_movies")}
        </p>
      ) : (
        <div className="mt-4 flex-1 space-y-2">
          {movies.map((movie) => {
            const badge = getRankBadge(movie.rank);

            return (
              <div
                key={movie.id}
                className="flex items-center gap-3 rounded-xl border border-(--color-border)/50 bg-(--color-surface-2)/30 p-2.5 transition-colors hover:border-(--color-border-strong) hover:bg-(--color-surface-2)"
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border font-mono text-xs font-black ${badge.bg}`}
                >
                  {badge.label}
                </span>

                <AdminPoster
                  src={movie.posterUrl}
                  alt={movie.title}
                  className="h-10 w-7 shrink-0 rounded object-cover shadow-sm"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-xs font-bold text-(--color-text-primary)">
                    {movie.title}
                  </h3>
                  <p className="truncate text-3xs text-(--color-text-muted)">{movie.genre}</p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="font-mono text-xs font-black text-(--color-text-primary) tabular-nums">
                    {formatVND(movie.revenue, locale)}
                  </p>
                  <p className="font-mono text-3xs text-(--color-text-muted) tabular-nums">
                    {movie.ticketsSold.toLocaleString(toLocaleTag(locale))}{" "}
                    {translate("admin.dashboard.tickets_suffix")}
                  </p>
                </div>

                <div className="hidden w-20 shrink-0 sm:block">
                  <div className="flex items-center justify-end font-mono text-3xs font-semibold tabular-nums text-(--color-text-muted)">
                    <span>{movie.occupancyRate}%</span>
                  </div>
                  <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-(--color-surface)">
                    <div
                      className="h-full rounded-full bg-(--color-gold) transition-all"
                      style={{ width: `${Math.min(100, Math.max(0, movie.occupancyRate))}%` }}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
