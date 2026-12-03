import type { AdminBookingStatus, AdminPaymentMethodCode } from "./common";

/** Refund lifecycle on the wire — `failed` rows are the only retryable ones. */
export type AdminRefundStatus = "pending" | "processing" | "succeeded" | "failed";

/** Why the refund exists — stored on the Refund row by the producing flow. */
export type AdminRefundReason =
  | "user_cancelled"
  | "modification_downgrade"
  | "payment_after_expiry"
  | "duplicate_payment"
  | "transfer_settlement"
  | "admin_cancelled";

/** What the refunded payment was for. */
export type AdminPaymentKind =
  "booking" | "modification_topup" | "modification_refund" | "transfer";

/** The charge a refund reverses — detail rows carry the same shape as the list row. */
export interface AdminRefundPayment {
  id: string;
  method: AdminPaymentMethodCode;
  amount: number;
  transactionRef: string | null;
  kind: AdminPaymentKind;
  /** Payer on a ticket transfer — the recipient, not the original booker. */
  transferRecipient: {
    id: string;
    name: string;
    email: string;
  } | null;
  booking: {
    id: string;
    status: AdminBookingStatus;
    user: {
      id: string;
      name: string;
      email: string;
    };
  };
}

/** One row of the admin refunds console (`GET /admin/refunds`). */
export interface AdminRefund {
  id: string;
  paymentId: string;
  amount: number;
  status: AdminRefundStatus;
  reason: AdminRefundReason | null;
  attempts: number;
  providerRequestId: string | null;
  providerRefundId: string | null;
  failureReason: string | null;
  completedAt: string | null;
  createdAt: string;
  updatedAt: string;
  payment: AdminRefundPayment;
}

export interface AdminRefundQuery {
  page?: number;
  limit?: number;
  status?: AdminRefundStatus | "";
}
