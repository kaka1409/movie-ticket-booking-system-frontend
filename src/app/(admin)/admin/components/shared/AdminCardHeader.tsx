"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ReactNode } from "react";
import { useLocale } from "@/contexts/LocaleContext";

interface AdminCardHeaderProps {
  titleKey: string;
  subtitleKey?: string;
  /** Optional count/summary rendered beside the title (e.g. "[3 pending]"). */
  badge?: ReactNode;
  /** Standard gold "view all" link; omit when the widget has no destination. */
  actionHref?: string;
  actionLabelKey?: string;
  /** Custom right-side control (e.g. a range filter) when no action link fits. */
  action?: ReactNode;
}

/**
 * Shared dashboard widget header: bold title + subtitle on the left, optional
 * action on the right. Keeps every card scannable at a glance.
 */
export default function AdminCardHeader({
  titleKey,
  subtitleKey,
  badge,
  actionHref,
  actionLabelKey,
  action,
}: AdminCardHeaderProps) {
  const { translate } = useLocale();

  return (
    <div className="flex items-center justify-between gap-3">
      <div className="flex min-w-0 items-center gap-2">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 text-lg font-bold text-(--color-text-primary)">
            <span className="truncate">{translate(titleKey)}</span>
            {badge}
          </h2>
          {subtitleKey && (
            <p className="truncate text-xs text-(--color-text-muted)">{translate(subtitleKey)}</p>
          )}
        </div>
      </div>

      {action ??
        (actionHref && actionLabelKey ? (
          <Link
            href={actionHref}
            prefetch={false}
            className="group inline-flex shrink-0 items-center gap-1 font-mono text-xs font-bold text-(--color-gold) transition-colors hover:text-(--color-gold-light)"
          >
            <span>{translate(actionLabelKey)}</span>
            <ChevronRight size={12} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        ) : null)}
    </div>
  );
}
