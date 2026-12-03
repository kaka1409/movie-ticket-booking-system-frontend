"use client";

import { MailWarning } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import Button from "@/components/ui/Button";
import ResendVerificationButton from "./ResendVerificationButton";

/**
 * The dedicated state a login form swaps to on 403 `EMAIL_NOT_VERIFIED`: the
 * credentials were accepted, the account just has not clicked its email link.
 * Offers a resend (cooldown inside `ResendVerificationButton`) and a way back
 * to the credential form (`onBack`).
 */
export default function EmailNotVerifiedNotice({
  email,
  onBack,
}: {
  email: string;
  onBack: () => void;
}) {
  const { translate } = useLocale();

  return (
    <div className="animate-fade-in space-y-4">
      <div className="flex items-start gap-3 rounded-xl border border-(--color-gold)/25 bg-(--color-gold)/5 px-4 py-4">
        <MailWarning size={20} aria-hidden className="mt-0.5 shrink-0 text-(--color-gold)" />
        <div className="min-w-0">
          <p className="text-sm font-bold text-(--color-text-primary)">
            {translate("auth.verify.required_title")}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-(--color-text-muted)">
            {translate("auth.verify.required_desc")}
          </p>
          <p className="mt-1.5 truncate text-xs font-semibold text-(--color-gold)">{email}</p>
        </div>
      </div>

      <ResendVerificationButton email={email} />

      <Button type="button" variant="outline" size="sm" onClick={onBack}>
        {translate("auth.verify.back_to_login")}
      </Button>
    </div>
  );
}
