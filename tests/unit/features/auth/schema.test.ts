import { describe, expect, it } from "vitest";

import {
  createForgotPasswordSchema,
  createLoginSchema,
  createRegisterSchema,
  createResetPasswordSchema,
} from "@/features/auth/schema";

const translate = (key: string) => `t:${key}`;

const VALID_REGISTER = {
  name: "Nguyen Van A",
  email: "user@example.com",
  phone: "0901234567",
  password: "Abcdef1!",
  confirmPassword: "Abcdef1!",
};

describe("createLoginSchema", () => {
  const schema = createLoginSchema(translate);

  it("accepts a well-formed login", () => {
    expect(schema.safeParse({ email: "user@example.com", password: "x" }).success).toBe(true);
  });

  it("requires both fields and a valid email", () => {
    const missing = schema.safeParse({ email: "", password: "" });
    expect(missing.success).toBe(false);

    const badEmail = schema.safeParse({ email: "nope", password: "x" });
    expect(badEmail.success).toBe(false);
    if (!badEmail.success) {
      expect(badEmail.error.issues[0].message).toBe("t:auth.login.error_email_invalid");
    }
  });
});

describe("createRegisterSchema", () => {
  const schema = createRegisterSchema(translate);

  it("accepts a fully valid registration", () => {
    expect(schema.safeParse(VALID_REGISTER).success).toBe(true);
  });

  it("enforces the VN phone format", () => {
    const result = schema.safeParse({ ...VALID_REGISTER, phone: "+15551234567" });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues.some((issue) => issue.path[0] === "phone")).toBe(true);
    }
  });

  it("enforces the password character classes", () => {
    // 7 chars, no uppercase/digit/special — trips every password rule at once.
    const weak = schema.safeParse({
      ...VALID_REGISTER,
      password: "abcdefg",
      confirmPassword: "abcdefg",
    });
    expect(weak.success).toBe(false);
    if (!weak.success) {
      const messages = weak.error.issues.map((issue) => issue.message);
      expect(messages).toContain("t:auth.register.error_password_min");
      expect(messages).toContain("t:auth.register.error_password_uppercase");
      expect(messages).toContain("t:auth.register.error_password_number");
      expect(messages).toContain("t:auth.register.error_password_special");
    }
  });

  it("reports mismatched passwords on confirmPassword", () => {
    const result = schema.safeParse({ ...VALID_REGISTER, confirmPassword: "Different1!" });
    expect(result.success).toBe(false);
    if (!result.success) {
      const flattened = result.error.flatten();
      expect(flattened.fieldErrors.confirmPassword).toContain(
        "t:auth.register.error_confirm_match",
      );
    }
  });
});

describe("createForgotPasswordSchema", () => {
  const schema = createForgotPasswordSchema(translate);

  it("validates only the email", () => {
    expect(schema.safeParse({ email: "user@example.com" }).success).toBe(true);
    expect(schema.safeParse({ email: "bad" }).success).toBe(false);
  });
});

describe("createResetPasswordSchema", () => {
  const schema = createResetPasswordSchema(translate);

  it("reuses the register password rules and match check", () => {
    expect(schema.safeParse({ password: "Abcdef1!", confirmPassword: "Abcdef1!" }).success).toBe(
      true,
    );
    expect(schema.safeParse({ password: "weak", confirmPassword: "weak" }).success).toBe(false);
    expect(schema.safeParse({ password: "Abcdef1!", confirmPassword: "Other1!" }).success).toBe(
      false,
    );
  });
});
