import { describe, expect, it } from "vitest";

import { createProfileSchema, createPasswordSchema } from "@/features/profile/schema";

const translate = (key: string) => `t:${key}`;

// A fixed past date keeps the suite deterministic regardless of the run date.
const PAST_DOB = "1999-05-12";

describe("createProfileSchema", () => {
  const schema = createProfileSchema(translate);

  it("accepts a valid profile", () => {
    expect(
      schema.safeParse({ name: "Nguyen Van A", phone: "0901 234 567", dob: PAST_DOB }).success,
    ).toBe(true);
  });

  it("rejects overflow dates that Date.parse would normalise", () => {
    const result = schema.safeParse({ name: "A", phone: "0901234567", dob: "2025-02-31" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path[0] === "dob")).toBe(true);
    }
  });

  it("rejects future and malformed birth dates", () => {
    const future = new Date();
    future.setFullYear(future.getFullYear() + 1);
    const futureIso = future.toISOString().slice(0, 10);
    expect(schema.safeParse({ name: "A", phone: "0901234567", dob: futureIso }).success).toBe(
      false,
    );
    expect(schema.safeParse({ name: "A", phone: "0901234567", dob: "12/05/1999" }).success).toBe(
      false,
    );
    expect(schema.safeParse({ name: "A", phone: "0901234567", dob: "" }).success).toBe(false);
  });
});

describe("createPasswordSchema (profile)", () => {
  const schema = createPasswordSchema(translate);

  it("accepts a strong new password different from the current one", () => {
    expect(
      schema.safeParse({ current: "Oldpass1!", newPass: "Newpass1!", confirm: "Newpass1!" })
        .success,
    ).toBe(true);
  });

  it("rejects weak passwords, mismatched confirm and unchanged password", () => {
    expect(
      schema.safeParse({ current: "Oldpass1!", newPass: "weak", confirm: "weak" }).success,
    ).toBe(false);
    expect(
      schema.safeParse({ current: "Oldpass1!", newPass: "Newpass1!", confirm: "Other1!" }).success,
    ).toBe(false);
    expect(
      schema.safeParse({ current: "Samepass1!", newPass: "Samepass1!", confirm: "Samepass1!" })
        .success,
    ).toBe(false);
  });
});
