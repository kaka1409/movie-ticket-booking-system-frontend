"use client";

import { useEffect, useMemo, useState } from "react";
import { Armchair, Pencil } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLocale } from "@/contexts/LocaleContext";
import { Skeleton } from "@/components/ui/Skeleton";
import AdminButton from "@/app/(admin)/admin/components/shared/AdminButton";
import { formatVND, getRoomDisplayName, toUserFacingError } from "@/libs/utils";
import {
  ADMIN_SEAT_KIND_CELL_CLASS,
  ADMIN_SEAT_KIND_SWATCH_CLASS,
  seatKindOfTypeName,
  type AdminSeatKind,
} from "@/features/admin/utils/seat-kind";
import {
  getAdminRoomSeatLayoutAction,
  getAdminSeatTypesAction,
} from "@/features/admin/actions/cinemas.action";
import type {
  AdminCinemaRoom,
  AdminSeatLayout,
  AdminSeatLayoutSegment,
  AdminSeatType,
} from "@/features/admin/types";

interface DisplayCell {
  key: string;
  kind: AdminSeatKind;
  /** Seat number for singles, `start-end` range for a SweetBox pair cell. */
  label: string;
  title: string;
  /** First seat number covered — grid column when the layout has gaps. */
  col: number;
  /** Seat columns the cell spans (SweetBox pairs cover two). */
  span: number;
}

interface DisplayRow {
  label: string;
  left: DisplayCell[];
  right: DisplayCell[];
  /** Aisle boundary for gap-preserving layouts; absent = legacy packed rows. */
  aisle?: { after: number; columns: number };
}

/**
 * Mirrors the backend seat-map cell rules on the stored layout: a SweetBox
 * segment paints as ONE wide pair cell (`seatIds` cover the whole segment),
 * standard/VIP segments expand to single seats. The per-config cell arrays are
 * then folded into the same two half-rows `SeatGrid` renders, aisle included.
 */
function segmentToCells(rowLabel: string, segment: AdminSeatLayoutSegment): DisplayCell[] {
  const kind = seatKindOfTypeName(segment.seatTypeName);

  if (kind === "sweetbox" && segment.end - segment.start + 1 >= 2) {
    const range = `${segment.start}-${segment.end}`;
    return [
      {
        key: `${rowLabel}-${segment.start}-${segment.end}`,
        kind,
        label: range,
        title: `${rowLabel}(${range}) · ${segment.seatTypeName}`,
        col: segment.start,
        span: segment.end - segment.start + 1,
      },
    ];
  }

  const cells: DisplayCell[] = [];
  for (let seat = segment.start; seat <= segment.end; seat += 1) {
    cells.push({
      key: `${rowLabel}-${seat}`,
      kind,
      label: String(seat),
      title: `${rowLabel}${seat} · ${segment.seatTypeName}`,
      col: seat,
      span: 1,
    });
  }
  return cells;
}

/** Same fold as `adaptSeatMap`: >2 config segments split at the midpoint. */
function toHalfRows(segmentCells: DisplayCell[][]): [DisplayCell[], DisplayCell[]] {
  if (segmentCells.length <= 2) {
    return [segmentCells[0] ?? [], segmentCells[1] ?? []];
  }
  const middle = Math.ceil(segmentCells.length / 2);
  return [segmentCells.slice(0, middle).flat(), segmentCells.slice(middle).flat()];
}

/**
 * Aisle-aware split for layouts saved with `seatColumnCount`: cells carry real
 * seat numbers, so `col <= after` is left of the gutter and gaps never become
 * cells — the CSS grid below renders them as empty columns.
 */
function toAisleHalfRows(
  segmentCells: DisplayCell[][],
  after: number,
): [DisplayCell[], DisplayCell[]] {
  const cells = segmentCells.flat().sort((a, b) => a.col - b.col);
  return [cells.filter((cell) => cell.col <= after), cells.filter((cell) => cell.col > after)];
}

/** Track width = the diagram cells' fixed `w-14`; gap matches `gap-1.5`. */
const DIAGRAM_TRACK_PX = 56;
const DIAGRAM_GRID_GAP_PX = 6;

