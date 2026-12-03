import { describe, expect, it } from "vitest";

import { formatVND, getRoomDisplayName, toLocaleTag, toUserFacingError } from "@/libs/utils";

const translate = (key: string) => `t:${key}`;

describe("toUserFacingError", () => {
  it("returns the server message for 4xx failures", () => {
    expect(toUserFacingError({ status: 404, message: "Not found" }, translate)).toBe("Not found");
    expect(toUserFacingError({ status: 422, message: "Bad input" }, translate)).toBe("Bad input");
  });

  it("collapses 5xx and transport failures to the generic message", () => {
    expect(toUserFacingError({ status: 500, message: "stack trace" }, translate)).toBe(
      "t:error.description",
    );
    expect(toUserFacingError({ status: 0, message: "fetch failed" }, translate)).toBe(
      "t:error.description",
    );
    expect(toUserFacingError({ message: "no status" }, translate)).toBe("t:error.description");
    expect(toUserFacingError(null, translate)).toBe("t:error.description");
    expect(toUserFacingError(undefined, translate)).toBe("t:error.description");
  });

  it("falls back when a 4xx carries no message", () => {
    expect(toUserFacingError({ status: 400 }, translate)).toBe("t:error.description");
    expect(toUserFacingError({ status: 400, message: "" }, translate)).toBe("t:error.description");
  });
});

describe("toLocaleTag", () => {
  it("maps the UI locale to a BCP-47 tag", () => {
    expect(toLocaleTag("en")).toBe("en-US");
    expect(toLocaleTag("vn")).toBe("vi-VN");
  });
});

describe("formatVND", () => {
  it("formats with locale grouping and keeps the ₫ suffix in both locales", () => {
    expect(formatVND(120000, "en")).toBe("120,000₫");
    expect(formatVND(120000, "vn")).toBe("120.000₫");
  });
});

describe("getRoomDisplayName", () => {
  it("uses the Vietnamese name only in the vn locale when present", () => {
    const room = { name: "Room 1", nameVi: "Phòng 1" };
    expect(getRoomDisplayName(room, "vn")).toBe("Phòng 1");
    expect(getRoomDisplayName(room, "en")).toBe("Room 1");
  });

  it("falls back to the canonical name when nameVi is missing or empty", () => {
    expect(getRoomDisplayName({ name: "Room 2" }, "vn")).toBe("Room 2");
    expect(getRoomDisplayName({ name: "Room 2", nameVi: null }, "vn")).toBe("Room 2");
    expect(getRoomDisplayName({ name: "Room 2", nameVi: "" }, "vn")).toBe("Room 2");
  });
});
