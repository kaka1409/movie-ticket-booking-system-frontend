"use client";

import { useLocale } from "@/contexts/LocaleContext";
import AdminButton from "@/app/(admin)/admin/components/shared/AdminButton";
import AdminFilterChipGroup from "@/app/(admin)/admin/components/shared/AdminFilterChips";
import { ADMIN_CARD_CLASS } from "@/features/admin/constants";
import type { AdminContactMessageStatus } from "@/features/admin/types/contact-messages";

const STATUS_OPTIONS: AdminContactMessageStatus[] = ["NEW", "READ", "REPLIED", "CLOSED"];

/**
 * Single-filter card for the contact inbox. Unlike the draft+Apply cards the
 * chip group commits on click — there is only one filter, so a draft would add
 * a click without adding safety. The "All" chip clears the `status` param.
 */
export default function ContactMessagesFiltersCard({
  status,
  total,
  isFiltered,
  onStatusChange,
  onClear,
}: {
  status: AdminContactMessageStatus | "";
  total: number;
  isFiltered: boolean;
  onStatusChange: (status: string) => void;
  onClear: () => void;
}) {
  const { translate } = useLocale();

  return (
    <div className={`${ADMIN_CARD_CLASS} mb-3 p-3`}>
      <AdminFilterChipGroup
        labelKey="admin.contact_messages.column_status"
        options={STATUS_OPTIONS.map((option) => ({
          value: option,
          labelKey: `admin.contact_messages.status_${option}`,
        }))}
        value={status}
        onChange={onStatusChange}
      />

      <div className="mt-3 flex items-center gap-2 border-t border-(--color-border) pt-3">
        {isFiltered && (
          <AdminButton onClick={onClear}>{translate("admin.common.clear_filters")}</AdminButton>
        )}
        <p className="ml-auto text-[11px] font-semibold text-(--color-text-muted)">
          {translate("admin.common.total")}: {total}
        </p>
      </div>
    </div>
  );
}
