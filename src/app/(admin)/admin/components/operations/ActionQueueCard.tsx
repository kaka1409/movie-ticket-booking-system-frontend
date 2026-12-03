"use client";

import Link from "next/link";
import {
  CheckCircle2,
  CreditCard,
  ListChecks,
  RotateCcw,
  ShieldBan,
  Ticket,
  TriangleAlert,
} from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import type { AdminActionQueue } from "@/features/admin/types";
import { PRESS_SOFT_CLASS } from "@/libs/press";

interface ActionQueueCardProps {
  queue: AdminActionQueue;
}

interface QueueItem {
  key: keyof Omit<AdminActionQueue, "asOf">;
  href: string;
  icon: typeof CreditCard;
  labelKey: string;
  isUrgent?: boolean;
}

const QUEUE_ITEMS: QueueItem[] = [
  {
    key: "pendingPayments",
    href: "/admin/transactions",
    icon: CreditCard,
    labelKey: "admin.dashboard.action_pending_payments",
    isUrgent: true,
  },
  {
    key: "pendingRefunds",
    href: "/admin/transactions",
    icon: RotateCcw,
    labelKey: "admin.dashboard.action_pending_refunds",
    isUrgent: true,
  },
  {
    key: "awaitingTransfers",
    href: "/admin/tickets",
    icon: Ticket,
    labelKey: "admin.dashboard.action_awaiting_transfers",
  },
  {
    key: "deletedReviews",
    href: "/admin/reviews",
    icon: ListChecks,
    labelKey: "admin.dashboard.action_deleted_reviews",
  },
  {
    key: "bannedUsers",
    href: "/admin/users",
    icon: ShieldBan,
    labelKey: "admin.dashboard.action_banned_users",
  },
];

/**
 * Compact operational triage strip: one slim card pairing the queue summary
 * with five inline counters, so pending work is scannable without a tall card.
 */
export default function ActionQueueCard({ queue }: ActionQueueCardProps) {
  const { translate } = useLocale();
  const total = QUEUE_ITEMS.reduce((sum, item) => sum + queue[item.key], 0);

  if (total === 0) {
    return (
      <section
        aria-label={translate("admin.dashboard.action_queue_title")}
        className="flex items-center justify-between gap-4 rounded-xl border border-(--color-success)/20 bg-(--color-success)/5 px-4 py-3 transition-colors hover:border-(--color-text-primary)/50"
      >
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-(--color-success) opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-(--color-success)" />
          </span>
          <span className="text-xs font-semibold text-(--color-success)">
            {translate("admin.dashboard.action_queue_clear")}
          </span>
          <span className="hidden text-xs text-(--color-text-muted) sm:inline">·</span>
          <span className="hidden text-xs text-(--color-text-muted) sm:inline">
            {translate("admin.dashboard.action_queue_clear_body")}
          </span>
        </div>
        <CheckCircle2 size={16} className="text-(--color-success)/60" aria-hidden />
      </section>
    );
  }

  return (
    <section
      aria-label={translate("admin.dashboard.action_queue_title")}
      className="rounded-2xl border border-(--color-warning)/30 bg-(--color-warning)/10 p-4 shadow-(--shadow-card) transition-colors hover:border-(--color-text-primary)/50"
    >
      <div className="flex flex-col gap-3 xl:flex-row xl:items-center">
        <div className="shrink-0 xl:w-64">
          <h2 className="flex items-center gap-2 text-lg font-bold text-(--color-text-primary)">
            <TriangleAlert size={18} className="shrink-0 text-(--color-warning)" aria-hidden />
            <span className="truncate">{translate("admin.dashboard.action_queue_title")}</span>
            <span className="rounded-full bg-(--color-warning)/15 px-2 py-0.5 font-mono text-xs font-bold text-(--color-warning) tabular-nums">
              {total}
            </span>
          </h2>
          <p className="mt-0.5 truncate text-xs text-(--color-text-muted)">
            {translate("admin.dashboard.action_queue_subtitle")}
          </p>
        </div>

        <div className="grid flex-1 grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-5">
          {QUEUE_ITEMS.map((item) => {
            const count = queue[item.key];
            const Icon = item.icon;
            const hasPending = count > 0;
            // Urgent queues (money stuck) read danger, plain pending reads
            // warning, empty reads muted — the strip itself stays one surface.
            const accentClass = !hasPending
              ? "text-(--color-text-muted)"
              : item.isUrgent
                ? "text-(--color-danger)"
                : "text-(--color-warning)";

            return (
              <Link
                key={item.key}
                href={item.href}
                className={`group flex items-center gap-2 rounded-lg border border-(--color-border)/60 bg-(--color-surface)/70 px-2.5 py-2 transition-colors hover:border-(--color-text-primary)/50 hover:bg-(--color-surface) ${PRESS_SOFT_CLASS} ${
                  hasPending ? "" : "opacity-60"
                }`}
              >
                <Icon size={15} className={`shrink-0 ${accentClass}`} aria-hidden />
                <span
                  className={`font-mono text-sm font-black tracking-tight tabular-nums ${accentClass}`}
                >
                  {count}
                </span>
                <span className="min-w-0 truncate text-xs font-medium text-(--color-text-primary)">
                  {translate(item.labelKey)}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
