"use client";

import { MailCheck } from "lucide-react";
import Button from "@/components/ui/Button";
import ResendVerificationButton from "./ResendVerificationButton";

/**
 * "Check your email" screen for flows that end in pending verification:
 * icon, caller-supplied title/description, the destination address, a resend
 * button with cooldown, and a link-button back to login carrying the
 * sanitized `returnUrl`.
 */
export default function VerificationPendingNotice({
  title,
  description,
  email,
  loginHref,
  loginLabel,
}: {
  title: string;
  description: string;
  email: string;
  loginHref: string;
  loginLabel: string;
}) {
  return (
    <div className="animate-fade-in mx-auto w-full max-w-md text-center lg:max-w-none">
      <div className="flex justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-(--color-gold)/10 text-(--color-gold)">
          <MailCheck size={24} />
        </div>
      </div>

      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-(--color-text-primary)">
        {title}
      </h1>
      <p className="mt-1.5 text-sm text-(--color-text-muted)">{description}</p>
      <p className="mt-3 truncate text-sm font-semibold text-(--color-gold)">{email}</p>

      <div className="mt-6 space-y-3">
        <ResendVerificationButton email={email} />
        <Button href={loginHref} variant="primary" size="lg">
          {loginLabel}
        </Button>
      </div>
    </div>
  );
}
