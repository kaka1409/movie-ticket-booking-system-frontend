"use client";

import Link from "next/link";
import { useLocale } from "@/contexts/LocaleContext";
import { formatVND } from "@/libs/utils";
import Badge from "@/components/ui/Badge";
import type { ProcessingTicket } from "@/features/tickets/types";

/**
 * The money chip on a processing-tab card — the backend already decided why the
 * ticket sits in this bucket, so the badge only translates `obligation` (with
 * the summary-level refund fields as fallback when `obligation` is absent).
 * A failed refund links to support; the summary wire carries no method label,
 * so none is shown here (the detail page's refunds section has it).
 */
export default function ObligationBadge({ ticket }: { ticket: ProcessingTicket }) {
  const { translate, locale } = useLocale();
  const obligation = ticket.obligation;

  if (obligation?.kind === "transfer_payment") {
    return (
      <Badge variant="gold" size="sm">
        {translate("tickets.obligation.awaiting_payment").replace(
          "{amount}",
          formatVND(obligation.amount, locale),
        )}
      </Badge>
    );
  }

  const refundStatus = obligation?.refundStatus ?? ticket.refundStatus;
  const refundAmount = obligation?.amount ?? ticket.refundAmount ?? 0;

  if (refundStatus === "failed") {
    return (
      <Link href="/contact" className="inline-flex rounded-full">
        <Badge variant="error" size="sm">
          {translate("tickets.obligation.refund_failed")}
        </Badge>
      </Link>
    );
  }

  if (refundStatus === "pending" || refundStatus === "processing") {
    return (
      <Badge variant="gold" size="sm">
        {translate("tickets.obligation.refunding").replace(
          "{amount}",
          formatVND(refundAmount, locale),
        )}
      </Badge>
    );
  }

  return null;
}