/** Local track indexes (1..span) no cell covers — painted as ghost placeholders. */
function ghostTracks(cells: DisplayCell[], span: number, colBase: number): number[] {
  const covered = new Set<number>();
  for (const cell of cells) {
    const start = cell.col - colBase;
    for (let offset = 0; offset < cell.span; offset += 1) covered.add(start + offset);
  }
  const tracks: number[] = [];
  for (let track = 1; track <= span; track += 1) {
    if (!covered.has(track)) tracks.push(track);
  }
  return tracks;
}

/**
 * Read-only seat map for one room, drawn with the public booking vocabulary:
 * curved screen, two half-rows around an aisle, canonical Standard/VIP/
 * SweetBox colours and SweetBox pair cells. The layout arrives segment-encoded
 * (`start..end` sharing a seat type); colours no longer depend on seat-type id.
 */
export default function RoomSeatDiagram({
  room,
  onEditLayout,
  onOpenSeatTypes,
}: {
  room: AdminCinemaRoom;
  onEditLayout: () => void;
  onOpenSeatTypes: () => void;
}) {
  const { translate, locale } = useLocale();
  const { token } = useAuth();

  const [seatTypes, setSeatTypes] = useState<AdminSeatType[] | null>(null);
  const [layout, setLayout] = useState<AdminSeatLayout | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  const roomId = room.id;
  const isLoading = seatTypes === null && loadError === null;

  /* Room switches reset the fetch state during render (React's adjust-state-on-
     prop-change pattern) so the effect below only talks to the network. */
  const fetchSignature = `${roomId}-${token ?? ""}`;
  const [syncedSignature, setSyncedSignature] = useState(fetchSignature);
  if (fetchSignature !== syncedSignature) {
    setSyncedSignature(fetchSignature);
    setSeatTypes(null);
    setLayout(null);
    setLoadError(null);
  }

  useEffect(() => {
    if (!token) return;

    let cancelled = false;

    Promise.all([getAdminSeatTypesAction(token), getAdminRoomSeatLayoutAction(token, roomId)])
      .then(([typesResult, layoutResult]) => {
        if (cancelled) return;

        if (!typesResult.success) {
          setLoadError(
            toUserFacingError(
              { status: typesResult.status, message: typesResult.error },
              translate,
            ),
          );
          return;
        }
        if (!layoutResult.success) {
          setLoadError(
            toUserFacingError(
              { status: layoutResult.status, message: layoutResult.error },
              translate,
            ),
          );
          return;
        }

        setSeatTypes(typesResult.data);
        setLayout(layoutResult.data);
      })
      .catch(() => {
        // A rejected action must still clear the skeleton — without this the
        // diagram spins forever because `isLoading` never flips off.
        if (!cancelled) setLoadError(translate("admin.common.load_failed"));
      });

    return () => {
      cancelled = true;
    };
  }, [token, roomId, translate]);

  const diagramRows = useMemo<DisplayRow[]>(() => {
    if (!layout) return [];

    const columnCount = layout.seatColumnCount;
    const aisle =
      typeof columnCount === "number" && columnCount > 0
        ? { after: Math.ceil(columnCount / 2), columns: columnCount }
        : null;

    return layout.rows.map((row) => {
      const segmentCells = row.segments.map((segment) => segmentToCells(row.rowLabel, segment));
      const [left, right] = aisle
        ? toAisleHalfRows(segmentCells, aisle.after)
        : toHalfRows(segmentCells);
      return { label: row.rowLabel, left, right, ...(aisle ? { aisle } : {}) };
    });
  }, [layout]);

  const hasLayout = layout !== null && layout.rows.length > 0;

  return (
    <div className="select-none">
      <div className="flex flex-wrap items-center gap-2 px-4 py-3">
        <h3 className="text-xs font-extrabold tracking-tight text-(--color-text-primary)">
          {translate("admin.rooms.seat_diagram")} — {getRoomDisplayName(room, locale)}
        </h3>
        <div className="ml-auto flex items-center gap-2">
          <AdminButton size="sm" variant="outline" icon={Armchair} onClick={onOpenSeatTypes}>
            {translate("admin.seatTypes.title")}
          </AdminButton>
          <AdminButton size="sm" variant="ghost" icon={Pencil} onClick={onEditLayout}>
            {translate("admin.rooms.edit_layout")}
          </AdminButton>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-2 p-4">
          <Skeleton className="mx-auto h-6 w-3/4 rounded-full" />
          {Array.from({ length: 4 }).map((_, index) => (
            <Skeleton key={index} className="h-14 w-full rounded-sm" />
          ))}
        </div>
      ) : loadError ? (
        <p className="px-4 py-8 text-center text-[11px] text-(--color-danger)">{loadError}</p>
      ) : !hasLayout ? (
        <div className="flex flex-col items-center gap-3 px-4 py-8 text-center">
          <p className="text-[11px] text-(--color-text-muted)">
            {translate("admin.rooms.no_layout")}
          </p>
          <AdminButton size="sm" variant="outline" icon={Pencil} onClick={onEditLayout}>
            {translate("admin.rooms.edit_layout")}
          </AdminButton>
        </div>
      ) : (
        <div className="overflow-x-auto overscroll-x-contain p-4 scrollbar-hide">
          <div className="mx-auto mb-5 flex max-w-2xl flex-col items-center gap-1.5">
            <span className="text-xs font-bold tracking-[0.2em] text-(--color-gold) uppercase">
              {translate("admin.seatLayout.screen")}
            </span>
            <svg width={300} height={24} viewBox="0 0 300 24" fill="none" aria-hidden>
              <path d="M 2 20 Q 150 0 298 20" stroke="rgba(255,204,77,0.8)" strokeWidth="5" />
            </svg>
          </div>

          <div className="mx-auto max-w-3xl">
            <div className="inline-flex flex-col justify-center gap-2 w-full">
              {diagramRows.map((row) => {
                const renderCell = (cell: DisplayCell) => (
                  <span
                    key={cell.key}
                    title={cell.title}
                    className={`flex items-center justify-center select-none ${ADMIN_SEAT_KIND_CELL_CLASS[cell.kind]}`}
                  >
                    {cell.label}
                  </span>
                );

                const renderHalf = (cells: DisplayCell[], span: number, colBase: number) =>
                  row.aisle ? (
                    <div
                      className="grid"
                      style={{
                        gridTemplateColumns: `repeat(${span}, ${DIAGRAM_TRACK_PX}px)`,
                        columnGap: `${DIAGRAM_GRID_GAP_PX}px`,
                        justifyItems: "center",
                      }}
                    >
                      {cells.map((cell) => (
                        <div
                          key={cell.key}
                          style={{
                            gridColumn: `${cell.col - colBase} / span ${cell.span}`,
                          }}
                        >
                          {renderCell(cell)}
                        </div>
                      ))}
                      {ghostTracks(cells, span, colBase).map((track) => (
                        <div
                          key={`gap-${track}`}
                          aria-hidden
                          style={{ gridColumn: `${track} / span 1` }}
                          className="flex h-14 w-14 items-center justify-center rounded-sm border border-dashed border-(--color-border)/60 text-[11px] font-bold text-(--color-text-muted)/50"
                        >
                          {track + colBase}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="flex gap-1.5">{cells.map(renderCell)}</div>
                  );

                return (
                  <div key={row.label} className="flex items-center gap-1 justify-between">
                    <span className="w-5 shrink-0 text-center text-xs font-bold text-(--color-text-muted)">
                      {row.label}
                    </span>
                    {row.aisle
                      ? renderHalf(row.left, row.aisle.after, 0)
                      : renderHalf(row.left, 0, 0)}
                    <div className="w-3 shrink-0" />
                    {row.aisle
                      ? renderHalf(row.right, row.aisle.columns - row.aisle.after, row.aisle.after)
                      : renderHalf(row.right, 0, 0)}
                    <span className="w-5 shrink-0 text-center text-xs font-bold text-(--color-text-muted)">
                      {row.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mx-auto mt-5 flex max-w-3xl flex-wrap items-center gap-4 border-t border-(--color-border) pt-4">
            {(seatTypes ?? []).map((type) => {
              const kind = seatKindOfTypeName(type.name);
              return (
                <span
                  key={type.id}
                  className="flex items-center gap-2 text-xs text-(--color-text-muted)"
                >
                  <span
                    className={`inline-block h-4 w-4 rounded-sm ${ADMIN_SEAT_KIND_SWATCH_CLASS[kind]}`}
                  />
                  {type.name}
                  <span className="tabular-nums">{formatVND(type.basePrice, locale)}</span>
                </span>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
