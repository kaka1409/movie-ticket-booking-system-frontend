import { describe, expect, it } from "vitest";

import type { AdminSeatType } from "@/features/admin/types";
import {
  applyBrushToGrid,
  buildSeatLayoutPayload,
  gridKey,
  gridToEditorRows,
  mapsFromSeatTypes,
  type EditorGrid,
  type EditorRow,
  type SeatEditorMaps,
} from "@/features/admin/utils/seat-editor";

const STANDARD: AdminSeatType = {
  id: "type-standard",
  name: "Standard",
  basePrice: 60000,
  seatCount: 0,
  configCount: 0,
};
const VIP: AdminSeatType = { ...STANDARD, id: "type-vip", name: "VIP" };
const SWEETBOX: AdminSeatType = {
  ...STANDARD,
  id: "type-sweetbox",
  name: "SweetBox",
};

const MAPS: SeatEditorMaps = mapsFromSeatTypes([STANDARD, VIP, SWEETBOX]);

let seatCounter = 0;
function seat(typeId: string | null) {
  seatCounter += 1;
  return typeId === null ? null : { id: `seat-${seatCounter}`, typeId };
}

/** Build an editor row from a compact spec: `S`/`V`/`B` painted, `.` gap. */
function rowFromSpec(label: string, spec: string): EditorRow {
  const typeByChar: Record<string, string> = {
    S: STANDARD.id,
    V: VIP.id,
    B: SWEETBOX.id,
  };
  return {
    id: `row-${label}`,
    label,
    seats: [...spec].map((char) => seat(char === "." ? null : typeByChar[char])),
  };
}

describe("buildSeatLayoutPayload", () => {
  it("keeps seat numbers at grid positions — gaps split segments", () => {
    // 8 columns: seats 1-2 and 5-6 painted, 3-4 and 7-8 empty.
    const result = buildSeatLayoutPayload([rowFromSpec("A", "SS..SS..")], MAPS);

    expect(result).toEqual({
      ok: true,
      payload: {
        rows: [
          {
            rowLabel: "A",
            segments: [
              { start: 1, end: 2, seatTypeId: STANDARD.id },
              { start: 5, end: 6, seatTypeId: STANDARD.id },
            ],
          },
        ],
      },
    });
  });

  it("splits a same-type run across a gap into two segments", () => {
    const result = buildSeatLayoutPayload([rowFromSpec("A", "S.S")], MAPS);

    const segments = result.ok ? result.payload.rows?.[0]?.segments : null;
    expect(segments).toEqual([
      { start: 1, end: 1, seatTypeId: STANDARD.id },
      { start: 3, end: 3, seatTypeId: STANDARD.id },
    ]);
  });

  it("emits one segment per consecutive same-type run across the aisle", () => {
    // 12 cols → aisle after seat 6; seats 5-8 same type stay ONE segment:
    // numbering flows continuously across the gutter, the aisle is not a column.
    const result = buildSeatLayoutPayload([rowFromSpec("A", "....SSSS....")], MAPS);

    const segments = result.ok ? result.payload.rows?.[0]?.segments : null;
    expect(segments).toEqual([{ start: 5, end: 8, seatTypeId: STANDARD.id }]);
  });

  it("turns a SweetBox run into 2-seat segments", () => {
    // 12 cols → aisleAfter 6; pairs cover seats 3-4 and 5-6, both left-half.
    const result = buildSeatLayoutPayload([rowFromSpec("A", "..BBBB......")], MAPS);

    const segments = result.ok ? result.payload.rows?.[0]?.segments : null;
    expect(segments).toEqual([
      { start: 3, end: 4, seatTypeId: SWEETBOX.id },
      { start: 5, end: 6, seatTypeId: SWEETBOX.id },
    ]);
  });

  it("rejects an odd-length SweetBox run", () => {
    const result = buildSeatLayoutPayload([rowFromSpec("A", "...B......")], MAPS);
    expect(result).toEqual({ ok: false, error: "sweetbox_pair" });
  });

  it("rejects a SweetBox pair straddling the aisle", () => {
    // 12 cols → aisleAfter = 6; a pair covering seats 6-7 straddles it.
    // Hand-built row: sweetbox at cols 5-6 (seats 6-7).
    const straddling: EditorRow = {
      id: "row-straddle",
      label: "A",
      seats: Array.from({ length: 12 }, (_, index) =>
        index === 5 || index === 6 ? seat(SWEETBOX.id) : null,
      ),
    };
    expect(buildSeatLayoutPayload([straddling], MAPS)).toEqual({
      ok: false,
      error: "sweetbox_pair",
    });
  });

  it("still rejects duplicate row labels and over-long labels", () => {
    const dup = buildSeatLayoutPayload([rowFromSpec("A", "S"), rowFromSpec("a", "S")], MAPS);
    expect(dup).toEqual({ ok: false, error: "row_label_duplicate" });

    const long = buildSeatLayoutPayload([rowFromSpec("ABCDE", "S")], MAPS);
    expect(long).toEqual({ ok: false, error: "row_label_too_long" });
  });
});

describe("applyBrushToGrid", () => {
  it("paints a SweetBox pair inside the left half without crossing the aisle", () => {
    // colCount 12 → middle 6; clicking col 4 pairs (4,5), clicking col 5 pairs (4,5).
    let cells: EditorGrid = new Map();
    cells = applyBrushToGrid(cells, 0, 4, SWEETBOX.id, MAPS, 12);
    expect(cells.get(gridKey(0, 4))).toBe(SWEETBOX.id);
    expect(cells.get(gridKey(0, 5))).toBe(SWEETBOX.id);
    expect(cells.has(gridKey(0, 6))).toBe(false);
  });

  it("pairs within the right half starting at the middle column", () => {
    const cells = applyBrushToGrid(new Map(), 0, 6, SWEETBOX.id, MAPS, 12);
    expect(cells.get(gridKey(0, 6))).toBe(SWEETBOX.id);
    expect(cells.get(gridKey(0, 7))).toBe(SWEETBOX.id);
    expect(cells.has(gridKey(0, 5))).toBe(false);
  });

  it("erasing one SweetBox cell clears its pair", () => {
    let cells: EditorGrid = applyBrushToGrid(new Map(), 0, 4, SWEETBOX.id, MAPS, 12);
    cells = applyBrushToGrid(cells, 0, 4, null, MAPS, 12);
    expect(cells.size).toBe(0);
  });
});

describe("gridToEditorRows", () => {
  it("keeps unpainted columns as null gaps", () => {
    const cells: EditorGrid = new Map([
      [gridKey(0, 0), STANDARD.id],
      [gridKey(0, 4), STANDARD.id],
    ]);
    const rows = gridToEditorRows(cells, 1, 6, ["A"]);

    expect(rows[0].seats.map((seat) => (seat ? seat.typeId : null))).toEqual([
      STANDARD.id,
      null,
      null,
      null,
      STANDARD.id,
      null,
    ]);
  });
});
