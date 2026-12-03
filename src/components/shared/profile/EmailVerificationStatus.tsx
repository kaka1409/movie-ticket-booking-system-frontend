"use client";

import { BadgeCheck, MailWarning } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { useAuth } from "@/contexts/AuthContext";
import ResendVerificationButton from "@/components/shared/auth/ResendVerificationButton";

/**
 * Email-row status for the profile edit screens: a verified badge when
 * `user.emailVerified` is true, otherwise a warning line plus the shared
 * resend button (60s cooldown lives inside it). Rendered under the readonly
 * email field on both device trees.
 */
export default function EmailVerificationStatus() {
  const { translate } = useLocale();
  const { user } = useAuth();

  if (!user) return null;

  if (user.emailVerified) {
    return (
      <p className="mt-1.5 flex items-center gap-1.5 px-1 text-3xs font-semibold text-emerald-400">
        <BadgeCheck size={13} aria-hidden />
        {translate("profile.edit.email_verified")}
      </p>
    );
  }

  return (
    <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-2 px-1">
      <p className="flex items-center gap-1.5 text-3xs font-semibold text-amber-400">
        <MailWarning size={13} aria-hidden />
        {translate("profile.edit.email_unverified")}
      </p>
      <ResendVerificationButton email={user.email} fullWidth={false} />
    </div>
  );
}
