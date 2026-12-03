/* ─── Seat Types ─────────────────────────────────────────── */

export type SeatKind = "available" | "vip" | "sweetbox";
export type SeatStatus = "idle" | "selected" | "occupied";

export interface Seat {
  col: number;
  kind: SeatKind;
  status: SeatStatus;
  pairId?: string;
  /** Backend seat UUIDs — one per chair; a sweetbox cell carries its pair. */
  seatIds: string[];
  /** Price of this cell; a sweetbox cell covers both chairs of the pair. */
  price: number;
}

export interface SeatRow {
  label: string;
  segments: Seat[][];
  /**
   * Aisle-aware layout (set when the room persisted `seatColumnCount`):
   * `after` = last seat number left of the aisle (`ceil(columns / 2)`),
   * `columns` = total grid width. Absent = legacy layout, rendered packed.
   */
  aisle?: { after: number; columns: number };
}

export interface SeatPrice {
  available: number;
  vip: number;
  sweetbox: number;
}
