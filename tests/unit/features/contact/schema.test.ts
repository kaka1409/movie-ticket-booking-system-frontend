import { describe, expect, it } from "vitest";

import { createContactMessageSchema } from "@/features/contact/schema";

const translate = (key: string) => `t:${key}`;
const schema = createContactMessageSchema(translate);

describe("createContactMessageSchema", () => {
  it("accepts a complete message and an optional name", () => {
    expect(
      schema.safeParse({
        name: "Anh",
        email: "anh@example.com",
        subject: "Booking help",
        message: "My ticket did not arrive.",
      }).success,
    ).toBe(true);
    expect(
      schema.safeParse({ email: "anh@example.com", subject: "Hi", message: "Hello" }).success,
    ).toBe(true);
  });

  it("requires a parseable email and non-blank subject/message", () => {
    expect(schema.safeParse({ email: "bad", subject: "s", message: "m" }).success).toBe(false);
    expect(schema.safeParse({ email: "a@b.co", subject: "   ", message: "m" }).success).toBe(false);
    expect(schema.safeParse({ email: "a@b.co", subject: "s", message: "" }).success).toBe(false);
  });
});
