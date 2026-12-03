"use client";

import { Trophy } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { formatVND, toLocaleTag } from "@/libs/utils";
import AdminPoster from "../shared/AdminPoster";
import AdminCardHeader from "../shared/AdminCardHeader";
import EmptyState from "@/components/ui/EmptyState";
import type { AdminTopMoviePerformance } from "@/features/admin/types";

interface TopBoxOfficeTableProps {
  movies: AdminTopMoviePerformance[];
  /** Chromeless render for the shared operations card (no border/bg/padding shell). */
  embedded?: boolean;
}

/**
 * Top movies by revenue with poster, sales and occupancy columns.
 */
export default function TopBoxOfficeTable({
  movies,
  embedded = false,
}: TopBoxOfficeTableProps) {
  const { locale, translate } = useLocale();

  const getRankBadge = (rank: number) => {
    if (rank === 1)
      return {
        bg: "bg-(--color-gold)/15 text-(--color-gold) border-(--color-gold)/40",
        label: "1",
      };
    if (rank === 2)
      return {
        bg: "bg-(--color-surface-2) text-(--color-text-secondary) border-(--color-border)",
        label: "2",
      };
    if (rank === 3)
      return {
        bg: "bg-(--color-warning)/15 text-(--color-warning) border-(--color-warning)/30",
        label: "3",
      };
    return {
      bg: "bg-(--color-surface-2) text-(--color-text-muted) border-transparent",
      label: `${rank}`,
    };
  };

  return (
    <div
      className={
        embedded
          ? "flex h-full flex-col p-5"
          : "flex h-full flex-col rounded-2xl border border-(--color-border) bg-(--color-surface) p-5 shadow-(--shadow-card) transition-colors hover:border-(--color-text-primary)/50"
      }
    >
      <AdminCardHeader
        titleKey="admin.dashboard.top_movies_title"
        subtitleKey="admin.dashboard.top_movies_subtitle"
        actionHref="/admin/movies"
        actionLabelKey="admin.dashboard.view_all_movies"
      />

      {movies.length === 0 ? (
        <div className="mt-4 flex flex-1 flex-col">
          <EmptyState
            icon={Trophy}
            title={translate("admin.dashboard.empty_top_movies")}
          />
        </div>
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
                  className="h-10 aspect-[3/2] shrink-0 rounded object-cover shadow-sm"
                />

                <div className="min-w-0 flex-1">
                  <h3 className="truncate text-xs font-bold text-(--color-text-primary)">
                    {movie.title}
                  </h3>
                  <p className="truncate text-xs text-(--color-text-muted)">{movie.genre}</p>
                </div>

                <div className="shrink-0 text-right">
                  <p className="font-mono text-xs font-black text-(--color-text-primary) tabular-nums">
                    {formatVND(movie.revenue, locale)}
                  </p>
                  <p className="font-mono text-xs text-(--color-text-muted) tabular-nums">
                    {movie.ticketsSold.toLocaleString(toLocaleTag(locale))}{" "}
                    {translate("admin.dashboard.tickets_suffix")}
                  </p>
                </div>

                <div className="hidden w-20 shrink-0 sm:block">
                  <div className="flex items-center justify-end font-mono text-xs font-semibold tabular-nums text-(--color-text-muted)">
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
