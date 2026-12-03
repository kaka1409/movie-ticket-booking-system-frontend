import { describe, expect, it } from "vitest";

import {
  authReturnTarget,
  buildLoginUrl,
  buildRegisterUrl,
  getMemberCode,
} from "@/features/auth/utils";

describe("buildLoginUrl / buildRegisterUrl", () => {
  it("returns the bare path without a return target", () => {
    expect(buildLoginUrl()).toBe("/login");
    expect(buildLoginUrl(null)).toBe("/login");
    expect(buildRegisterUrl()).toBe("/register");
  });

  it("encodes the return target into the query string", () => {
    expect(buildLoginUrl("/tickets/abc?tab=upcoming")).toBe(
      `/login?returnUrl=${encodeURIComponent("/tickets/abc?tab=upcoming")}`,
    );
    expect(buildRegisterUrl("/profile")).toBe("/register?returnUrl=%2Fprofile");
  });
});

describe("authReturnTarget", () => {
  it("passes through safe same-origin paths", () => {
    expect(authReturnTarget("/tickets/abc")).toBe("/tickets/abc");
    expect(authReturnTarget("/booking/movie/seats?cinema=c1")).toBe(
      "/booking/movie/seats?cinema=c1",
    );
  });

  it("rejects external and scheme-relative targets", () => {
    expect(authReturnTarget("https://evil.com")).toBeUndefined();
    expect(authReturnTarget("//evil.com")).toBeUndefined();
    expect(authReturnTarget("/\\evil.com")).toBeUndefined();
    expect(authReturnTarget("javascript:alert(1)")).toBeUndefined();
    expect(authReturnTarget(null)).toBeUndefined();
    expect(authReturnTarget("")).toBeUndefined();
  });

  it("rejects auth entry points so a cleared form cannot be the landing page", () => {
    for (const path of [
      "/login",
      "/register",
      "/forgot-password",
      "/reset-password",
      "/verify-email",
    ]) {
      expect(authReturnTarget(path)).toBeUndefined();
      expect(authReturnTarget(`${path}?x=1`)).toBeUndefined();
    }
    // A path that merely starts with the same letters is still a valid target.
    expect(authReturnTarget("/login-help")).toBe("/login-help");
  });
});

describe("getMemberCode", () => {
  it("builds PS- plus the first 8 hex chars of the id, uppercased", () => {
    expect(getMemberCode("a1b2c3d4-e5f6-7890-abcd-ef1234567890")).toBe("PS-A1B2C3D4");
  });

  it("handles ids without dashes", () => {
    expect(getMemberCode("abcdef1234567890")).toBe("PS-ABCDEF12");
  });
});
