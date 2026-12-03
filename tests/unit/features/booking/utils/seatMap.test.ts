import { describe, expect, it } from "vitest";

import type { SeatMapCell, SeatMapResponse } from "@/features/booking/types";
import { adaptSeatMap } from "@/features/booking/utils/seatMap";

function makeCell(overrides: Partial<SeatMapCell> = {}): SeatMapCell {
  return {
    id: "cell-1",
    seatIds: ["seat-uuid-1"],
    label: "A1",
    col: 1,
    kind: "standard",
    status: "idle",
    price: 60000,
    ...overrides,
  };
}

function makeResponse(
  rows: SeatMapResponse["rows"],
  seatColumnCount?: number | null,
): SeatMapResponse {
  return {
    showtimeId: "show-1",
    rows,
    ...(seatColumnCount !== undefined ? { seatColumnCount } : {}),
    seatPrices: { standard: 60000, vip: 90000, sweetbox: 200000 },
    maxSeatsPerBooking: 6,
    holdTtlSeconds: 300,
  };
}

describe("adaptSeatMap", () => {
  it("maps backend kinds to the FE vocabulary and renames standard pricing", () => {
    const adapted = adaptSeatMap(
      makeResponse([
        {
          label: "A",
          segments: [
            [makeCell({ kind: "standard" }), makeCell({ kind: "vip", col: 2, seatIds: ["v1"] })],
            [makeCell({ kind: "sweetbox", col: 3, seatIds: ["s1", "s2"], pairId: "p-1" })],
          ],
        },
      ]),
    );

    const [left, right] = adapted.rows[0].segments;
    expect(left[0].kind).toBe("available");
    expect(left[1].kind).toBe("vip");
    expect(right[0].kind).toBe("sweetbox");
    expect(right[0].pairId).toBe("p-1");
    expect(right[0].seatIds).toEqual(["s1", "s2"]);

    expect(adapted.seatPrices).toEqual({ available: 60000, vip: 90000, sweetbox: 200000 });
    expect(adapted.maxSeats).toBe(6);
    expect(adapted.holdTtlSeconds).toBe(300);
  });

  it("folds extra config segments into the two half-row segments SeatGrid expects", () => {
    const adapted = adaptSeatMap(
      makeResponse([
        {
          label: "A",
          segments: [
            [makeCell({ col: 1 })],
            [makeCell({ col: 2 })],
            [makeCell({ col: 3 })],
            [makeCell({ col: 4 })],
          ],
        },
      ]),
    );

    expect(adapted.rows[0].segments).toHaveLength(2);
    // ceil(4/2) = 2 → first half gets segments 0-1, second gets 2-3.
    expect(adapted.rows[0].segments[0].map((seat) => seat.col)).toEqual([1, 2]);
    expect(adapted.rows[0].segments[1].map((seat) => seat.col)).toEqual([3, 4]);
  });

  it("pads missing segments with empty halves", () => {
    const adapted = adaptSeatMap(makeResponse([{ label: "Z", segments: [[makeCell()]] }]));
    expect(adapted.rows[0].segments[0]).toHaveLength(1);
    expect(adapted.rows[0].segments[1]).toEqual([]);
  });

  it("splits aisle-aware layouts by seat number and preserves gaps", () => {
    // seatColumnCount 8 → aisleAfter 4; segments cover seats 1-2 and 5-6,
    // leaving real gaps at 3-4 (left) and 7-8 (right).
    const adapted = adaptSeatMap(
      makeResponse(
        [
          {
            label: "A",
            segments: [
              [makeCell({ col: 1 }), makeCell({ col: 2, seatIds: ["s2"] })],
              [makeCell({ col: 5, seatIds: ["s5"] }), makeCell({ col: 6, seatIds: ["s6"] })],
            ],
          },
        ],
        8,
      ),
    );

    const row = adapted.rows[0];
    expect(row.aisle).toEqual({ after: 4, columns: 8 });
    expect(row.segments[0].map((seat) => seat.col)).toEqual([1, 2]);
    expect(row.segments[1].map((seat) => seat.col)).toEqual([5, 6]);
  });

  it("keeps cells sorted by column inside each aisle half", () => {
    const adapted = adaptSeatMap(
      makeResponse(
        [
          {
            label: "A",
            segments: [
              [makeCell({ col: 6, seatIds: ["s6"] }), makeCell({ col: 5, seatIds: ["s5"] })],
            ],
          },
        ],
        8,
      ),
    );

    expect(adapted.rows[0].segments[1].map((seat) => seat.col)).toEqual([5, 6]);
  });

  it("treats null seatColumnCount as a legacy layout (fold path, no aisle)", () => {
    const adapted = adaptSeatMap(
      makeResponse(
        [
          {
            label: "A",
            segments: [
              [makeCell({ col: 1 })],
              [makeCell({ col: 2 })],
              [makeCell({ col: 3 })],
              [makeCell({ col: 4 })],
            ],
          },
        ],
        null,
      ),
    );

    expect(adapted.rows[0].aisle).toBeUndefined();
    expect(adapted.rows[0].segments[0].map((seat) => seat.col)).toEqual([1, 2]);
    expect(adapted.rows[0].segments[1].map((seat) => seat.col)).toEqual([3, 4]);
  });
});
