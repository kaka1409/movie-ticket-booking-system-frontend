"use client";

import Link from "next/link";
import { LockKeyhole, MailWarning } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { useResetPasswordForm } from "@/features/auth/hooks/useResetPasswordForm";

import PasswordField from "@/components/ui/PasswordField";
import PasswordChecklist from "@/components/ui/PasswordChecklist";
import Button from "@/components/ui/Button";
import ErrorAlert from "@/components/ui/ErrorAlert";

/**
 * Reset-password body: a missing token (link opened without `?token=`) or a
 * rejected one (`EMAIL_TOKEN_INVALID` from the action) both land on the same
 * invalid-link panel with a way back to `/forgot-password`. One body serves
 * both device trees.
 */
export default function ResetPasswordForm({ token }: { token: string }) {
  const { translate } = useLocale();
  const {
    password,
    setPassword,
    confirmPassword,
    setConfirmPassword,
    passwordError,
    confirmError,
    serverError,
    tokenInvalid,
    isSubmitting,
    handleSubmit,
  } = useResetPasswordForm(token);

  if (!token || tokenInvalid) {
    return (
      <div className="animate-fade-in mx-auto w-full max-w-md lg:max-w-none">
        <div className="flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-500/10 text-red-400">
            <MailWarning size={24} />
          </div>
        </div>
        <h1 className="mt-4 text-center text-2xl font-extrabold tracking-tight text-(--color-text-primary)">
          {translate("auth.reset.invalid_title")}
        </h1>
        <p className="mt-1.5 text-center text-sm text-(--color-text-muted)">
          {translate("auth.reset.invalid_desc")}
        </p>

        <div className="mt-6">
          <Button href="/forgot-password" variant="primary" size="lg" icon={LockKeyhole}>
            {translate("auth.reset.request_new")}
          </Button>
        </div>

        <p className="mt-5 text-center text-xs text-(--color-text-muted)">
          <Link
            href="/login"
            className="font-semibold text-(--color-gold) transition-colors underline underline-offset-2 hover:text-(--color-gold-light)"
          >
            {translate("auth.forgot.back_to_login")}
          </Link>
        </p>
      </div>
    );
  }

  return (
    <div className="animate-fade-in mx-auto w-full max-w-md lg:max-w-none">
      <h1 className="text-2xl font-extrabold tracking-tight text-(--color-text-primary)">
        {translate("auth.reset.title")}
      </h1>
      <p className="mt-1.5 text-sm text-(--color-text-muted)">{translate("auth.reset.subtitle")}</p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <PasswordField
          value={password}
          onChange={setPassword}
          placeholder={translate("auth.reset.new_password")}
          autoComplete="new-password"
          error={passwordError}
        />

        <PasswordField
          value={confirmPassword}
          onChange={setConfirmPassword}
          placeholder={translate("auth.reset.confirm_password")}
          autoComplete="new-password"
          error={confirmError}
        />

        {/* Same checklist as register — the rules are identical (shared schema). */}
        <PasswordChecklist password={password} size="sm" className="px-1" />

        {serverError && <ErrorAlert message={serverError} />}

        <Button type="submit" variant="primary" size="lg" loading={isSubmitting}>
          {translate("auth.reset.submit")}
        </Button>
      </form>

      <p className="mt-5 text-center text-xs text-(--color-text-muted)">
        <Link
          href="/login"
          className="font-semibold text-(--color-gold) transition-colors underline underline-offset-2 hover:text-(--color-gold-light)"
        >
          {translate("auth.forgot.back_to_login")}
        </Link>
      </p>
    </div>
  );
}
