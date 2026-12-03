import { describe, expect, it } from "vitest";

import { failReasonMessageKey, paymentErrorCode } from "@/features/booking/utils/paymentFailure";

describe("failReasonMessageKey", () => {
  it("maps every known gateway reason to its i18n key", () => {
    expect(failReasonMessageKey("payment_declined")).toBe(
      "booking.status.failed.reason_payment_declined",
    );
    expect(failReasonMessageKey("insufficient_funds")).toBe(
      "booking.status.failed.reason_insufficient_funds",
    );
    expect(failReasonMessageKey("network_error")).toBe(
      "booking.status.failed.reason_network_error",
    );
    expect(failReasonMessageKey("expired_card")).toBe("booking.status.failed.reason_expired_card");
    expect(failReasonMessageKey("user_cancelled")).toBe(
      "booking.status.failed.reason_user_cancelled",
    );
    expect(failReasonMessageKey("gateway_error")).toBe(
      "booking.status.failed.reason_gateway_error",
    );
  });

  it("falls back to the unknown key for unmapped or missing reasons", () => {
    expect(failReasonMessageKey(null)).toBe("booking.status.failed.reason_unknown");
    expect(failReasonMessageKey("something_new")).toBe("booking.status.failed.reason_unknown");
    expect(failReasonMessageKey("")).toBe("booking.status.failed.reason_unknown");
  });
});

describe("paymentErrorCode", () => {
  it("maps known reasons to display codes", () => {
    expect(paymentErrorCode("payment_declined")).toBe("ERR_PAYMENT_DECLINED");
    expect(paymentErrorCode("network_error")).toBe("ERR_NETWORK");
    expect(paymentErrorCode("user_cancelled")).toBe("ERR_USER_CANCELLED");
  });

  it("returns ERR_UNKNOWN for anything else", () => {
    expect(paymentErrorCode(null)).toBe("ERR_UNKNOWN");
    expect(paymentErrorCode("bogus")).toBe("ERR_UNKNOWN");
  });
});
