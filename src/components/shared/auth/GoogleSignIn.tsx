"use client";

import { useLocale } from "@/contexts/LocaleContext";
import { useGoogleSignIn } from "@/features/auth/hooks/useGoogleSignIn";
import ErrorAlert from "@/components/ui/ErrorAlert";

/**
 * Google sign-in block shared by the login and register forms (both device
 * trees): Google's official GIS button on top, an "or continue with email"
 * divider, then the caller's credential form. Renders nothing when
 * `NEXT_PUBLIC_GOOGLE_CLIENT_ID` is unset, so the feature stays invisible
 * until the OAuth client is configured.
 */
export default function GoogleSignIn({ returnUrl }: { returnUrl?: string }) {
  const { translate } = useLocale();
  const { containerRef, isSubmitting, error, unavailable } = useGoogleSignIn({
    returnUrl,
  });

  if (unavailable) return null;

  return (
    <div className="space-y-4">
      <div className="flex justify-center">
        {/* While the credential exchange runs the iframe can't be disabled,
            so the whole block dims and stops taking clicks. */}
        <div
          ref={containerRef}
          className={`transition-opacity ${isSubmitting ? "pointer-events-none opacity-50" : ""}`}
        />
      </div>

      {error && <ErrorAlert message={error} />}

      <div className="flex items-center gap-3" aria-hidden>
        <span className="h-px flex-1 bg-(--color-border)" />
        <span className="text-2xs font-medium uppercase tracking-wider text-(--color-text-muted)">
          {translate("auth.google.divider")}
        </span>
        <span className="h-px flex-1 bg-(--color-border)" />
      </div>
    </div>
  );
}
