import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import {
  formatCalendarDate,
  formatDate,
  formatDateOnly,
  formatDayOfMonth,
  formatRelativeTime,
  formatShowtimeWallClock,
  toDateInputValue,
  todayInCinemaZone,
} from "@/libs/date";

describe("formatDateOnly", () => {
  it("renders local parts as YYYY-MM-DD with zero padding", () => {
    expect(formatDateOnly(new Date(2026, 0, 5))).toBe("2026-01-05");
    expect(formatDateOnly(new Date(2026, 11, 31))).toBe("2026-12-31");
  });
});

describe("todayInCinemaZone", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns the cinema-zone calendar day, not the UTC day", () => {
    // 20:00 UTC is already the next day 03:00 in Asia/Ho_Chi_Minh (UTC+7).
    vi.setSystemTime(new Date("2026-06-15T20:00:00Z"));
    expect(todayInCinemaZone()).toBe("2026-06-16");
  });

  it("keeps the same day when both zones agree", () => {
    vi.setSystemTime(new Date("2026-06-15T10:00:00Z"));
    expect(todayInCinemaZone()).toBe("2026-06-15");
  });
});

describe("formatDayOfMonth", () => {
  it("zero-pads numbers and string chip values", () => {
    expect(formatDayOfMonth(1)).toBe("01");
    expect(formatDayOfMonth(15)).toBe("15");
    expect(formatDayOfMonth("9")).toBe("09");
  });
});

describe("toDateInputValue", () => {
  it("keeps only the calendar-day portion of an ISO timestamp", () => {
    expect(toDateInputValue("1999-05-12T00:00:00.000Z")).toBe("1999-05-12");
    expect(toDateInputValue("1999-05-12")).toBe("1999-05-12");
  });

  it("returns empty for missing or unparseable input", () => {
    expect(toDateInputValue(null)).toBe("");
    expect(toDateInputValue(undefined)).toBe("");
    expect(toDateInputValue("")).toBe("");
    expect(toDateInputValue("not-a-date")).toBe("");
  });
});

describe("formatCalendarDate", () => {
  it("renders a YYYY-MM-DD day in the requested locale without timezone drift", () => {
    expect(formatCalendarDate("2026-10-04", "en")).toBe("Oct 4, 2026");
    expect(formatCalendarDate("2026-10-04", "vn")).toBe("4 thg 10, 2026");
  });

  it("returns empty for missing or malformed input", () => {
    expect(formatCalendarDate(null, "en")).toBe("");
    expect(formatCalendarDate(undefined, "vn")).toBe("");
    expect(formatCalendarDate("2026/10/04", "en")).toBe("");
    expect(formatCalendarDate("2026-10-04T00:00:00Z", "en")).toBe("");
  });
});

describe("formatShowtimeWallClock", () => {
  it("composes date and HH:mm as wall clock in both locales", () => {
    const en = formatShowtimeWallClock("2026-11-10", "20:00", "en");
    expect(en).toContain("Nov 10");
    expect(en).toContain("20:00");

    const vn = formatShowtimeWallClock("2026-11-10", "20:00", "vn");
    expect(vn).toContain("20:00");
    expect(vn).not.toBe(en);
  });
});

describe("formatDate", () => {
  it("formats a parseable instant and returns empty for junk", () => {
    expect(formatDate("2026-10-04T12:00:00Z", "en")).toBe("Oct 4, 2026");
    expect(formatDate("not-a-date", "en")).toBe("");
  });
});

describe("formatRelativeTime", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date("2026-06-15T12:00:00Z"));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("picks the largest fitting unit", () => {
    expect(formatRelativeTime("2026-06-12T12:00:00Z", "en")).toBe("3 days ago");
    expect(formatRelativeTime("2026-06-15T09:00:00Z", "en")).toBe("3 hours ago");
    expect(formatRelativeTime("2026-06-15T11:59:00Z", "en")).toBe("1 minute ago");
    // numeric:"auto" renders exact week multiples as "next week".
    expect(formatRelativeTime("2026-06-22T12:00:00Z", "en")).toBe("next week");
    expect(formatRelativeTime("2026-06-20T12:00:00Z", "en")).toBe("in 5 days");
  });

  it("supports the vn locale and rejects unparseable input", () => {
    expect(formatRelativeTime("2026-06-12T12:00:00Z", "vn")).toContain("3 ngày");
    expect(formatRelativeTime("junk", "en")).toBe("");
  });
});
