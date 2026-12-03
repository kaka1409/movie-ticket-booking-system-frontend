"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useLocale } from "@/contexts/LocaleContext";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/contexts/ToastContext";
import { publicEnv } from "@/libs/env/public";
import { googleSignInAction } from "../action";

/**
 * Minimal typing for the Google Identity Services client — only the surface
 * this hook uses (`accounts.id.initialize` + `renderButton` + the credential
 * callback). The library is loaded from Google's CDN at runtime, not bundled.
 */
interface GoogleCredentialResponse {
  credential: string;
}

interface GoogleAccountsId {
  initialize: (config: {
    client_id: string;
    callback: (response: GoogleCredentialResponse) => void;
  }) => void;
  renderButton: (
    parent: HTMLElement,
    options: { theme?: string; size?: string; width?: number; text?: string },
  ) => void;
}

declare global {
  interface Window {
    google?: { accounts?: { id?: GoogleAccountsId } };
  }
}

const GIS_SCRIPT_SRC = "https://accounts.google.com/gsi/client";
const GIS_SCRIPT_ID = "google-gsi-client";

/** One shared load for every mounted button (mobile + desktop trees both render). */
let gisScriptPromise: Promise<void> | null = null;

/**
 * `accounts.id.initialize` is global to the page — calling it per mounted
 * button would let the last tree's callback win. Initialize once with a
 * fan-out callback instead; every mounted hook registers its handler.
 */
let gisInitialized = false;
const credentialHandlers = new Set<(response: GoogleCredentialResponse) => void>();

/**
 * The fan-out callback reaches every mounted tree, but one credential must
 * produce one sign-in request — share the in-flight exchange and let each
 * instance update its own submitting/error state from the same result.
 */
let credentialExchange: Promise<Awaited<ReturnType<typeof googleSignInAction>>> | null = null;

function exchangeCredential(
  credential: string,
): Promise<Awaited<ReturnType<typeof googleSignInAction>>> {
  credentialExchange ??= googleSignInAction({ success: false, error: "" }, { credential }).finally(
    () => {
      credentialExchange = null;
    },
  );
  return credentialExchange;
}

function loadGisScript(): Promise<void> {
  gisScriptPromise ??= new Promise<void>((resolve, reject) => {
    const existing = document.getElementById(GIS_SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      if (window.google?.accounts?.id) {
        resolve();
        return;
      }
      existing.addEventListener("load", () => resolve());
      existing.addEventListener("error", () => reject(new Error("gis load failed")));
      return;
    }
    const script = document.createElement("script");
    script.id = GIS_SCRIPT_ID;
    script.src = GIS_SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error("gis load failed"));
    document.head.appendChild(script);
  }).catch((error: unknown) => {
    // A failed CDN fetch must not poison the module-level promise — the next
    // mount gets a fresh attempt instead of the cached rejection.
    gisScriptPromise = null;
    throw error;
  });
  return gisScriptPromise;
}

export interface GoogleSignInController {
  /** Attach to the element the official Google button renders into. */
  containerRef: React.RefObject<HTMLDivElement | null>;
  isSubmitting: boolean;
  /** Translated failure message, empty when nothing went wrong. */
  error: string;
  /** True when NEXT_PUBLIC_GOOGLE_CLIENT_ID is unset — render nothing at all. */
  unavailable: boolean;
}

/**
 * Google sign-in logic shared by both device skins and both auth pages: loads
 * the GIS script once, renders Google's official button into `containerRef`,
 * and on credential posts it through `googleSignInAction` — the same session path
 * as password login (`setAuth` + refresh cookie already handled server-side).
 */
export function useGoogleSignIn({
  returnUrl,
}: { returnUrl?: string } = {}): GoogleSignInController {
  const { translate } = useLocale();
  const { setAuth } = useAuth();
  const { notify } = useToast();
  const router = useRouter();

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const unavailable = !publicEnv.googleClientId;

  const handleCredential = useCallback(
    async (response: GoogleCredentialResponse) => {
      if (!response.credential) return;
      setIsSubmitting(true);
      setError("");
      try {
        const result = await exchangeCredential(response.credential);
        if (result.success) {
          setAuth(result.data.user, result.data.accessToken);
          notify(translate("auth.login.success"), { variant: "success" });
          router.push(returnUrl ?? "/");
        } else if (result.code === "ACCOUNT_BANNED") {
          setError(translate("auth.login.error_account_banned"));
        } else if (result.code === "EMAIL_NOT_VERIFIED") {
          setError(translate("auth.login.error_email_not_verified"));
        } else {
          setError(translate("auth.google.error"));
        }
      } catch {
        setError(translate("auth.google.error"));
      } finally {
        setIsSubmitting(false);
      }
    },
    [setAuth, notify, router, translate, returnUrl],
  );

  useEffect(() => {
    if (unavailable || !containerRef.current) return;

    let cancelled = false;
    const container = containerRef.current;
    credentialHandlers.add(handleCredential);

    loadGisScript()
      .then(() => {
        const gis = window.google?.accounts?.id;
        if (cancelled || !gis) return;
        if (!gisInitialized) {
          gis.initialize({
            client_id: publicEnv.googleClientId as string,
            callback: (response) => {
              credentialHandlers.forEach((handler) => handler(response));
            },
          });
          gisInitialized = true;
        }
        // renderButton appends Google's own iframe button — width 100% isn't a
        // supported option, so the container centers the fixed-size button.
        gis.renderButton(container, {
          theme: "filled_black",
          size: "large",
          width: 320,
          text: "continue_with",
        });
      })
      .catch(() => {
        if (!cancelled) setError(translate("auth.google.error"));
      });

    return () => {
      cancelled = true;
      credentialHandlers.delete(handleCredential);
      container.replaceChildren();
    };
  }, [unavailable, handleCredential, translate]);

  return { containerRef, isSubmitting, error, unavailable };
}
