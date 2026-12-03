"use client";

import { useCallback, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/contexts/LocaleContext";
import { useToast } from "@/contexts/ToastContext";
import { resetPasswordAction } from "../action";
import { createResetPasswordSchema } from "../schema";
import { fieldErrorsFromDetails } from "@/libs/api-contract";

export interface ResetPasswordFormController {
  password: string;
  setPassword: (value: string) => void;
  confirmPassword: string;
  setConfirmPassword: (value: string) => void;
  /** Field errors — only populated once the form has been submitted once. */
  passwordError?: string;
  confirmError?: string;
  /** Server-side failure message (dead token, transport error). */
  serverError: string;
  /** True when the token was rejected — the form is replaced by the invalid-link state. */
  tokenInvalid: boolean;
  isSubmitting: boolean;
  handleSubmit: (event: React.FormEvent) => Promise<void>;
}

/**
 * Reset-password logic for the emailed link: the token arrives as a prop from
 * the server-rendered `searchParams`, the new password pair is validated with
 * the register rule set, and a success pushes the visitor to `/login` — the
 * reset does not sign anyone in.
 */
export function useResetPasswordForm(token: string): ResetPasswordFormController {
  const { translate } = useLocale();
  const { notify } = useToast();
  const router = useRouter();

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [touched, setTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [tokenInvalid, setTokenInvalid] = useState(false);
  const [serverFieldErrors, setServerFieldErrors] = useState<Record<string, string>>({});

  const schema = useMemo(() => createResetPasswordSchema(translate), [translate]);
  const validation = schema.safeParse({ password, confirmPassword });
  const isValid = validation.success;
  const fieldErrors = validation.success ? {} : validation.error.flatten().fieldErrors;

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      setTouched(true);
      setServerError("");
      setServerFieldErrors({});
      if (!isValid) return;

      setIsSubmitting(true);
      try {
        const result = await resetPasswordAction(
          { success: false, error: "" },
          { token, password },
        );
        if (result.success) {
          notify(translate("auth.reset.success"), { variant: "success" });
          router.push("/login");
          return;
        }
        if (result.code === "EMAIL_TOKEN_INVALID") {
          setTokenInvalid(true);
          return;
        }
        if (result.code === "VALIDATION_ERROR") {
          setServerFieldErrors(fieldErrorsFromDetails(result.details));
          if (!result.details?.length) setServerError(result.error);
          return;
        }
        setServerError(result.error || translate("auth.reset.error_server"));
      } catch {
        setServerError(translate("auth.reset.error_server"));
      } finally {
        setIsSubmitting(false);
      }
    },
    [isValid, token, password, router, notify, translate],
  );

  return {
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    passwordError: touched ? (serverFieldErrors.password ?? fieldErrors.password?.[0]) : undefined,
    confirmError: touched
      ? (serverFieldErrors.confirmPassword ?? fieldErrors.confirmPassword?.[0])
      : undefined,
    serverError,
    tokenInvalid,
    isSubmitting,
    handleSubmit,
  };
}
