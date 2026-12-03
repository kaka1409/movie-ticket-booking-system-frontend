"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Scale } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import Badge from "@/components/ui/Badge";
import AdminPagination from "@/app/(admin)/admin/components/shared/AdminPagination";
import AdminTable, {
  type AdminTableColumn,
} from "@/app/(admin)/admin/components/shared/AdminTable";
import { formatVND } from "@/libs/utils";
import { formatDate, formatRelativeTime } from "@/libs/date";
import type { AdminPaginationMeta } from "@/features/admin/types";
import type {
  AdminReconciliation,
  AdminReconciliationStatus,
  AdminTransferStatus,
} from "@/features/admin/types/reconciliations";
import ReconciliationsFiltersCard from "./ReconciliationsFiltersCard";
import ReconciliationDetailPanel from "./ReconciliationDetailPanel";

interface ReconciliationsManagerProps {
  reconciliations: AdminReconciliation[];
  pagination: AdminPaginationMeta;
  /** Committed status filter — "" means every obligation. */
  status: AdminReconciliationStatus | "";
}

function reconciliationBadgeVariant(status: AdminReconciliationStatus) {
  return status === "pending" ? ("gold" as const) : ("success" as const);
}

function bookingBadgeVariant(status: string) {
  if (status === "paid") return "success" as const;
  if (status === "pending") return "gold" as const;
  if (status === "cancelled" || status === "expired") return "error" as const;
  return "neutral" as const;
}

function transferBadgeVariant(status: AdminTransferStatus) {
  if (status === "accepted") return "success" as const;
  if (status === "pending" || status === "awaiting_payment") return "gold" as const;
  if (status === "declined") return "neutral" as const;
  return "error" as const;
}

/**
 * Reconciliation queue plus its expandable-row detail. Backend-paginated and
 * oldest-first: filters and page live in the URL, one navigation per Apply.
 */
export default function ReconciliationsManager({
  reconciliations,
  pagination,
  status,
}: ReconciliationsManagerProps) {
  const { translate, locale } = useLocale();
  const router = useRouter();
  const [isNavigating, startNavigation] = useTransition();

  const buildHref = (statusFilter: AdminReconciliationStatus | "", page = 1) => {
    const params = new URLSearchParams();
    if (statusFilter !== "") params.set("status", statusFilter);
    if (page > 1) params.set("page", String(page));
    const query = params.toString();
    return query === "" ? "/admin/reconciliations" : `/admin/reconciliations?${query}`;
  };

  const isFiltered = status !== "";

  const columns: AdminTableColumn<AdminReconciliation>[] = [
    {
      id: "reason",
      headerKey: "admin.reconciliations.column_reason",
      cell: (row) => (
        <div className="flex min-w-0 items-start gap-2">
          <Badge variant={reconciliationBadgeVariant(row.status)} size="xs" className="mt-0.5">
            {translate(`admin.reconciliations.status_${row.status}`)}
          </Badge>
          <p className="line-clamp-2 min-w-0 text-[12px] text-(--color-text-primary)">
            {row.reason}
          </p>
        </div>
      ),
    },
    {
      id: "recipient",
      headerKey: "admin.reconciliations.column_recipient",
      cell: (row) => (
        <div className="min-w-0">
          <p className="truncate font-semibold text-(--color-text-primary)">
            {row.transfer.recipient.name}
          </p>
          <p className="truncate text-[11px] text-(--color-text-muted)">
            {row.transfer.recipient.email}
          </p>
        </div>
      ),
    },
    {
      id: "amount",
      headerKey: "admin.reconciliations.column_amount",
      align: "right",
      className: "w-28",
      cell: (row) => (
        <span className="tabular-nums font-semibold">{formatVND(row.transfer.amount, locale)}</span>
      ),
    },
    {
      id: "booking",
      headerKey: "admin.reconciliations.column_booking",
      className: "w-28",
      cell: (row) => (
        <Badge variant={bookingBadgeVariant(row.booking.status)} size="xs">
          {translate(`admin.transactions.status_${row.booking.status}`)}
        </Badge>
      ),
    },
    {
      id: "transfer",
      headerKey: "admin.reconciliations.column_transfer",
      className: "w-32",
      cell: (row) => (
        <Badge variant={transferBadgeVariant(row.transfer.status)} size="xs">
          {translate(`admin.reconciliations.transfer_status_${row.transfer.status}`)}
        </Badge>
      ),
    },
    {
      id: "queued",
      headerKey: "admin.reconciliations.column_queued",
      className: "w-32",
      cell: (row) => {
        const relative = formatRelativeTime(row.createdAt, locale);
        return (
          <div className="flex flex-col">
            {/* The queue is oldest-first: age is the triage signal, so pending
                rows shout it in gold. */}
            <span
              className={
                row.status === "pending"
                  ? "font-semibold text-(--color-gold)"
                  : "text-(--color-text-secondary)"
              }
            >
              {relative || formatDate(row.createdAt, locale)}
            </span>
            <span className="text-[11px] text-(--color-text-muted)">
              {formatDate(row.createdAt, locale)}
            </span>
          </div>
        );
      },
    },
  ];

  return (
    <>
      <ReconciliationsFiltersCard
        status={status}
        total={pagination.total}
        isFiltered={isFiltered}
        onApply={(nextStatus) => startNavigation(() => router.push(buildHref(nextStatus)))}
        onClear={() => startNavigation(() => router.push("/admin/reconciliations"))}
      />

      <div className={isNavigating ? "pointer-events-none opacity-60 transition-opacity" : ""}>
        <AdminTable
          columns={columns}
          rows={reconciliations}
          getRowId={(row) => row.id}
          emptyIcon={Scale}
          emptyTitleKey={
            isFiltered ? "admin.common.no_results" : "admin.reconciliations.empty_title"
          }
          emptyDescriptionKey={
            isFiltered ? "admin.common.no_results_body" : "admin.reconciliations.empty_body"
          }
          captionKey="admin.reconciliations.title"
          renderExpanded={(row) => <ReconciliationDetailPanel key={row.id} reconciliation={row} />}
        />

        <AdminPagination
          page={pagination.page}
          totalPages={pagination.totalPages}
          hrefFor={(page) => buildHref(status, page)}
        />
      </div>
    </>
  );
}
