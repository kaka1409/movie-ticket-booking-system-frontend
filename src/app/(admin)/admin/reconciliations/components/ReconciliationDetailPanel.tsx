"use client";

import { useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLocale } from "@/contexts/LocaleContext";
import { useToast } from "@/contexts/ToastContext";
import Badge from "@/components/ui/Badge";
import AdminButton from "@/app/(admin)/admin/components/shared/AdminButton";
import AdminAvatar from "../../components/shared/AdminAvatar";
import { formatVND } from "@/libs/utils";
import { resolveAdminError } from "@/features/admin/utils/errorMessages";
import { resolveAdminReconciliationAction } from "@/features/admin/actions/reconciliations.action";
import type {
  AdminReconciliation,
  AdminTransferStatus,
} from "@/features/admin/types/reconciliations";
import ResolveReconciliationDialog from "./ResolveReconciliationDialog";

const SECTION_TITLE_CLASS =
  "text-[10px] font-bold tracking-[0.14em] text-(--color-text-muted) uppercase";

function formatInstant(value: string): string {
  const timestamp = Date.parse(value);
  return Number.isNaN(timestamp) ? value : new Date(timestamp).toLocaleString();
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

/** One labelled value inside a detail section. */
function DetailRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <p className="text-(--color-text-primary)">
      <span className="text-(--color-text-muted)">{label}: </span>
      {children}
    </p>
  );
}

/**
 * Expanded-row detail for one reconciliation. The list row already carries
 * the full wire shape, so nothing is fetched here — resolving goes through
 * the Bearer-only write and `router.refresh()` re-reads the queue.
 */
