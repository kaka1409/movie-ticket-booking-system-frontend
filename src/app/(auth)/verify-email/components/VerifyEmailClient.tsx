"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Loader2, MailWarning } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { useAuth } from "@/contexts/AuthContext";
import { verifyEmailAction } from "@/features/auth/action";

import Button from "@/components/ui/Button";

type VerifyState = "verifying" | "success" | "invalid" | "missing";

/**
 * Consumes the emailed token once — a ref guard stops StrictMode's dev
 * double-effect from spending the single-use token twice. The success CTA
 * respects an existing session: signed-in visitors go home, others to
 * `/login`.
 */
export default function VerifyEmailClient({ token }: { token: string }) {
  const { translate } = useLocale();
  const { isAuthenticated } = useAuth();
  const [state, setState] = useState<VerifyState>(token ? "verifying" : "missing");
  const consumedTokenRef = useRef<string | null>(null);

  useEffect(() => {
    if (!token || consumedTokenRef.current === token) return;
    consumedTokenRef.current = token;

    // No cancelled flag: StrictMode's discarded first run would poison it and
    // the surviving run's setState would never fire. React 18+ makes a
    // setState after unmount a no-op, so the guard is unnecessary.
    void (async () => {
      try {
        const result = await verifyEmailAction({ success: false, error: "" }, { token });
        setState(result.success ? "success" : "invalid");
      } catch {
        setState("invalid");
      }
    })();
  }, [token]);

  if (state === "verifying") {
    return (
      <div className="animate-fade-in mx-auto flex w-full max-w-md flex-col items-center py-10 text-center lg:max-w-none">
        <Loader2 size={28} className="animate-spin text-(--color-gold)" />
        <p className="mt-4 text-sm text-(--color-text-muted)">
          {translate("auth.verify.verifying")}
        </p>
      </div>
    );
  }

  const isSuccess = state === "success";

  return (
    <div className="animate-fade-in mx-auto w-full max-w-md text-center lg:max-w-none">
      <div className="flex justify-center">
        <div
          className={`flex h-14 w-14 items-center justify-center rounded-full ${
            isSuccess ? "bg-emerald-500/10 text-emerald-400" : "bg-red-500/10 text-red-400"
          }`}
        >
          {isSuccess ? <CheckCircle2 size={24} /> : <MailWarning size={24} />}
        </div>
      </div>

      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-(--color-text-primary)">
        {translate(
          isSuccess
            ? "auth.verify.success_title"
            : state === "missing"
              ? "auth.verify.missing_title"
              : "auth.verify.invalid_title",
        )}
      </h1>
      <p className="mt-1.5 text-sm text-(--color-text-muted)">
        {translate(
          isSuccess
            ? "auth.verify.success_desc"
            : state === "missing"
              ? "auth.verify.missing_desc"
              : "auth.verify.invalid_desc",
        )}
      </p>

      <div className="mt-6 space-y-3">
        {isSuccess ? (
          <Button href={isAuthenticated ? "/" : "/login"} variant="primary" size="lg">
            {translate(isAuthenticated ? "auth.verify.go_home" : "auth.verify.go_login")}
          </Button>
        ) : (
          <>
            {/* No email at hand to resend to — signing in again surfaces the
                EMAIL_NOT_VERIFIED notice with its own resend button. */}
            <Button href="/login" variant="primary" size="lg">
              {translate("auth.verify.go_login")}
            </Button>
            <p className="text-xs text-(--color-text-muted)">
              <Link
                href="/"
                className="font-semibold text-(--color-gold) transition-colors underline underline-offset-2 hover:text-(--color-gold-light)"
              >
                {translate("auth.verify.back_home")}
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
