"use client";

import { useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import AdminButton from "@/app/(admin)/admin/components/shared/AdminButton";
import AdminFilterChipGroup from "@/app/(admin)/admin/components/shared/AdminFilterChips";
import { ADMIN_CARD_CLASS } from "@/features/admin/constants";
import type { AdminReconciliationStatus } from "@/features/admin/types/reconciliations";

const RECONCILIATION_STATUSES: AdminReconciliationStatus[] = ["pending", "resolved"];

/**
 * Filter card above the reconciliation table — a single status chip group.
 * Edits stay local until Apply, same shape as the other console filter cards.
 */
export default function ReconciliationsFiltersCard({
  status,
  total,
  isFiltered,
  onApply,
  onClear,
}: {
  status: AdminReconciliationStatus | "";
  total: number;
  isFiltered: boolean;
  onApply: (status: AdminReconciliationStatus | "") => void;
  onClear: () => void;
}) {
  const { translate } = useLocale();
  const [statusValue, setStatusValue] = useState(status);

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onApply(statusValue);
  };

  const handleClear = () => {
    setStatusValue("");
    onClear();
  };

  return (
    <form onSubmit={handleSubmit} className={`${ADMIN_CARD_CLASS} mb-3 p-3`}>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <AdminFilterChipGroup
          labelKey="admin.reconciliations.filter_status"
          options={RECONCILIATION_STATUSES.map((option) => ({
            value: option,
            labelKey: `admin.reconciliations.status_${option}`,
          }))}
          value={statusValue}
          onChange={(value) => setStatusValue(value as AdminReconciliationStatus | "")}
        />
      </div>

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
