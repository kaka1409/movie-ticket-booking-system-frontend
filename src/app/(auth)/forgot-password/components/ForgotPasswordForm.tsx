"use client";

import Link from "next/link";
import { Mail, Send } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { useForgotPasswordForm } from "@/features/auth/hooks/useForgotPasswordForm";

import InputField from "@/components/ui/InputField";
import Button from "@/components/ui/Button";
import ErrorAlert from "@/components/ui/ErrorAlert";

/**
 * Password-reset form: email → "check your email" state. One body serves both
 * device trees (the auth layouts already differ around it).
 *
 * The backend answers 200 for ANY well-formed email — no existence leak — so
 * the success copy says "if an account exists" and never confirms the address.
 * There is deliberately no resend button: resend-verification only mails
 * VERIFY links to unverified accounts and can never resend a reset link.
 */
export default function ForgotPasswordForm() {
  const { translate } = useLocale();
  const { email, setEmail, emailError, serverError, isSubmitting, handleSubmit, sentTo, reset } =
    useForgotPasswordForm();

  if (sentTo) {
    return (
      <div className="animate-fade-in mx-auto w-full max-w-md lg:max-w-none">
        <div className="flex justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-(--color-gold)/10 text-(--color-gold)">
            <Send size={24} />
          </div>
        </div>
        <h1 className="mt-4 text-center text-2xl font-extrabold tracking-tight text-(--color-text-primary)">
          {translate("auth.forgot.success_title")}
        </h1>
        <p className="mt-1.5 text-center text-sm text-(--color-text-muted)">
          {translate("auth.forgot.success_desc")}
        </p>
        <p className="mt-3 truncate text-center text-sm font-semibold text-(--color-gold)">
          {sentTo}
        </p>

        <div className="mt-6">
          <Button type="button" variant="outline" size="sm" onClick={reset}>
            {translate("auth.forgot.different_email")}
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
        {translate("auth.forgot.title")}
      </h1>
      <p className="mt-1.5 text-sm text-(--color-text-muted)">
        {translate("auth.forgot.subtitle")}
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <InputField
          type="email"
          value={email}
          onChange={setEmail}
          placeholder={translate("auth.forgot.email")}
          icon={Mail}
          autoComplete="email"
          inputMode="email"
          error={emailError}
        />

        {serverError && <ErrorAlert message={serverError} />}

        <Button type="submit" variant="primary" size="lg" loading={isSubmitting}>
          {translate("auth.forgot.submit")}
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
