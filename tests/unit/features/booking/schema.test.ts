import { describe, expect, it } from "vitest";

import { createContactSchema } from "@/features/booking/schema";

const translate = (key: string) => `t:${key}`;
const schema = createContactSchema(translate);

describe("createContactSchema", () => {
  it("accepts a complete contact payload", () => {
    expect(
      schema.safeParse({ name: "Nguyen Van A", email: "a@example.com", phone: "0901234567" })
        .success,
    ).toBe(true);
  });

  it("requires name, email and a digits-only phone", () => {
    expect(schema.safeParse({ name: "", email: "", phone: "" }).success).toBe(false);
    expect(schema.safeParse({ name: "A", email: "bad", phone: "abc" }).success).toBe(false);
  });

  it("rejects phones outside 7–15 digits", () => {
    expect(schema.safeParse({ name: "A", email: "a@example.com", phone: "123456" }).success).toBe(
      false,
    );
    expect(
      schema.safeParse({ name: "A", email: "a@example.com", phone: "1234567890123456" }).success,
    ).toBe(false);
  });
});
