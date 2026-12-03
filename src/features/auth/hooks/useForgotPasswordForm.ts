"use client";

import { useCallback, useMemo, useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { forgotPasswordAction } from "../action";
import { createForgotPasswordSchema } from "../schema";

export interface ForgotPasswordFormController {
  email: string;
  setEmail: (value: string) => void;
  /** Field error — only populated once the form has been submitted once. */
  emailError?: string;
  /** Server-side failure message (transport error). */
  serverError: string;
  isSubmitting: boolean;
  handleSubmit: (event: React.FormEvent) => Promise<void>;
  /** The address the reset email was sent to; non-null swaps the form for the "check your email" state. */
  sentTo: string | null;
  /** Back to the email form ("use a different email"). */
  reset: () => void;
}

/**
 * Forgot-password logic: email validation, the action call, and the
 * sent-state the form renders instead of the inputs. The backend answers 200
 * for any well-formed email (no existence leak), so `sentTo` is set on every
 * successful submit — the copy must not promise the account exists.
 */
export function useForgotPasswordForm(): ForgotPasswordFormController {
  const { translate } = useLocale();

  const [email, setEmail] = useState("");
  const [touched, setTouched] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);

  const schema = useMemo(() => createForgotPasswordSchema(translate), [translate]);
  const validation = schema.safeParse({ email });
  const isValid = validation.success;
  const emailError = validation.success
    ? undefined
    : validation.error.flatten().fieldErrors.email?.[0];

  const handleSubmit = useCallback(
    async (event: React.FormEvent) => {
      event.preventDefault();
      setTouched(true);
      setServerError("");
      if (!isValid) return;

      setIsSubmitting(true);
      try {
        const result = await forgotPasswordAction(
          { success: false, error: "" },
          { email: email.trim() },
        );
        if (result.success) {
          setSentTo(email.trim());
        } else {
          setServerError(result.error || translate("auth.login.error_server"));
        }
      } catch {
        setServerError(translate("auth.login.error_server"));
      } finally {
        setIsSubmitting(false);
      }
    },
    [isValid, email, translate],
  );

  const reset = useCallback(() => {
    setSentTo(null);
    setServerError("");
    setTouched(false);
  }, []);

  return {
    email,
    setEmail,
    emailError: touched ? emailError : undefined,
    serverError,
    isSubmitting,
    handleSubmit,
    sentTo,
    reset,
  };
}
