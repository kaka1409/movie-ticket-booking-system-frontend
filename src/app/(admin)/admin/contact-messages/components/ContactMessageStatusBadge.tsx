"use client";

import { useLocale } from "@/contexts/LocaleContext";
import Badge from "@/components/ui/Badge";
import type { AdminContactMessageStatus } from "@/features/admin/types/contact-messages";

/**
 * NEW is the attention colour (gold), REPLIED reads as resolved, CLOSED sits
 * dimmest; READ stays neutral — it is triaged but not yet answered.
 */
const STATUS_VARIANT: Record<AdminContactMessageStatus, "gold" | "neutral" | "success" | "dark"> = {
  NEW: "gold",
  READ: "neutral",
  REPLIED: "success",
  CLOSED: "dark",
};

/** Status pill shared by the inbox table column and the expanded detail panel. */
export default function ContactMessageStatusBadge({
  status,
}: {
  status: AdminContactMessageStatus;
}) {
  const { translate } = useLocale();

  return (
    <Badge variant={STATUS_VARIANT[status]} size="xs">
      {translate(`admin.contact_messages.status_${status}`)}
    </Badge>
  );
}
