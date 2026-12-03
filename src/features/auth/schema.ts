import { z } from "zod";
import {
  PASSWORD_UPPERCASE,
  PASSWORD_NUMBER,
  PASSWORD_SPECIAL,
  isValidVnPhone,
} from "@/libs/validation";

/** Login fields; messages come from i18n. */
export function createLoginSchema(translate: (key: string) => string) {
  return z.object({
    email: z
      .string()
      .trim()
      .min(1, translate("auth.login.error_email_required"))
      .email(translate("auth.login.error_email_invalid")),
    password: z.string().min(1, translate("auth.login.error_password_required")),
  });
}

/**
 * The register/change-password rule set, shared by reset-password: same
 * length floor and character classes, same i18n keys (the messages are generic
 * password copy, not register-specific).
 */
function createPasswordSchema(translate: (key: string) => string) {
  return z
    .string()
    .min(1, translate("auth.register.error_password_required"))
    .min(8, translate("auth.register.error_password_min"))
    .regex(PASSWORD_UPPERCASE, translate("auth.register.error_password_uppercase"))
    .regex(PASSWORD_NUMBER, translate("auth.register.error_password_number"))
    .regex(PASSWORD_SPECIAL, translate("auth.register.error_password_special"));
}

/**
 * Register fields. The accepted-terms checkbox is **not** part of this schema —
 * `useRegisterForm` gates submission on it separately and surfaces its own
 * error, so this schema alone does not cover the whole form.
 */
export function createRegisterSchema(translate: (key: string) => string) {
  return z
    .object({
      name: z
        .string()
        .trim()
        .min(1, translate("auth.register.error_name_required"))
        .min(2, translate("auth.register.error_name_min")),
      email: z
        .string()
        .trim()
        .min(1, translate("auth.register.error_email_required"))
        .email(translate("auth.register.error_email_invalid")),
      phone: z
        .string()
        .trim()
        .min(1, translate("auth.register.error_phone_required"))
        .refine(isValidVnPhone, translate("auth.register.error_phone_invalid")),
      password: createPasswordSchema(translate),
      confirmPassword: z.string().min(1, translate("auth.register.error_confirm_required")),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: translate("auth.register.error_confirm_match"),
      path: ["confirmPassword"],
    });
}

/** Forgot-password form: just the account email the reset link goes to. */
export function createForgotPasswordSchema(translate: (key: string) => string) {
  return z.object({
    email: z
      .string()
      .trim()
      .min(1, translate("auth.login.error_email_required"))
      .email(translate("auth.login.error_email_invalid")),
  });
}

/**
 * Reset-password form: the new password pair, validated with the register rule
 * set ({@link createPasswordSchema}) — the token itself is not validated here,
 * the server answers `EMAIL_TOKEN_INVALID` for a dead link.
 */
export function createResetPasswordSchema(translate: (key: string) => string) {
  return z
    .object({
      password: createPasswordSchema(translate),
      confirmPassword: z.string().min(1, translate("auth.register.error_confirm_required")),
    })
    .refine((data) => data.password === data.confirmPassword, {
      message: translate("auth.register.error_confirm_match"),
      path: ["confirmPassword"],
    });
}
