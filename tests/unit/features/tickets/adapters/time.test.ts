import { describe, expect, it } from "vitest";

import { buildShowtimeEnd, buildShowtimeStart } from "@/features/tickets/adapters/time";

describe("buildShowtimeStart", () => {
  it("composes YYYY-MM-DD + HH:mm into a local Date", () => {
    const start = buildShowtimeStart("2026-11-10", "20:00");
    expect(start.getFullYear()).toBe(2026);
    expect(start.getMonth()).toBe(10); // November, 0-based
    expect(start.getDate()).toBe(10);
    expect(start.getHours()).toBe(20);
    expect(start.getMinutes()).toBe(0);
  });
});

describe("buildShowtimeEnd", () => {
  it("returns the same-day end when endTime is after startTime", () => {
    const startMs = buildShowtimeStart("2026-11-10", "19:00").getTime();
    const endMs = buildShowtimeEnd("2026-11-10", "21:30", startMs);
    expect(endMs).toBe(buildShowtimeStart("2026-11-10", "21:30").getTime());
  });

  it("rolls past midnight when the screening ends after endTime < startTime", () => {
    const startMs = buildShowtimeStart("2026-11-10", "23:30").getTime();
    const endMs = buildShowtimeEnd("2026-11-10", "01:00", startMs);
    expect(endMs).toBe(buildShowtimeStart("2026-11-11", "01:00").getTime());
    expect(endMs).toBeGreaterThan(startMs);
  });

  it("treats an end equal to the start as next-day rather than zero-length", () => {
    const startMs = buildShowtimeStart("2026-11-10", "20:00").getTime();
    const endMs = buildShowtimeEnd("2026-11-10", "20:00", startMs);
    expect(endMs).toBe(buildShowtimeStart("2026-11-11", "20:00").getTime());
  });
});
