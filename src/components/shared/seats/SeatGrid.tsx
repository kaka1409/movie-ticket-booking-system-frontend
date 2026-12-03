"use client";

import type { CSSProperties } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import type { SeatRow, Seat } from "@/features/booking/types";
import { getSeatLabel } from "@/features/booking/utils/seat";
import SeatCell from "@/components/shared/seats/SeatCell";
import SeatLegend from "@/components/shared/seats/SeatLegend";

/**
 * Track width per `SeatCell` size — mirrors its fixed `w-*` classes so a grid
 * column is exactly one seat wide and unpainted columns render as gaps.
 */
const SEAT_TRACK_WIDTH_PX: Record<"xs" | "sm" | "md" | "lg" | "xl", number> = {
  xs: 20,
  sm: 26,
  md: 36,
  lg: 48,
  xl: 56,
};

/** Column gutter between grid tracks — same 6px as the flex `gap-1.5`. */
const SEAT_GRID_GAP_PX = 6;

/** Ghost placeholder height per seat size — mirrors `SeatCell`'s fixed `h-*`. */
const SEAT_GHOST_HEIGHT_CLASS: Record<"xs" | "sm" | "md" | "lg" | "xl", string> = {
  xs: "h-5",
  sm: "h-6.5",
  md: "h-9",
  lg: "h-12",
  xl: "h-14",
};

/** Local track indexes (1..span) no seat covers — rendered as gap placeholders. */
function ghostSeatTracks(seats: Seat[], span: number, colBase: number): number[] {
  const covered = new Set<number>();
  for (const seat of seats) {
    const start = seat.col - colBase;
    for (let offset = 0; offset < seat.seatIds.length; offset += 1) covered.add(start + offset);
  }
  const tracks: number[] = [];
  for (let track = 1; track <= span; track += 1) {
    if (!covered.has(track)) tracks.push(track);
  }
  return tracks;
}

/**
 * Renders rows as two blocks split by an aisle: `segments[0]` is the left half,
 * `segments[1]` the right (the adapter always emits both, empty when unused).
 * Rows carrying `aisle` (gap-preserving layouts) render each half as a CSS
 * grid positioned by seat number, so holes in the numbering show as empty
 * columns; legacy rows keep the packed flex path.
 * `selectedLabels` overrides the seats' own `status` — the draft is the source
 * of truth — while `originalLabels` only rings seats the modify flow started
 * with.
 */
