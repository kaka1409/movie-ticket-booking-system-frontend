/**
 * Session/account shape used across the app. The wire sends `fullname`; the
 * response schema maps it to `name` before it reaches any component.
 */
export interface User {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  dob: string | null;
  avatarUrl: string | null;
  role: "USER" | "ADMIN";
  /** False while the account waits on its verification email; login is refused with 403 EMAIL_NOT_VERIFIED. */
  emailVerified: boolean;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  user: User;
}

/** POST /auth/google body — the GIS credential callback's signed ID token. */
export interface GoogleLoginRequest {
  credential: string;
}

export interface RegisterRequest {
  fullname: string;
  email: string;
  phone: string;
  password: string;
}

export interface RegisterResponse {
  message: string;
}

export interface MessageResponse {
  message: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  token: string;
  password: string;
}

export interface ResendVerificationRequest {
  email: string;
}

export interface VerifyEmailRequest {
  token: string;
}

export type RefreshResponse = LoginResponse;
