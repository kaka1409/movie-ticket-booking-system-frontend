"use client";

import { useRouter } from "next/navigation";
import { RotateCcw } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { toUserFacingError } from "@/libs/utils";
import { PRESS_SOFT_CLASS } from "@/libs/press";
import type { ErrorResponse } from "@/libs/api";
import SectionFallbackArt from "./SectionFallbackArt";

/**
 * Responsive in-page section error fallback with interactive Client-Server cinema artwork.
 * Renders in place across streaming boundaries (Home, Movies, Tickets, Detail) whenever
 * a section feed encounters an API transport or server failure.
 */
export default function SectionFallback({ error }: { error?: ErrorResponse["error"] | null }) {
  const { translate } = useLocale();
  const router = useRouter();

  return (
    <section
      role="alert"
      aria-live="polite"
      className="surface-raised mx-(--space-md) overflow-hidden rounded-2xl border border-(--color-border) bg-(--color-surface) shadow-(--shadow-card) md:mx-auto md:max-w-7xl md:rounded-3xl"
    >
      <div className="grid grid-cols-1 items-center md:grid-cols-12">
        {/* Left / Top: Interactive Client-Server cinema artwork */}
        <div className="border-b border-(--color-border) md:col-span-7 md:border-b-0 md:border-r">
          <SectionFallbackArt />
        </div>

        {/* Right / Bottom: Status details and retry action */}
        <div className="flex flex-col justify-center p-6 text-center sm:p-8 md:col-span-5 md:text-left">
          <span className="text-2xs font-mono font-bold uppercase tracking-[0.2em] text-(--color-gold)">
            {translate("error.status_offline") || "STATUS // OFFLINE"}
          </span>

          <h3 className="mt-2 text-lg font-black tracking-tight text-(--color-text-primary) sm:text-xl md:text-2xl">
            {translate("common.error")}
          </h3>

          <p className="mt-2 text-xs leading-relaxed text-(--color-text-muted) sm:text-sm">
            {toUserFacingError(error, translate)}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:justify-start">
            <button
              type="button"
              onClick={() => router.refresh()}
              className={`
                inline-flex items-center justify-center gap-2 rounded-xl bg-(--color-gold) px-5 py-2.5 
                text-xs font-bold uppercase tracking-wider text-black shadow-none transition-colors 
                hover:bg-(--color-gold-light) focus-visible:outline-none focus-visible:ring-2 
                focus-visible:ring-(--color-gold) ${PRESS_SOFT_CLASS}
              `}
            >
              <RotateCcw size={14} className="stroke-[2.5]" />
              <span>{translate("common.try_again")}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
