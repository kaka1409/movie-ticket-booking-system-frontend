"use client";

import { RotateCcw } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { formatDate } from "@/libs/date";
import { formatVND } from "@/libs/utils";
import { getPaymentLabel } from "@/features/booking/utils/paymentBrand";
import type { BookingRefund, BookingRefundStatus } from "@/features/booking/types";
import { useTicketDetail } from "@/features/tickets/contexts/TicketDetailContext";
import Badge from "@/components/ui/Badge";
import MicroLabel from "@/components/ui/MicroLabel";

const STATUS_META: Record<
  BookingRefundStatus,
  { variant: "neutral" | "gold" | "success" | "error"; labelKey: string }
> = {
  pending: { variant: "neutral", labelKey: "tickets.refunds.status_pending" },
  processing: { variant: "gold", labelKey: "tickets.refunds.status_processing" },
  succeeded: { variant: "success", labelKey: "tickets.refunds.status_succeeded" },
  failed: { variant: "error", labelKey: "tickets.refunds.status_failed" },
};

/**
 * Refund history on the ticket detail receipt — one row per refund attempt on
 * the booking's settlement payment. Renders nothing when the payload carries
 * no refunds, so both device skins can drop it in unconditionally.
 */
export default function RefundsSection() {
  const { ticket } = useTicketDetail();
  const { translate } = useLocale();
  const refunds = ticket.refunds ?? [];

  if (refunds.length === 0) return null;

  return (
    <div className="space-y-2">
      <MicroLabel className="flex items-center gap-1.5 text-white/60">
        <RotateCcw size={10} />
        {translate("tickets.refunds.title")}
      </MicroLabel>
      <div className="space-y-2">
        {refunds.map((refund) => (
          <RefundRow key={refund.id} refund={refund} />
        ))}
      </div>
    </div>
  );
}

function RefundRow({ refund }: { refund: BookingRefund }) {
  const { translate, locale } = useLocale();
  const statusMeta = STATUS_META[refund.status];
  // The detail payload carries the method code only — no catalog on this page,
  // so the label falls back to the prettified id ("simulated" → "Simulated").
  const methodLabel = refund.method ? getPaymentLabel([], refund.method) : null;

  return (
    <div className="rounded-xl border border-(--color-border) bg-(--color-surface-2) px-3 py-2.5">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-bold text-white">{formatVND(refund.amount, locale)}</span>
        <Badge variant={statusMeta.variant} size="xs" className="uppercase">
          {translate(statusMeta.labelKey)}
        </Badge>
      </div>

      <p className="mt-1 text-xs text-(--color-text-muted)">
        {[
          methodLabel,
          `${translate("tickets.refunds.requested_label")}: ${formatDate(refund.createdAt, locale)}`,
        ]
          .filter(Boolean)
          .join(" · ")}
      </p>

      {refund.reason && <p className="mt-1 text-xs text-(--color-text-muted)">{refund.reason}</p>}

      {(refund.providerRefundId || refund.completedAt) && (
        <p className="mt-1 text-2xs text-(--color-text-muted)/70">
          {[
            refund.providerRefundId &&
              `${translate("tickets.refunds.reference_label")}: ${refund.providerRefundId}`,
            refund.completedAt &&
              `${translate("tickets.refunds.completed_label")}: ${formatDate(refund.completedAt, locale)}`,
          ]
            .filter(Boolean)
            .join(" · ")}
        </p>
      )}
    </div>
  );
}
