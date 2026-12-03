import { describe, expect, it } from "vitest";

import type { Seat, SeatRow } from "@/features/booking/types";
import {
  clearGridSelection,
  getSeatLabel,
  restoreSelectedSeats,
  selectCellsByIds,
} from "@/features/booking/utils/seat";

function makeSeat(overrides: Partial<Seat> = {}): Seat {
  return {
    col: 1,
    kind: "available",
    status: "idle",
    seatIds: ["seat-1"],
    price: 50000,
    ...overrides,
  };
}

function makeGrid(): SeatRow[] {
  return [
    {
      label: "A",
      segments: [
        [
          makeSeat({ col: 1, seatIds: ["a1"] }),
          makeSeat({ col: 2, seatIds: ["a2"], status: "occupied" }),
        ],
        [makeSeat({ col: 3, seatIds: ["a3"] })],
      ],
    },
  ];
}

describe("getSeatLabel", () => {
  it("labels regular and VIP seats as row+col", () => {
    expect(getSeatLabel("A", makeSeat({ col: 7 }))).toBe("A7");
    expect(getSeatLabel("B", makeSeat({ col: 12, kind: "vip" }))).toBe("B12");
  });

  it("labels sweetbox cells with the pair suffix from pairId", () => {
    const sweetbox = makeSeat({
      kind: "sweetbox",
      col: 1,
      // pairId's first "-" segment is a namespace; the label takes the rest.
      pairId: "pair-2",
    });
    expect(getSeatLabel("A", sweetbox)).toBe("A(2)");
  });

  it("falls back to row+col for a sweetbox without pairId", () => {
    expect(getSeatLabel("C", makeSeat({ kind: "sweetbox", col: 4 }))).toBe("C4");
  });
});

describe("selectCellsByIds", () => {
  it("marks matching idle cells selected and leaves others untouched", () => {
    const result = selectCellsByIds(makeGrid(), new Set(["a1"]));
    expect(result[0].segments[0][0].status).toBe("selected");
    expect(result[0].segments[0][1].status).toBe("occupied");
    expect(result[0].segments[1][0].status).toBe("idle");
  });

  it("never re-marks occupied cells unless includeOccupied is set", () => {
    const without = selectCellsByIds(makeGrid(), new Set(["a2"]));
    expect(without[0].segments[0][1].status).toBe("occupied");

    const withOccupied = selectCellsByIds(makeGrid(), new Set(["a2"]), {
      includeOccupied: true,
    });
    expect(withOccupied[0].segments[0][1].status).toBe("selected");
  });

  it("returns the base array untouched for an empty selection", () => {
    const grid = makeGrid();
    expect(selectCellsByIds(grid, new Set())).toBe(grid);
  });
});

describe("restoreSelectedSeats", () => {
  it("re-marks saved seats by seatIds across rows", () => {
    const grid: SeatRow[] = [
      { label: "A", segments: [[makeSeat({ seatIds: ["x1"] }), makeSeat({ seatIds: ["x2"] })]] },
      { label: "B", segments: [[makeSeat({ seatIds: ["y1"] })]] },
    ];
    const restored = restoreSelectedSeats(grid, [{ seatIds: ["x2"] }, { seatIds: ["y1"] }]);
    expect(restored[0].segments[0][1].status).toBe("selected");
    expect(restored[1].segments[0][0].status).toBe("selected");
    expect(restored[0].segments[0][0].status).toBe("idle");
  });
});

describe("clearGridSelection", () => {
  it("drops every selected cell back to idle", () => {
    const grid = selectCellsByIds(makeGrid(), new Set(["a1"]));
    const cleared = clearGridSelection(grid);
    for (const row of cleared) {
      for (const segment of row.segments) {
        for (const cell of segment) {
          expect(cell.status).not.toBe("selected");
        }
      }
    }
    // Occupied cells keep their status — only selections are cleared.
    expect(cleared[0].segments[0][1].status).toBe("occupied");
  });
});
