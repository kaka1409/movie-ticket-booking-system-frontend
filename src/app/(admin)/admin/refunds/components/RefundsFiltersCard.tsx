"use client";

import { useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import AdminButton from "@/app/(admin)/admin/components/shared/AdminButton";
import AdminFilterChipGroup from "@/app/(admin)/admin/components/shared/AdminFilterChips";
import { ADMIN_CARD_CLASS } from "@/features/admin/constants";
import type { AdminRefundStatus } from "@/features/admin/types/refunds";

/** Draft the card hands to `onApply` — the wire `status` param value. */
export interface RefundFilterDraft {
  status: string;
}

const STATUS_OPTIONS: { value: AdminRefundStatus; labelKey: string }[] = [
  { value: "pending", labelKey: "admin.refunds.status_pending" },
  { value: "processing", labelKey: "admin.refunds.status_processing" },
  { value: "succeeded", labelKey: "admin.refunds.status_succeeded" },
  { value: "failed", labelKey: "admin.refunds.status_failed" },
];

/**
 * Filter card above the refund table: one chip group over the four lifecycle
 * statuses. Edits stay local until Apply — one URL navigation per commit.
 */
export default function RefundsFiltersCard({
  status,
  total,
  isFiltered,
  onApply,
  onClear,
}: {
  status: string;
  total: number;
  isFiltered: boolean;
  onApply: (draft: RefundFilterDraft) => void;
  onClear: () => void;
}) {
  const { translate } = useLocale();
  const [statusValue, setStatusValue] = useState(status);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onApply({ status: statusValue });
  };

  const handleClear = () => {
    setStatusValue("");
    onClear();
  };

  return (
    <form onSubmit={handleSubmit} className={`${ADMIN_CARD_CLASS} mb-3 p-3`}>
      <AdminFilterChipGroup
        labelKey="admin.common.status"
        options={STATUS_OPTIONS}
        value={statusValue}
        onChange={setStatusValue}
      />

      <div className="mt-3 flex items-center gap-2 border-t border-(--color-border) pt-3">
        <AdminButton type="submit" variant="primary" size="md">
          {translate("admin.common.apply")}
        </AdminButton>
        {isFiltered && (
          <AdminButton onClick={handleClear}>{translate("admin.common.clear_filters")}</AdminButton>
        )}
        <p className="ml-auto text-[11px] font-semibold text-(--color-text-muted)">
          {translate("admin.common.total")}: {total}
        </p>
      </div>
    </form>
  );
}
