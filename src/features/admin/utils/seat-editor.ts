import type { AdminSeatLayoutInput, AdminSeatLayoutRowInput, AdminSeatType } from "../types";
import { seatKindOfTypeName, type AdminSeatKind } from "./seat-kind";

/** One physical seat inside a grid editor row. */
export interface EditorSeat {
  id: string;
  typeId: string;
}

/**
 * A grid editor row: `seats[i]` is grid column `i` → seat number `i + 1` once
 * saved, `null` = unpainted column that persists as a gap between segments.
 */
export interface EditorRow {
  id: string;
  label: string;
  seats: (EditorSeat | null)[];
}

export interface SeatEditorMaps {
  kindById: Map<string, AdminSeatKind>;
  typeById: Map<string, AdminSeatType>;
}

export type SeatLayoutPayloadResult =
  { ok: true; payload: AdminSeatLayoutInput } | { ok: false; error: SeatLayoutError };

export type SeatLayoutError =
  | "no_seats"
  | "row_label_required"
  | "row_label_too_long"
  | "row_label_duplicate"
  | "sweetbox_pair"
  | "too_many_segments"
  | "too_many_rows";

const MAX_PAYLOAD_ROWS = 30;
const MAX_SEGMENTS_PER_ROW = 20;
const MAX_ROW_LABEL_LENGTH = 4;

