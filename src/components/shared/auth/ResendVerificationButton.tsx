"use client";

import { MailCheck } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import Button from "@/components/ui/Button";
import { useResendVerification } from "@/features/auth/hooks/useResendVerification";

/**
 * "Resend verification email" button with the shared 60s cooldown: while the
 * countdown runs the label shows the remaining seconds (`auth.verify.resend_in`)
 * and the button stays disabled, so every surface (login notice, register and
 * forgot screens, profile email row) throttles identically.
 */
export default function ResendVerificationButton({
  email,
  fullWidth = true,
  className = "",
}: {
  email: string;
  fullWidth?: boolean;
  className?: string;
}) {
  const { translate } = useLocale();
  const { resend, isSending, cooldownSeconds, canResend } = useResendVerification();

  const label =
    cooldownSeconds > 0
      ? translate("auth.verify.resend_in").replace("{seconds}", String(cooldownSeconds))
      : translate("auth.verify.resend");

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      fullWidth={fullWidth}
      disabled={!canResend}
      loading={isSending}
      icon={MailCheck}
      iconPosition="left"
      className={className}
      onClick={() => void resend(email)}
    >
      {label}
    </Button>
  );
}
