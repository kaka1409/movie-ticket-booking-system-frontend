"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  CreditCard,
  ListChecks,
  RotateCcw,
  ShieldBan,
  Ticket,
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
 * High-density operational triage hub.
 * Replaces generic toy-colored tiles with an authoritative operational queue
 * alerting the manager to customer-facing escalations and pending approvals.
 */
export default function ActionQueueCard({ queue }: ActionQueueCardProps) {
  const { translate } = useLocale();
  const total = QUEUE_ITEMS.reduce((sum, item) => sum + queue[item.key], 0);

  if (total === 0) {
    return (
      <section
        aria-label={translate("admin.dashboard.action_queue_title")}
        className="flex items-center justify-between gap-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 px-4 py-3"
      >
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
          </span>
          <span className="text-xs font-semibold text-emerald-400">
            {translate("admin.dashboard.action_queue_clear")}
          </span>
          <span className="hidden text-xs text-(--color-text-muted) sm:inline">—</span>
          <span className="hidden text-xs text-(--color-text-muted) sm:inline">
            All cinema ticketing, payments, and moderation queues are settled.
          </span>
        </div>
        <CheckCircle2 size={16} className="text-emerald-500/60" aria-hidden />
      </section>
    );
  }

  return (
    <section
      aria-label={translate("admin.dashboard.action_queue_title")}
      className="rounded-2xl border border-amber-500/30 bg-(--color-surface) p-4 shadow-(--shadow-card) md:p-5"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-75" />
            <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-amber-500" />
          </span>
          <div>
            <h2 className="flex items-center gap-2 text-sm font-black tracking-tight text-(--color-text-primary)">
              <span>{translate("admin.dashboard.action_queue_title")}</span>
              <span className="font-mono text-2xs font-bold text-amber-500">
                [{total} {translate("admin.dashboard.action_queue_pending_suffix")}]
              </span>
            </h2>
            <p className="text-3xs text-(--color-text-muted)">
              {translate("admin.dashboard.action_queue_subtitle")}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {QUEUE_ITEMS.map((item) => {
          const count = queue[item.key];
          const Icon = item.icon;
          const hasPending = count > 0;

          return (
            <Link
              key={item.key}
              href={item.href}
              className={`group flex flex-col justify-between rounded-xl border p-3 transition-colors ${PRESS_SOFT_CLASS} ${
                hasPending
                  ? item.isUrgent
                    ? "border-amber-500/40 bg-amber-500/5 hover:border-amber-500 hover:bg-amber-500/10"
                    : "border-(--color-border) bg-(--color-surface-2)/40 hover:border-(--color-gold)/50 hover:bg-(--color-surface-2)"
                  : "border-(--color-border)/50 bg-(--color-surface-2)/20 opacity-60 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between text-(--color-text-muted)">
                <Icon
                  size={14}
                  className={
                    hasPending
                      ? item.isUrgent
                        ? "text-amber-500"
                        : "text-(--color-gold)"
                      : undefined
                  }
                  aria-hidden
                />
                <ArrowUpRight
                  size={12}
                  className="opacity-0 transition-opacity group-hover:opacity-100 text-(--color-gold)"
                />
              </div>

              <div className="mt-2">
                <span className="font-mono text-xl font-black tracking-tight text-(--color-text-primary) tabular-nums">
                  {count}
                </span>
                <p className="mt-0.5 truncate text-3xs font-medium text-(--color-text-secondary)">
                  {translate(item.labelKey)}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