function createEditorId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `seat-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function createEditorSeat(typeId: string): EditorSeat {
  return { id: createEditorId(), typeId };
}

function createEditorRow(label: string, seats: (EditorSeat | null)[] = []): EditorRow {
  return { id: createEditorId(), label, seats };
}

export function seatKindOfTypeId(typeId: string, maps: SeatEditorMaps): AdminSeatKind {
  return maps.kindById.get(typeId) ?? "available";
}

/**
 * Grid editor rows → backend segment payload, with client-side rule checks.
 * Seat numbers are grid positions (column + 1), never compacted: a `null` cell
 * splits a same-type run into two segments, which is how aisle gaps persist.
 */
export function buildSeatLayoutPayload(
  rows: EditorRow[],
  maps: SeatEditorMaps,
): SeatLayoutPayloadResult {
  const payloadRows: AdminSeatLayoutRowInput[] = [];
  const seenLabels = new Set<string>();

  for (const row of rows) {
    const label = row.label.trim();
    const hasSeats = row.seats.some((seat) => seat !== null);

    if (!label) {
      if (hasSeats) return { ok: false, error: "row_label_required" };
      continue;
    }
    if (label.length > MAX_ROW_LABEL_LENGTH) {
      if (hasSeats) return { ok: false, error: "row_label_too_long" };
      continue;
    }

    const labelKey = label.toUpperCase();
    if (seenLabels.has(labelKey)) {
      if (hasSeats) return { ok: false, error: "row_label_duplicate" };
      continue;
    }
    seenLabels.add(labelKey);

    if (!hasSeats) continue;

    const segments: NonNullable<AdminSeatLayoutRowInput["segments"]> = [];
    // Seat numbers 1..aisleAfter sit left of the center aisle; a SweetBox pair
    // may never straddle it (same boundary the painter pairs within).
    const aisleAfter = Math.ceil(row.seats.length / 2);
    let col = 0;

    while (col < row.seats.length) {
      const seat = row.seats[col];
      if (!seat) {
        col += 1;
        continue;
      }
      const typeId = seat.typeId;
      let runEnd = col + 1;
      while (runEnd < row.seats.length && row.seats[runEnd]?.typeId === typeId) {
        runEnd += 1;
      }

      const runLength = runEnd - col;
      const kind = seatKindOfTypeId(typeId, maps);

      if (kind === "sweetbox") {
        if (runLength % 2 !== 0) {
          return { ok: false, error: "sweetbox_pair" };
        }
        for (let pairCol = col; pairCol < runEnd; pairCol += 2) {
          // Pair covers seat numbers pairCol+1 and pairCol+2; straddling the
          // aisle means the first seat IS the last left-half number.
          if (pairCol + 1 === aisleAfter) {
            return { ok: false, error: "sweetbox_pair" };
          }
          segments.push({
            start: pairCol + 1,
            end: pairCol + 2,
            seatTypeId: typeId,
          });
        }
      } else {
        segments.push({
          start: col + 1,
          end: runEnd,
          seatTypeId: typeId,
        });
      }

      col = runEnd;
    }

    if (segments.length > MAX_SEGMENTS_PER_ROW) {
      return { ok: false, error: "too_many_segments" };
    }

    payloadRows.push({ rowLabel: label, segments });
  }

  if (payloadRows.length === 0) return { ok: false, error: "no_seats" };
  if (payloadRows.length > MAX_PAYLOAD_ROWS) {
    return { ok: false, error: "too_many_rows" };
  }

  return { ok: true, payload: { rows: payloadRows } };
}

/** Seat-type name for titles/tooltips; falls back to the raw id. */
export function seatTypeNameById(typeId: string, maps: SeatEditorMaps): string {
  return maps.typeById.get(typeId)?.name ?? typeId;
}

export function mapsFromSeatTypes(seatTypes: AdminSeatType[]): SeatEditorMaps {
  return {
    kindById: new Map(seatTypes.map((type) => [type.id, seatKindOfTypeName(type.name)])),
    typeById: new Map(seatTypes.map((type) => [type.id, type])),
  };
}

/* ── Grid painter adapter ──────────────────────────────────────────────
 * The editor paints a fixed rows×cols grid; seat number = column + 1, so
 * unpainted columns persist as gaps — nothing is compacted on save.
 */

export type EditorGrid = Map<string, string>;

export function gridKey(row: number, col: number): string {
  return `${row}:${col}`;
}

/**
 * Column pair a SweetBox seat occupies. Pairs are aligned inside each aisle
 * half (left = cols `0..middle-1`, right = `middle..colCount-1`,
 * `middle = ceil(colCount / 2)`), so a pair can never straddle the gutter.
 * A half with an odd column count leaves its trailing column unpaired —
 * painting it yields a lone cell the payload validation rejects.
 */
function sweetBoxPairColumns(col: number, colCount: number): number[] {
  const middle = Math.ceil(colCount / 2);
  const halfStart = col < middle ? 0 : middle;
  const halfEnd = col < middle ? middle : colCount;
  const partner = (col - halfStart) % 2 === 0 ? col + 1 : col - 1;
  return partner >= halfStart && partner < halfEnd ? [col, partner] : [col];
}

function gridCellKind(typeId: string | undefined, maps: SeatEditorMaps) {
  return typeId ? seatKindOfTypeId(typeId, maps) : null;
}

/**
 * Apply the brush to one grid cell. SweetBox always paints/erases/converts its
 * aligned column pair so a lone SweetBox seat cannot be produced.
 */
export function applyBrushToGrid(
  cells: EditorGrid,
  row: number,
  col: number,
  brushId: string | null,
  maps: SeatEditorMaps,
  colCount: number,
): EditorGrid {
  const key = gridKey(row, col);
  const next = new Map(cells);
  const existing = next.get(key);

  if (brushId === null) {
    next.delete(key);
    if (gridCellKind(existing, maps) === "sweetbox") {
      for (const partner of sweetBoxPairColumns(col, colCount)) {
        if (partner === col) continue;
        const partnerKey = gridKey(row, partner);
        if (gridCellKind(next.get(partnerKey), maps) === "sweetbox") {
          next.delete(partnerKey);
        }
      }
    }
    return next;
  }

  const targetKind = seatKindOfTypeId(brushId, maps);

  if (targetKind === "sweetbox") {
    for (const partner of sweetBoxPairColumns(col, colCount)) {
      next.set(gridKey(row, partner), brushId);
    }
    return next;
  }

  const wasSweetBox = gridCellKind(existing, maps) === "sweetbox";
  next.set(key, brushId);
  if (wasSweetBox) {
    for (const partner of sweetBoxPairColumns(col, colCount)) {
      if (partner === col) continue;
      const partnerKey = gridKey(row, partner);
      if (gridCellKind(next.get(partnerKey), maps) === "sweetbox") {
        next.set(partnerKey, brushId);
      }
    }
  }
  return next;
}

/** Painted grid → grid editor rows; unpainted columns stay `null` (gaps). */
export function gridToEditorRows(
  cells: EditorGrid,
  rowCount: number,
  colCount: number,
  rowLabels: string[],
): EditorRow[] {
  const rows: EditorRow[] = [];

  for (let row = 0; row < rowCount; row += 1) {
    const seats: (EditorSeat | null)[] = [];
    for (let col = 0; col < colCount; col += 1) {
      const typeId = cells.get(gridKey(row, col));
      seats.push(typeId ? createEditorSeat(typeId) : null);
    }
    rows.push(createEditorRow(rowLabels[row] ?? "", seats));
  }

  return rows;
}
