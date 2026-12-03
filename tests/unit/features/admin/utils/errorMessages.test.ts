import { describe, expect, it } from "vitest";

import type { AdminActionResult } from "@/features/admin/types";
import { resolveAdminError } from "@/features/admin/utils/errorMessages";

const translate = (key: string) => `t:${key}`;

function failure(overrides: Partial<Extract<AdminActionResult<never>, { success: false }>>) {
  return { success: false as const, error: "backend message", ...overrides };
}

describe("resolveAdminError", () => {
  it("prefers the last-admin guard over every other mapping", () => {
    expect(resolveAdminError(failure({ status: 409, code: "FORBIDDEN" }), translate)).toBe(
      "t:admin.users.last_admin",
    );
  });

  it("uses the first validation detail message when present", () => {
    const result = resolveAdminError(
      failure({
        code: "VALIDATION_ERROR",
        details: [
          { code: "REQUIRED", message: "Name is required" },
          { code: "REQUIRED", message: "Second detail" },
        ],
      }),
      translate,
    );
    expect(result).toBe("Name is required");
  });

  it("maps known codes to console copy", () => {
    expect(resolveAdminError(failure({ code: "SHOWTIME_CONFLICT", status: 409 }), translate)).toBe(
      "t:admin.showtimes.conflict",
    );
    expect(
      resolveAdminError(failure({ code: "TICKET_ALREADY_USED", status: 409 }), translate),
    ).toBe("t:admin.checkin.already_used");
  });

  it("lets a surface override a shared code", () => {
    expect(
      resolveAdminError(failure({ code: "NOT_FOUND", status: 404 }), translate, {
        NOT_FOUND: "admin.showtimes.not_found",
      }),
    ).toBe("t:admin.showtimes.not_found");
  });

  it("falls back to the backend message on 4xx and the generic copy otherwise", () => {
    expect(resolveAdminError(failure({ status: 404 }), translate)).toBe("backend message");
    expect(resolveAdminError(failure({ status: 500 }), translate)).toBe("t:error.description");
  });
});
