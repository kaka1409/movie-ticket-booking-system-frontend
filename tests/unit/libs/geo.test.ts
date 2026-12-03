import { describe, expect, it } from "vitest";

import { buildMapsHref, formatDistanceKm, getDistanceKm } from "@/libs/geo";

describe("getDistanceKm", () => {
  it("returns 0 for identical points", () => {
    const point = { latitude: 10.7769, longitude: 106.7009 };
    expect(getDistanceKm(point, point)).toBeCloseTo(0, 5);
  });

  it("approximates the Hanoi–Ho Chi Minh City distance", () => {
    const hanoi = { latitude: 21.0285, longitude: 105.8542 };
    const saigon = { latitude: 10.7769, longitude: 106.7009 };
    const km = getDistanceKm(hanoi, saigon);
    expect(km).toBeGreaterThan(1100);
    expect(km).toBeLessThan(1200);
  });

  it("is symmetric", () => {
    const a = { latitude: 21.0285, longitude: 105.8542 };
    const b = { latitude: 10.7769, longitude: 106.7009 };
    expect(getDistanceKm(a, b)).toBeCloseTo(getDistanceKm(b, a), 6);
  });
});

describe("formatDistanceKm", () => {
  it("rounds to one decimal in both locales", () => {
    expect(formatDistanceKm(3.26, "en")).toBe("3.3");
    expect(formatDistanceKm(3.26, "vn")).toBe("3,3");
  });
});

describe("buildMapsHref", () => {
  it("prefers the address and falls back to the cinema name", () => {
    expect(buildMapsHref({ name: "CGV", address: "12 Nguyen Hue" })).toBe(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("12 Nguyen Hue")}`,
    );
    expect(buildMapsHref({ name: "CGV" })).toContain(encodeURIComponent("CGV"));
  });
});