export default function SeatGrid({
  rows,
  onToggle,
  selectedLabels = [],
  originalLabels = [],
  showScreen = true,
  showLegend = true,
  size = "sm",
}: {
  rows: SeatRow[];
  onToggle: (rowLabel: string, seat: Seat) => void;
  selectedLabels?: string[];
  originalLabels?: string[];
  showScreen?: boolean;
  showLegend?: boolean;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
}) {
  const { translate } = useLocale();

  const hasExternalSelection = selectedLabels.length > 0;

  const screenWidth = size === "xl" ? 600 : size === "lg" ? 500 : size === "md" ? 400 : 300;
  const screenHeight = size === "xl" ? 36 : size === "lg" ? 32 : size === "md" ? 28 : 24;

  const effectiveSeat = (rowLabel: string, seat: Seat): Seat => {
    const label = getSeatLabel(rowLabel, seat);
    return hasExternalSelection && selectedLabels.includes(label)
      ? { ...seat, status: "selected" as const }
      : seat;
  };

  /** One half-row as a CSS grid: `colBase` maps seat numbers to local columns. */
  const renderGridHalf = (
    row: SeatRow,
    seats: Seat[],
    span: number,
    colBase: number,
    keyPrefix: string,
  ) => {
    const gridStyle: CSSProperties = {
      gridTemplateColumns: `repeat(${span}, ${SEAT_TRACK_WIDTH_PX[size]}px)`,
      columnGap: `${SEAT_GRID_GAP_PX}px`,
      // Sweetbox cells are wider than their 2-track span; centering keeps the
      // overflow symmetric instead of colliding with the next seat.
      justifyItems: "center",
    };
    return (
      <div className="grid" style={gridStyle}>
        {seats.map((seat) => {
          // Seat numbers are 1-based and equal grid lines: left-half col c sits
          // on line c; right-half col c sits on line c - aisle.after.
          const localCol = seat.col - colBase;
          return (
            <div
              key={`${keyPrefix}-${seat.seatIds.join("-")}`}
              style={{
                gridColumn: `${localCol} / span ${seat.seatIds.length}`,
              }}
            >
              <SeatCell
                seat={effectiveSeat(row.label, seat)}
                onToggle={(cell) => onToggle(row.label, cell)}
                originalIndicator={originalLabels.includes(getSeatLabel(row.label, seat))}
                size={size}
              />
            </div>
          );
        })}
        {ghostSeatTracks(seats, span, colBase).map((track) => (
          <div
            key={`gap-${track}`}
            aria-hidden
            style={{
              gridColumn: `${track} / span 1`,
              width: SEAT_TRACK_WIDTH_PX[size],
            }}
            className={`flex items-center justify-center rounded-sm border border-dashed border-(--color-border)/60 ${SEAT_GHOST_HEIGHT_CLASS[size]} text-[10px] font-bold text-(--color-text-muted)/50`}
          >
            {track + colBase}
          </div>
        ))}
      </div>
    );
  };

  const renderPackedHalf = (row: SeatRow, seats: Seat[], keyPrefix: string) =>
    seats.map((seat, si) => {
      const label = getSeatLabel(row.label, seat);
      return (
        <SeatCell
          key={`${keyPrefix}-${si}`}
          seat={effectiveSeat(row.label, seat)}
          onToggle={(cell) => onToggle(row.label, cell)}
          originalIndicator={originalLabels.includes(label)}
          size={size}
        />
      );
    });

  return (
    <>
      {showScreen && (
        <div className="flex flex-col items-center gap-1 mb-4">
          <span className="text-2xs font-bold tracking-[0.2em] text-(--color-gold) uppercase">
            {translate("booking.common.screen")}
          </span>
          <svg
            width={screenWidth}
            height={screenHeight}
            viewBox={`0 0 ${screenWidth - 40} ${screenHeight}`}
            fill="none"
          >
            <path
              d={`M 2 ${screenHeight - 4} Q ${screenWidth / 2} 0 ${screenWidth - 2} ${screenHeight - 4}`}
              stroke="rgba(255,204,77,0.8)"
              strokeWidth="5"
            />
          </svg>
        </div>
      )}
      <div className="px-2 overflow-x-auto overscroll-x-contain scrollbar-hide">
        <div className="inline-flex flex-col justify-center gap-2 w-full">
          {rows.map((row) => {
            const aisle = row.aisle;
            return (
              <div key={row.label} className="flex items-center gap-1 justify-between">
                <span className="w-5 text-center text-xs font-bold text-(--color-text-muted) shrink-0">
                  {row.label}
                </span>

                {aisle ? (
                  renderGridHalf(row, row.segments[0] ?? [], aisle.after, 0, `${row.label}-L`)
                ) : (
                  <div className="flex gap-1.5">
                    {renderPackedHalf(row, row.segments[0] ?? [], `${row.label}-L`)}
                  </div>
                )}
                <div className="w-3 shrink-0" />
                {aisle ? (
                  renderGridHalf(
                    row,
                    row.segments[1] ?? [],
                    aisle.columns - aisle.after,
                    aisle.after,
                    `${row.label}-R`,
                  )
                ) : (
                  <div className="flex gap-1.5">
                    {renderPackedHalf(row, row.segments[1] ?? [], `${row.label}-R`)}
                  </div>
                )}

                <span className="w-5 text-center text-xs font-bold text-(--color-text-muted) shrink-0">
                  {row.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      {showLegend && <SeatLegend />}
    </>
  );
}
