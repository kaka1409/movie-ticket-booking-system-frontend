"use client";

import { useLocale } from "@/contexts/LocaleContext";

/** Live-console status pill in the dashboard header; the copy comes from the locale. */
export default function AdminLiveBadge() {
  const { translate } = useLocale();

  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-(--color-success)/30 bg-(--color-success)/10 px-3 py-1 font-mono text-3xs font-bold text-(--color-success) uppercase">
      <span className="h-1.5 w-1.5 rounded-full bg-(--color-success) animate-pulse" aria-hidden />
      <span>{translate("admin.dashboard.live_console")}</span>
    </div>
  );
}
