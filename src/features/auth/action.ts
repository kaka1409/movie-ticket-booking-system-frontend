"use server";

import { cookies } from "next/headers";
import { apiMutation, toActionFailure, type ActionFailure } from "@/libs/api";
import type {
  ForgotPasswordRequest,
  GoogleLoginRequest,
  LoginRequest,
  LoginResponse,
  MessageResponse,
  RefreshResponse,
  RegisterRequest,
  RegisterResponse,
  ResendVerificationRequest,
  ResetPasswordRequest,
  VerifyEmailRequest,
} from "./types";

// HttpOnly keeps the token away from JS (XSS), Secure restricts it to HTTPS,
// SameSite=Strict blocks cross-site sends (CSRF); 30 days matches backend TTL.
// `secure` is production-only: browsers silently drop Secure cookies served
// over plain HTTP, which breaks LAN/IP dev testing where there is no TLS.
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict" as const,
  path: "/",
  maxAge: 30 * 24 * 60 * 60,
};

function parseRefreshToken(setCookieHeader: string | null): string | null {
  if (!setCookieHeader) return null;
  const match = setCookieHeader.match(/refreshToken=([^;]+)/);
  return match?.[1] ?? null;
}

async function getRefreshToken(): Promise<string | undefined> {
  const cookieStore = await cookies();
  return cookieStore.get("refreshToken")?.value;
}

async function setRefreshToken(token: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set("refreshToken", token, COOKIE_OPTIONS);
}

async function deleteRefreshToken(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete("refreshToken");
}

function cookieHeader(value: string): string {
  return `refreshToken=${value}`;
}

/** POST /auth/register — returns `{ data: { message } }` or a failure union with the HTTP status. */
export type RegisterActionResult = { success: true; data: RegisterResponse } | ActionFailure;

export async function registerAction(
  prevState: RegisterActionResult,
  data: RegisterRequest,
): Promise<RegisterActionResult> {
  try {
    const result = await apiMutation<{ data: RegisterResponse }>("/auth/register", {
      method: "POST",
      body: JSON.stringify(data),
    });
    return { success: true, data: result.data };
  } catch (error: unknown) {
    return toActionFailure(error);
  }
}

/**
 * Shared result for the token/email actions: every one answers `{ message }`
 * on success and a failure union otherwise. The backend deliberately never
 * leaks account existence, so forgot/resend succeed for any well-formed email.
 */
export type AuthMessageActionResult = { success: true; data: MessageResponse } | ActionFailure;

/** POST /auth/forgot-password — always 200 for a valid email shape (no existence leak). */
export async function forgotPasswordAction(
  prevState: AuthMessageActionResult,
  data: ForgotPasswordRequest,
): Promise<AuthMessageActionResult> {
  void prevState;
  try {
    const result = await apiMutation<{ data: MessageResponse }>("/auth/forgot-password", {
      method: "POST",
      body: JSON.stringify({ email: data.email.trim() }),
    });
    return { success: true, data: result.data };
  } catch (error: unknown) {
    return toActionFailure(error);
  }
}

/** POST /auth/reset-password — 400 `EMAIL_TOKEN_INVALID` on a dead link, 400 validation on a weak password. */
export async function resetPasswordAction(
  prevState: AuthMessageActionResult,
  data: ResetPasswordRequest,
): Promise<AuthMessageActionResult> {
  void prevState;
  try {
    const result = await apiMutation<{ data: MessageResponse }>("/auth/reset-password", {
      method: "POST",
      body: JSON.stringify({ token: data.token, password: data.password }),
    });
    return { success: true, data: result.data };
  } catch (error: unknown) {
    return toActionFailure(error);
  }
}

/** POST /auth/verify-email — consumes the single-use token from the verification link. */
export async function verifyEmailAction(
  prevState: AuthMessageActionResult,
  data: VerifyEmailRequest,
): Promise<AuthMessageActionResult> {
  void prevState;
  try {
    const result = await apiMutation<{ data: MessageResponse }>("/auth/verify-email", {
      method: "POST",
      body: JSON.stringify({ token: data.token }),
    });
    return { success: true, data: result.data };
  } catch (error: unknown) {
    return toActionFailure(error);
  }
}

