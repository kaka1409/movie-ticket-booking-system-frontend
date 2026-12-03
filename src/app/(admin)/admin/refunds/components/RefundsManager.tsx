"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Undo2 } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import Badge from "@/components/ui/Badge";
import AdminPagination from "@/app/(admin)/admin/components/shared/AdminPagination";
import AdminTable, {
  type AdminTableColumn,
} from "@/app/(admin)/admin/components/shared/AdminTable";
import { formatDate } from "@/libs/date";
import { formatVND } from "@/libs/utils";
import type { AdminPaginationMeta } from "@/features/admin/types";
import type { AdminRefund, AdminRefundStatus } from "@/features/admin/types/refunds";
import AdminAvatar from "../../components/shared/AdminAvatar";
import RefundsFiltersCard, { type RefundFilterDraft } from "./RefundsFiltersCard";
import RefundDetailPanel from "./RefundDetailPanel";

interface RefundsManagerProps {
  refunds: AdminRefund[];
  pagination: AdminPaginationMeta;
  /** Committed `status` filter from the URL — `""` means all statuses. */
  status: AdminRefundStatus | "";
  locale: "en" | "vn";
}

/** The account that paid: transfer recipients settle to themselves, everyone else via the booking user. */
function refundPayer(refund: AdminRefund) {
  return refund.payment.kind === "transfer"
    ? refund.payment.transferRecipient
    : refund.payment.booking.user;
}

function refundStatusVariant(status: AdminRefundStatus) {
  if (status === "succeeded") return "success" as const;
  if (status === "failed") return "error" as const;
  // pending/processing still owe the customer money — attention, not success.
  return "gold" as const;
}

/**
 * Refund table plus its expandable-row detail. Backend-paginated like the
 * transactions list: the `status` filter and page live in the URL, one
 * navigation per Apply.
 */
export default function RefundsManager({
  refunds,
  pagination,
  status,
  locale,
}: RefundsManagerProps) {
  const { translate } = useLocale();
  const router = useRouter();
  const [isNavigating, startNavigation] = useTransition();

  const buildHref = (statusValue: string, page = 1) => {
    const params = new URLSearchParams();
    if (statusValue !== "") params.set("status", statusValue);
    if (page > 1) params.set("page", String(page));
    const query = params.toString();
    return query === "" ? "/admin/refunds" : `/admin/refunds?${query}`;
  };

  const isFiltered = status !== "";

  const columns: AdminTableColumn<AdminRefund>[] = [
    {
      id: "customer",
      headerKey: "admin.refunds.column_customer",
      cell: (row) => {
        const payer = refundPayer(row);
        return (
          <div className="flex min-w-0 items-center gap-2.5">
            <AdminAvatar name={payer?.name ?? payer?.email} size={28} />
            <div className="min-w-0">
              <p className="truncate font-semibold text-(--color-text-primary)">
                {payer?.name || payer?.email || "—"}
              </p>
              <p className="truncate text-[11px] text-(--color-text-muted)">{payer?.email}</p>
            </div>
          </div>
        );
      },
    },
    {
      id: "amount",
      headerKey: "admin.refunds.column_amount",
      className: "w-28",
      align: "right",
      cell: (row) => (
        <span className="tabular-nums font-semibold">{formatVND(row.amount, locale)}</span>
      ),
    },
    {
      id: "method",
      headerKey: "admin.refunds.column_method",
      className: "w-36",
      cell: (row) => (
        <div className="min-w-0">
          <p className="truncate text-[11px]">
            {translate(`admin.refunds.method_${row.payment.method}`)}
          </p>
          <p className="truncate text-[11px] text-(--color-text-muted)">
            {translate(`admin.refunds.kind_${row.payment.kind}`)}
          </p>
        </div>
      ),
    },
    {
      id: "status",
      headerKey: "admin.refunds.column_status",
      className: "w-28",
      cell: (row) => (
        <Badge variant={refundStatusVariant(row.status)} size="xs">
          {translate(`admin.refunds.status_${row.status}`)}
        </Badge>
      ),
    },
    {
      id: "reason",
      headerKey: "admin.refunds.column_reason",
      className: "w-40",
      cell: (row) =>
        row.reason ? (
          <span className="text-[11px]">{translate(`admin.refunds.reason_${row.reason}`)}</span>
        ) : (
          <span className="text-[11px] text-(--color-text-muted)">—</span>
        ),
    },
    {
      id: "attempts",
      headerKey: "admin.refunds.column_attempts",
      className: "w-20",
      align: "right",
      cell: (row) => <span className="tabular-nums">{row.attempts}</span>,
    },
    {
      id: "created",
      headerKey: "admin.refunds.column_created",
      className: "w-32",
      cell: (row) => <span className="text-[11px]">{formatDate(row.createdAt, locale)}</span>,
    },
  ];

  return (
    <>
      <RefundsFiltersCard
        status={status}
        total={pagination.total}
        isFiltered={isFiltered}
        onApply={(draft: RefundFilterDraft) =>
          startNavigation(() => router.push(buildHref(draft.status)))
        }
        onClear={() => startNavigation(() => router.push("/admin/refunds"))}
      />

      <div className={isNavigating ? "pointer-events-none opacity-60 transition-opacity" : ""}>
        <AdminTable
          columns={columns}
          rows={refunds}
          getRowId={(row) => row.id}
          emptyIcon={Undo2}
          emptyTitleKey={isFiltered ? "admin.common.no_results" : "admin.refunds.empty_title"}
          emptyDescriptionKey={
            isFiltered ? "admin.common.no_results_body" : "admin.refunds.empty_body"
          }
          captionKey="admin.refunds.title"
          renderExpanded={(row) => <RefundDetailPanel refund={row} />}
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
