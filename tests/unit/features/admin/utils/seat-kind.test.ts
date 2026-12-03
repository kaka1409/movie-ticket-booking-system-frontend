import { describe, expect, it } from "vitest";

import { seatKindOfTypeName } from "@/features/admin/utils/seat-kind";

describe("seatKindOfTypeName", () => {
  it("maps canonical seat-type names case-insensitively", () => {
    expect(seatKindOfTypeName("Standard")).toBe("available");
    expect(seatKindOfTypeName("standard")).toBe("available");
    expect(seatKindOfTypeName("VIP")).toBe("vip");
    expect(seatKindOfTypeName(" vip ")).toBe("vip");
    expect(seatKindOfTypeName("SweetBox")).toBe("sweetbox");
    expect(seatKindOfTypeName("sweetbox")).toBe("sweetbox");
  });

  it("defaults unknown names to available", () => {
    expect(seatKindOfTypeName("wheelchair")).toBe("available");
    expect(seatKindOfTypeName("")).toBe("available");
  });
});
