import type { AdminBookingStatus, AdminPaymentMethodCode } from "./common";

/** Lifecycle of one settlement reconciliation obligation. */
export type AdminReconciliationStatus = "pending" | "resolved";

/** Ticket-transfer states a reconciliation row can reference. */
export type AdminTransferStatus =
  "pending" | "awaiting_payment" | "accepted" | "declined" | "cancelled" | "expired";

export interface AdminReconciliationParty {
  id: string;
  name: string;
  email: string;
}

/**
 * One settlement reconciliation: a money obligation the backend could not
 * settle automatically (e.g. a refund with no payable target). The list row
 * carries the full wire shape, so the expanded panel renders it directly.
 */
export interface AdminReconciliation {
  id: string;
  /** Free-form backend reason — render as-is, never enum it. */
  reason: string;
  status: AdminReconciliationStatus;
  resolutionNote: string | null;
  createdAt: string;
  updatedAt: string;
  resolvedAt: string | null;
  transfer: {
    id: string;
    status: AdminTransferStatus;
    ticketId: string;
    amount: number;
    recipient: AdminReconciliationParty;
  };
  booking: {
    id: string;
    status: AdminBookingStatus;
    user: AdminReconciliationParty;
  };
  payment: {
    id: string;
    method: AdminPaymentMethodCode;
    amount: number;
    transactionRef: string | null;
  };
}

/** Query for `GET /admin/reconciliations` — oldest obligations first. */
export interface AdminReconciliationQuery {
  page?: number;
  limit?: number;
  status?: AdminReconciliationStatus | "";
}
