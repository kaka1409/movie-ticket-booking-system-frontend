"use server";

import { mutateAdmin } from "../api/mutation";
import type { AdminActionResult } from "../types";
import type { AdminReconciliation } from "../types/reconciliations";

/**
 * Marks a pending reconciliation resolved. The optional note is the audit
 * trail shown back on the row; the backend answers 404 for an unknown id and
 * 409 when the obligation was already resolved.
 */
export async function resolveAdminReconciliationAction(
  token: string,
  reconciliationId: string,
  note?: string,
): Promise<AdminActionResult<AdminReconciliation>> {
  const trimmedNote = note?.trim();
  return mutateAdmin<AdminReconciliation>(
    "POST",
    `/admin/reconciliations/${reconciliationId}/resolve`,
    token,
    trimmedNote ? { note: trimmedNote } : {},
  );
}
