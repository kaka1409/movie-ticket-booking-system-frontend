import { describe, expect, it } from "vitest";

import {
  isValidEmail,
  isValidPhone,
  isValidVnPhone,
  normalizePhone,
  PASSWORD_NUMBER,
  PASSWORD_RULES,
  PASSWORD_SPECIAL,
  PASSWORD_UPPERCASE,
} from "@/libs/validation";

describe("isValidPhone", () => {
  it("accepts 7–15 digits ignoring formatting", () => {
    expect(isValidPhone("0901234567")).toBe(true);
    expect(isValidPhone("+84 901 234 567")).toBe(true);
    expect(isValidPhone("(090) 123-4567")).toBe(true);
  });

  it("rejects letters and out-of-range digit counts", () => {
    expect(isValidPhone("090abc4567")).toBe(false);
    expect(isValidPhone("123456")).toBe(false);
    expect(isValidPhone("1234567890123456")).toBe(false);
    expect(isValidPhone("")).toBe(false);
  });
});

describe("normalizePhone", () => {
  it("keeps an explicitly international number without doubling the country code", () => {
    expect(normalizePhone("84", "+84 901 234 567")).toBe("+84901234567");
  });

  it("prefixes the country code for local numbers, digits only", () => {
    // Concatenation is verbatim — formatting is stripped, the leading 0 is not.
    expect(normalizePhone("+84", "0901 234 567")).toBe("+840901234567");
    expect(normalizePhone("84", "0901234567")).toBe("+840901234567");
  });
});

describe("isValidVnPhone", () => {
  it("accepts 0xxxxxxxxx and +84xxxxxxxxx forms", () => {
    expect(isValidVnPhone("0901234567")).toBe(true);
    expect(isValidVnPhone("+84901234567")).toBe(true);
    expect(isValidVnPhone("  0901234567  ")).toBe(true);
  });

  it("rejects other lengths, countries and formats", () => {
    expect(isValidVnPhone("090123456")).toBe(false);
    expect(isValidVnPhone("+19001234567")).toBe(false);
    expect(isValidVnPhone("84901234567")).toBe(false);
    expect(isValidVnPhone("090-123-4567")).toBe(false);
    expect(isValidVnPhone("")).toBe(false);
  });
});

describe("isValidEmail", () => {
  it("accepts a pragmatic email shape", () => {
    expect(isValidEmail("user@example.com")).toBe(true);
    expect(isValidEmail("  user.name+tag@sub.example.co  ")).toBe(true);
  });

  it("rejects missing parts and whitespace", () => {
    expect(isValidEmail("userexample.com")).toBe(false);
    expect(isValidEmail("user @example.com")).toBe(false);
    expect(isValidEmail("@example.com")).toBe(false);
    expect(isValidEmail("")).toBe(false);
  });
});

describe("PASSWORD_RULES", () => {
  it("agrees with the shared regexes the schemas validate with", () => {
    const strong = "Abcdef1!";
    for (const rule of PASSWORD_RULES) {
      expect(rule.test(strong)).toBe(true);
    }
    expect(PASSWORD_UPPERCASE.test(strong)).toBe(true);
    expect(PASSWORD_NUMBER.test(strong)).toBe(true);
    expect(PASSWORD_SPECIAL.test(strong)).toBe(true);
  });

  it("flags each missing class independently", () => {
    expect(PASSWORD_RULES.find((rule) => rule.labelKey.endsWith("length"))?.test("Ab1!")).toBe(
      false,
    );
    expect(PASSWORD_RULES.find((rule) => rule.labelKey.endsWith("uppercase"))?.test("abcd1!")).toBe(
      false,
    );
    expect(PASSWORD_RULES.find((rule) => rule.labelKey.endsWith("number"))?.test("Abcdefg!")).toBe(
      false,
    );
    expect(PASSWORD_RULES.find((rule) => rule.labelKey.endsWith("special"))?.test("Abcdefg1")).toBe(
      false,
    );
  });
});
