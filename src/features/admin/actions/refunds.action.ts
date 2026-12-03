"use server";

import { mutateAdmin } from "../api/mutation";
import type { AdminActionResult } from "../types";
import type { AdminRefund } from "../types/refunds";

/**
 * Requeue a `failed` refund with the provider (`POST /admin/refunds/:id/retry`).
 * The backend answers 409 when the row already left `failed`, which surfaces
 * through `resolveAdminError` as a normal failure message.
 */
export async function retryAdminRefundAction(
  token: string,
  refundId: string,
): Promise<AdminActionResult<AdminRefund>> {
  return mutateAdmin<AdminRefund>("POST", `/admin/refunds/${refundId}/retry`, token);
}
