"use client";

import { useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLocale } from "@/contexts/LocaleContext";
import { useToast } from "@/contexts/ToastContext";
import Badge from "@/components/ui/Badge";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import ErrorAlert from "@/components/ui/ErrorAlert";
import AdminButton from "@/app/(admin)/admin/components/shared/AdminButton";
import { formatVND } from "@/libs/utils";
import { resolveAdminError } from "@/features/admin/utils/errorMessages";
import { retryAdminRefundAction } from "@/features/admin/actions/refunds.action";
import type { AdminRefund } from "@/features/admin/types/refunds";

function formatDateTime(value: string | null): string {
  if (!value) return "—";
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "—" : date.toLocaleString();
}

function refundStatusVariant(status: AdminRefund["status"]) {
  if (status === "succeeded") return "success" as const;
  if (status === "failed") return "error" as const;
  return "gold" as const;
}

function DetailField({ labelKey, children }: { labelKey: string; children: ReactNode }) {
  const { translate } = useLocale();
  return (
    <div className="min-w-0">
      <dt className="text-[10px] font-bold tracking-[0.14em] text-(--color-text-muted) uppercase">
        {translate(labelKey)}
      </dt>
      <dd className="mt-0.5 break-all text-(--color-text-primary)">{children}</dd>
    </div>
  );
}

/**
 * Expanded-row detail for one refund. The list row already carries the full
 * wire shape (payment, booking, customer), so the panel renders it directly —
 * no detail fetch. Retry is offered only on `failed` rows and goes through a
 * confirm dialog: the write requeues a real provider call.
 */
export default function RefundDetailPanel({ refund }: { refund: AdminRefund }) {
  const { translate, locale } = useLocale();
  const { token } = useAuth();
  const { notify } = useToast();
  const router = useRouter();
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const payer =
    refund.payment.kind === "transfer"
      ? refund.payment.transferRecipient
      : refund.payment.booking.user;

  const handleRetry = () => {
    if (!token) return;
    startTransition(async () => {
      const result = await retryAdminRefundAction(token, refund.id);
      if (!result.success) {
        // A 409 means somebody else already moved the row out of `failed`.
        setActionError(resolveAdminError(result, translate));
        return;
      }
      setIsConfirmOpen(false);
      notify(translate("admin.refunds.retry_done"), { variant: "success" });
      router.refresh();
    });
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 text-[12px] sm:grid-cols-2 lg:grid-cols-4">
        <section>
          <h4 className="text-[10px] font-bold tracking-[0.14em] text-(--color-text-muted) uppercase">
            {translate("admin.refunds.detail_payment")}
          </h4>
          <dl className="mt-2 space-y-2">
            <DetailField labelKey="admin.refunds.field_method">
              {translate(`admin.refunds.method_${refund.payment.method}`)}
            </DetailField>
            <DetailField labelKey="admin.refunds.field_kind">
              {translate(`admin.refunds.kind_${refund.payment.kind}`)}
            </DetailField>
            <DetailField labelKey="admin.refunds.field_amount">
              {formatVND(refund.payment.amount, locale)}
            </DetailField>
            <DetailField labelKey="admin.refunds.field_transaction_ref">
              {refund.payment.transactionRef ?? "—"}
            </DetailField>
            <DetailField labelKey="admin.refunds.field_payment_id">{refund.payment.id}</DetailField>
          </dl>
        </section>

        <section>
          <h4 className="text-[10px] font-bold tracking-[0.14em] text-(--color-text-muted) uppercase">
            {translate("admin.refunds.detail_booking")}
          </h4>
          <dl className="mt-2 space-y-2">
            <DetailField labelKey="admin.refunds.field_booking_id">
              {refund.payment.booking.id}
            </DetailField>
            <DetailField labelKey="admin.refunds.field_booking_status">
              <Badge
                variant={
                  refund.payment.booking.status === "paid"
                    ? "success"
                    : refund.payment.booking.status === "pending"
                      ? "gold"
                      : "error"
                }
                size="xs"
              >
                {translate(`admin.transactions.status_${refund.payment.booking.status}`)}
              </Badge>
            </DetailField>
          </dl>
        </section>

        <section>
          <h4 className="text-[10px] font-bold tracking-[0.14em] text-(--color-text-muted) uppercase">
            {translate("admin.refunds.detail_customer")}
          </h4>
          <dl className="mt-2 space-y-2">
            <DetailField labelKey="admin.refunds.field_name">{payer?.name ?? "—"}</DetailField>
            <DetailField labelKey="admin.refunds.field_email">{payer?.email ?? "—"}</DetailField>
            {refund.payment.kind === "transfer" && refund.payment.booking.user.email && (
              <DetailField labelKey="admin.refunds.field_booking_user">
                {refund.payment.booking.user.name} · {refund.payment.booking.user.email}
              </DetailField>
            )}
          </dl>
        </section>

        <section>
          <h4 className="text-[10px] font-bold tracking-[0.14em] text-(--color-text-muted) uppercase">
            {translate("admin.refunds.detail_refund")}
          </h4>
          <dl className="mt-2 space-y-2">
            <DetailField labelKey="admin.refunds.field_status">
              <Badge variant={refundStatusVariant(refund.status)} size="xs">
                {translate(`admin.refunds.status_${refund.status}`)}
              </Badge>
            </DetailField>
            <DetailField labelKey="admin.refunds.field_reason">
              {refund.reason
                ? translate(`admin.refunds.reason_${refund.reason}`)
                : translate("admin.common.none")}
            </DetailField>
            <DetailField labelKey="admin.refunds.field_attempts">{refund.attempts}</DetailField>
            <DetailField labelKey="admin.refunds.field_provider_request">
              {refund.providerRequestId ?? "—"}
            </DetailField>
            <DetailField labelKey="admin.refunds.field_provider_refund">
              {refund.providerRefundId ?? "—"}
            </DetailField>
            <DetailField labelKey="admin.refunds.field_failure">
              {refund.failureReason ?? "—"}
            </DetailField>
            <DetailField labelKey="admin.refunds.field_completed">
              {formatDateTime(refund.completedAt)}
            </DetailField>
            <DetailField labelKey="admin.refunds.field_created">
              {formatDateTime(refund.createdAt)}
            </DetailField>
            <DetailField labelKey="admin.refunds.field_updated">
              {formatDateTime(refund.updatedAt)}
            </DetailField>
          </dl>
        </section>
      </div>

      <div className="flex items-center gap-2 border-t border-(--color-border) pt-3">
        {refund.status === "failed" && (
          <AdminButton
            size="sm"
            variant="primary"
            disabled={isPending}
            onClick={() => {
              setActionError(null);
              setIsConfirmOpen(true);
            }}
          >
            {translate("admin.refunds.retry")}
          </AdminButton>
        )}
        {actionError && <ErrorAlert message={actionError} />}
      </div>

      <ConfirmDialog
        isOpen={isConfirmOpen}
        onClose={() => setIsConfirmOpen(false)}
        onConfirm={handleRetry}
        title={translate("admin.refunds.retry_title")}
        description={translate("admin.refunds.retry_body")}
        confirmLabel={translate("admin.refunds.retry")}
        cancelLabel={translate("admin.common.cancel")}
        isPending={isPending}
      />
    </div>
  );
}
