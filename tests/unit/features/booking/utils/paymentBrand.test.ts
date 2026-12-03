import { describe, expect, it } from "vitest";

import type { PaymentMethodOption } from "@/features/booking/types";
import { getPaymentBrandImage, getPaymentLabel } from "@/features/booking/utils/paymentBrand";

const METHODS: PaymentMethodOption[] = [
  { id: "vnpay", name: "VNPay", description: "", enabled: true },
  { id: "momo", name: "MoMo", description: "", enabled: true },
];

describe("getPaymentBrandImage", () => {
  it("returns the bundled asset for known ids", () => {
    expect(getPaymentBrandImage("vnpay")).toBe("/images/VNPay.png");
    expect(getPaymentBrandImage("momo")).toBe("/images/momo.png");
  });

  it("returns null for unknown ids so the UI falls back to an icon tile", () => {
    expect(getPaymentBrandImage("zalopay")).toBeNull();
    expect(getPaymentBrandImage("")).toBeNull();
  });
});

describe("getPaymentLabel", () => {
  it("uses the catalog name when the method is listed", () => {
    expect(getPaymentLabel(METHODS, "vnpay")).toBe("VNPay");
  });

  it("renders an unlisted id readably instead of an empty string", () => {
    expect(getPaymentLabel(METHODS, "bank_transfer")).toBe("Bank Transfer");
    expect(getPaymentLabel(METHODS, "card-payment")).toBe("Card Payment");
  });

  it("handles an empty catalog", () => {
    expect(getPaymentLabel([], "cod")).toBe("Cod");
  });
});
