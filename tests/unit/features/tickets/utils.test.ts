import { describe, expect, it } from "vitest";

import {
  formatDeadlineTime,
  getCancelErrorMessage,
  getModifyErrorMessage,
  getTransferErrorMessage,
  resolveModifyShowtimeId,
} from "@/features/tickets/utils";

const translate = (key: string) => `t:${key}`;

describe("getModifyErrorMessage", () => {
  it("maps known backend codes to locale keys", () => {
    expect(
      getModifyErrorMessage(translate, { message: "raw", code: "SEAT_TAKEN", status: 409 }),
    ).toBe("t:tickets.modify.error.seat_taken");
    expect(
      getModifyErrorMessage(translate, {
        message: "raw",
        code: "MODIFICATION_NOT_ALLOWED",
        status: 409,
      }),
    ).toBe("t:tickets.modify.error.window_closed");
  });

  it("keeps the server message for unmapped 4xx, hides it for 5xx", () => {
    expect(getModifyErrorMessage(translate, { message: "custom", status: 400 })).toBe("custom");
    expect(getModifyErrorMessage(translate, { message: "custom", status: 500 })).toBe(
      "t:error.description",
    );
    expect(getModifyErrorMessage(translate, { message: "custom" })).toBe("t:error.description");
  });
});

describe("getCancelErrorMessage", () => {
  it("maps the cancel-specific codes", () => {
    expect(
      getCancelErrorMessage(translate, { message: "raw", code: "REFUND_NOT_ALLOWED", status: 409 }),
    ).toBe("t:tickets.cancel.error.no_payment");
    expect(
      getCancelErrorMessage(translate, { message: "raw", code: "TICKET_NOT_ACTIVE", status: 409 }),
    ).toBe("t:tickets.cancel.error.not_active");
  });

  it("does not leak modify-only codes into cancel copy", () => {
    // SEAT_TAKEN is a modify code; cancel falls back to the server message on 4xx.
    expect(
      getCancelErrorMessage(translate, { message: "server says", code: "SEAT_TAKEN", status: 409 }),
    ).toBe("server says");
  });
});

describe("getTransferErrorMessage", () => {
  it("maps transfer codes including the actionable payment-in-progress one", () => {
    expect(
      getTransferErrorMessage(translate, {
        message: "raw",
        code: "TRANSFER_PAYMENT_IN_PROGRESS",
        status: 409,
      }),
    ).toBe("t:tickets.transfer.error.payment_in_progress");
    expect(
      getTransferErrorMessage(translate, {
        message: "raw",
        code: "RECIPIENT_NOT_FOUND",
        status: 404,
      }),
    ).toBe("t:tickets.transfer.error.recipient_not_found");
  });
});

describe("formatDeadlineTime", () => {
  it("formats an instant as HH:mm and returns empty for missing input", () => {
    const formatted = formatDeadlineTime("2026-06-15T14:30:00Z", "en");
    expect(formatted).toMatch(/^\d{2}:\d{2}$/);
    expect(formatDeadlineTime(null, "en")).toBe("");
    expect(formatDeadlineTime("junk", "en")).toBe("");
  });
});

describe("resolveModifyShowtimeId", () => {
  it("forces the ticket's own showtime for a seats-only change", () => {
    expect(resolveModifyShowtimeId("seats", "target-slot", "ticket-slot")).toBe("ticket-slot");
    expect(resolveModifyShowtimeId("seats", "target-slot", undefined)).toBe("");
  });

  it("prefers the target showtime for showtime/both changes", () => {
    expect(resolveModifyShowtimeId("showtime", "target-slot", "ticket-slot")).toBe("target-slot");
    expect(resolveModifyShowtimeId("both", "target-slot", "ticket-slot")).toBe("target-slot");
    expect(resolveModifyShowtimeId("both", undefined, "ticket-slot")).toBe("ticket-slot");
    expect(resolveModifyShowtimeId(null, undefined, undefined)).toBe("");
  });
});
