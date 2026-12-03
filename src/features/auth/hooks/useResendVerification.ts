"use client";

import { useCallback, useEffect, useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { useToast } from "@/contexts/ToastContext";
import { resendVerificationAction } from "../action";

/** Client-side resend throttle — the backend throttles too, this just keeps the UI honest. */
export const RESEND_COOLDOWN_SECONDS = 60;

export interface ResendVerificationController {
  /** Fire POST /auth/resend-verification; resolves true when the request succeeded. */
  resend: (email: string) => Promise<boolean>;
  isSending: boolean;
  /** Seconds left on the cooldown; 0 means the button is live. */
  cooldownSeconds: number;
  canResend: boolean;
}

/**
 * Resend-verification logic shared by the login unverified notice, the
 * check-your-email screens and the profile email row: one action call, one
 * toast on failure, 60s cooldown. The backend answers 200 either way (no
 * existence leak), so success is always reported the same.
 */
export function useResendVerification(): ResendVerificationController {
  const { translate } = useLocale();
  const { notify } = useToast();
  const [cooldownEndsAt, setCooldownEndsAt] = useState(0);
  const [isSending, setIsSending] = useState(false);
  // `now` only exists to re-render the countdown once a second while active.
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (cooldownEndsAt === 0) return;
    const interval = setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (current >= cooldownEndsAt) clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, [cooldownEndsAt]);

  const cooldownSeconds = Math.max(0, Math.ceil((cooldownEndsAt - now) / 1000));

  const resend = useCallback(
    async (email: string): Promise<boolean> => {
      if (isSending || cooldownSeconds > 0) return false;
      setIsSending(true);
      try {
        const result = await resendVerificationAction(
          { success: false, error: "" },
          { email: email.trim() },
        );
        if (!result.success) {
          notify(result.error || translate("auth.verify.resend_failed"), { variant: "error" });
          return false;
        }
        const sentAt = Date.now();
        setNow(sentAt);
        setCooldownEndsAt(sentAt + RESEND_COOLDOWN_SECONDS * 1000);
        notify(translate("auth.verify.resend_sent"), { variant: "success" });
        return true;
      } catch {
        notify(translate("auth.verify.resend_failed"), { variant: "error" });
        return false;
      } finally {
        setIsSending(false);
      }
    },
    [isSending, cooldownSeconds, notify, translate],
  );

  return { resend, isSending, cooldownSeconds, canResend: cooldownSeconds === 0 && !isSending };
}
