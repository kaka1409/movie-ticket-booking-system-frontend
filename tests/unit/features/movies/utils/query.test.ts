import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { toDurationRange, toReleaseWindow } from "@/features/movies/utils/query";

describe("toDurationRange", () => {
  it("maps the bucket labels to inclusive minute bounds", () => {
    expect(toDurationRange("< 90 min")).toEqual({ max: 89 });
    expect(toDurationRange("90-120 min")).toEqual({ min: 90, max: 120 });
    expect(toDurationRange("> 120 min")).toEqual({ min: 121 });
  });

  it("returns an empty range for missing or unknown labels", () => {
    expect(toDurationRange(undefined)).toEqual({});
    expect(toDurationRange("")).toEqual({});
    expect(toDurationRange("2 hours")).toEqual({});
  });
});

describe("toReleaseWindow", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    // Wednesday 2026-06-17 — the week runs Mon 06-15 … Sun 06-21.
    vi.setSystemTime(new Date(2026, 5, 17, 12, 0, 0));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("returns null for missing or unknown tokens", () => {
    expect(toReleaseWindow(undefined)).toBeNull();
    expect(toReleaseWindow("")).toBeNull();
    expect(toReleaseWindow("year")).toBeNull();
  });

  it("collapses today to a single day", () => {
    expect(toReleaseWindow("today")).toEqual({ from: "2026-06-17", to: "2026-06-17" });
  });

  it("spans Monday through Sunday of the current week", () => {
    expect(toReleaseWindow("week")).toEqual({ from: "2026-06-15", to: "2026-06-21" });
  });

  it("spans the first through last day of the current month", () => {
    expect(toReleaseWindow("month")).toEqual({ from: "2026-06-01", to: "2026-06-30" });
  });
});