export default function ReconciliationDetailPanel({
  reconciliation,
}: {
  reconciliation: AdminReconciliation;
}) {
  const { translate, locale } = useLocale();
  const { token } = useAuth();
  const { notify } = useToast();
  const router = useRouter();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const isPendingObligation = reconciliation.status === "pending";

  const handleResolve = (note: string) => {
    if (!token) return;
    startTransition(async () => {
      const result = await resolveAdminReconciliationAction(token, reconciliation.id, note);
      if (!result.success) {
        setActionError(resolveAdminError(result, translate));
        return;
      }
      setIsModalOpen(false);
      setActionError(null);
      notify(translate("admin.reconciliations.resolved"), { variant: "success" });
      router.refresh();
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 text-[12px] sm:grid-cols-2 lg:grid-cols-4">
        <section>
          <h4 className={SECTION_TITLE_CLASS}>
            {translate("admin.reconciliations.detail_obligation")}
          </h4>
          <div className="mt-1 space-y-1">
            <DetailRow label={translate("admin.reconciliations.field_reason")}>
              {reconciliation.reason}
            </DetailRow>
            <DetailRow label={translate("admin.reconciliations.field_status")}>
              <Badge variant={isPendingObligation ? "gold" : "success"} size="xs">
                {translate(`admin.reconciliations.status_${reconciliation.status}`)}
              </Badge>
            </DetailRow>
            {reconciliation.status === "resolved" && (
              <>
                <DetailRow label={translate("admin.reconciliations.field_resolution_note")}>
                  {reconciliation.resolutionNote ?? "—"}
                </DetailRow>
                {reconciliation.resolvedAt && (
                  <DetailRow label={translate("admin.reconciliations.field_resolved_at")}>
                    {formatInstant(reconciliation.resolvedAt)}
                  </DetailRow>
                )}
              </>
            )}
            <DetailRow label={translate("admin.reconciliations.field_queued_at")}>
              {formatInstant(reconciliation.createdAt)}
            </DetailRow>
            <DetailRow label={translate("admin.reconciliations.field_updated_at")}>
              {formatInstant(reconciliation.updatedAt)}
            </DetailRow>
          </div>
        </section>

        <section>
          <h4 className={SECTION_TITLE_CLASS}>
            {translate("admin.reconciliations.detail_transfer")}
          </h4>
          <div className="mt-1 space-y-1">
            <DetailRow label={translate("admin.reconciliations.field_transfer_id")}>
              <span className="break-all text-[11px]">{reconciliation.transfer.id}</span>
            </DetailRow>
            <DetailRow label={translate("admin.reconciliations.field_ticket")}>
              <span className="break-all text-[11px]">{reconciliation.transfer.ticketId}</span>
            </DetailRow>
            <DetailRow label={translate("admin.reconciliations.field_recipient")}>
              <span className="flex items-center gap-1.5">
                <AdminAvatar name={reconciliation.transfer.recipient.name} size={16} />
                {reconciliation.transfer.recipient.name}
              </span>
              <span className="block text-[11px] text-(--color-text-muted)">
                {reconciliation.transfer.recipient.email}
              </span>
            </DetailRow>
            <DetailRow label={translate("admin.reconciliations.field_amount")}>
              <span className="tabular-nums font-semibold">
                {formatVND(reconciliation.transfer.amount, locale)}
              </span>
            </DetailRow>
            <DetailRow label={translate("admin.reconciliations.field_status")}>
              <Badge variant={transferBadgeVariant(reconciliation.transfer.status)} size="xs">
                {translate(
                  `admin.reconciliations.transfer_status_${reconciliation.transfer.status}`,
                )}
              </Badge>
            </DetailRow>
          </div>
        </section>

        <section>
          <h4 className={SECTION_TITLE_CLASS}>
            {translate("admin.reconciliations.detail_booking")}
          </h4>
          <div className="mt-1 space-y-1">
            <DetailRow label={translate("admin.reconciliations.field_booking_id")}>
              <span className="break-all text-[11px]">{reconciliation.booking.id}</span>
            </DetailRow>
            <DetailRow label={translate("admin.reconciliations.field_owner")}>
              <span className="flex items-center gap-1.5">
                <AdminAvatar name={reconciliation.booking.user.name} size={16} />
                {reconciliation.booking.user.name}
              </span>
              <span className="block text-[11px] text-(--color-text-muted)">
                {reconciliation.booking.user.email}
              </span>
            </DetailRow>
            <DetailRow label={translate("admin.reconciliations.field_status")}>
              <Badge variant={bookingBadgeVariant(reconciliation.booking.status)} size="xs">
                {translate(`admin.transactions.status_${reconciliation.booking.status}`)}
              </Badge>
            </DetailRow>
          </div>
        </section>

        <section>
          <h4 className={SECTION_TITLE_CLASS}>
            {translate("admin.reconciliations.detail_payment")}
          </h4>
          <div className="mt-1 space-y-1">
            <DetailRow label={translate("admin.reconciliations.field_payment_id")}>
              <span className="break-all text-[11px]">{reconciliation.payment.id}</span>
            </DetailRow>
            <DetailRow label={translate("admin.reconciliations.field_method")}>
              {translate(`admin.transactions.method_${reconciliation.payment.method}`)}
            </DetailRow>
            <DetailRow label={translate("admin.reconciliations.field_amount")}>
              <span className="tabular-nums font-semibold">
                {formatVND(reconciliation.payment.amount, locale)}
              </span>
            </DetailRow>
            <DetailRow label={translate("admin.reconciliations.field_transaction_ref")}>
              {reconciliation.payment.transactionRef ?? "—"}
            </DetailRow>
          </div>
        </section>
      </div>

      {isPendingObligation && (
        <div className="flex items-center gap-2 border-t border-(--color-border) pt-3">
          <AdminButton
            size="sm"
            variant="primary"
            disabled={isPending}
            onClick={() => {
              setActionError(null);
              setIsModalOpen(true);
            }}
          >
            {translate("admin.reconciliations.resolve_action")}
          </AdminButton>
        </div>
      )}

      <ResolveReconciliationDialog
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleResolve}
        error={actionError}
        isPending={isPending}
      />
    </div>
  );
}