/** POST /auth/resend-verification — throttled server-side; always 200 for a valid email shape. */
export async function resendVerificationAction(
  prevState: AuthMessageActionResult,
  data: ResendVerificationRequest,
): Promise<AuthMessageActionResult> {
  void prevState;
  try {
    const result = await apiMutation<{ data: MessageResponse }>("/auth/resend-verification", {
      method: "POST",
      body: JSON.stringify({ email: data.email.trim() }),
    });
    return { success: true, data: result.data };
  } catch (error: unknown) {
    return toActionFailure(error);
  }
}

/**
 * POST /auth/login with `raw: true` so the `Set-Cookie` header can be read:
 * the backend's refresh token is re-issued as our HttpOnly cookie, while the
 * access token + user go to the client for AuthContext (RAM only).
 */
export type LoginActionResult = { success: true; data: LoginResponse } | ActionFailure;

/**
 * Shared transport for the credential endpoints (`/auth/login`,
 * `/auth/google`): raw fetch so the `Set-Cookie` header can be read — the
 * backend's refresh token is re-issued as our HttpOnly cookie, while the
 * access token + user go to the client for AuthContext (RAM only).
 */
async function sessionLogin(path: string, body: unknown): Promise<LoginActionResult> {
  const response = await apiMutation(
    path,
    { method: "POST", body: JSON.stringify(body) },
    undefined,
    undefined,
    true,
  );

  const result = await response.json();

  const token = parseRefreshToken(response.headers.get("set-cookie"));
  if (token) await setRefreshToken(token);

  return { success: true, data: result.data };
}

export async function loginAction(
  prevState: LoginActionResult,
  data: LoginRequest,
): Promise<LoginActionResult> {
  void prevState;
  try {
    return await sessionLogin("/auth/login", data);
  } catch (error: unknown) {
    return toActionFailure(error);
  }
}

/**
 * POST /auth/google — same session handling as `loginAction`: the backend
 * upserts by `google_sub`/verified email and answers the login payload.
 */
export async function googleSignInAction(
  prevState: LoginActionResult,
  data: GoogleLoginRequest,
): Promise<LoginActionResult> {
  void prevState;
  try {
    return await sessionLogin("/auth/google", data);
  } catch (error: unknown) {
    return toActionFailure(error);
  }
}

/**
 * POST /auth/refresh — exchanges the HttpOnly cookie for a new access token.
 * Every success rotates the refresh cookie (old value revoked server-side).
 * Called on mount by AuthContext to restore a session.
 */
export type RefreshActionResult = { success: true; data: RefreshResponse } | ActionFailure;

export async function refreshAction(): Promise<RefreshActionResult> {
  try {
    const refreshToken = await getRefreshToken();

    const response = await apiMutation(
      "/auth/refresh",
      { method: "POST" },
      undefined,
      refreshToken ? cookieHeader(refreshToken) : undefined,
      true,
    );

    const result = await response.json();

    const token = parseRefreshToken(response.headers.get("set-cookie"));
    if (token) await setRefreshToken(token);

    return { success: true, data: result.data };
  } catch (error: unknown) {
    return toActionFailure(error);
  }
}

/** POST /auth/logout — revokes the refresh token server-side, then clears the cookie. */
export type LogoutActionResult = { success: true } | ActionFailure;

export async function logoutAction(): Promise<LogoutActionResult> {
  const refreshToken = await getRefreshToken();

  try {
    await apiMutation(
      "/auth/logout",
      { method: "POST" },
      undefined,
      refreshToken ? cookieHeader(refreshToken) : undefined,
    );
  } catch {
    // Server-side revocation is best-effort: a dead backend must not keep the
    // refresh cookie alive on this browser, so the delete below always runs.
  }

  await deleteRefreshToken();
  return { success: true };
}
