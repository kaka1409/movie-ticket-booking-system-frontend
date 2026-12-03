import { apiFetch, type ApiResponse } from "@/libs/api";
import type { AdminPaginationMeta } from "../types";
import type { AdminReconciliation, AdminReconciliationQuery } from "../types/reconciliations";
import { ADMIN_NO_STORE, adminCookie, buildAdminQuery } from "./shared";

/**
 * Settlement reconciliation queue (`GET /admin/reconciliations`): money
 * obligations the backend could not settle, oldest first. Rows carry the full
 * detail shape, so no per-row detail fetch exists on the page.
 */
export async function getAdminReconciliations(
  params: AdminReconciliationQuery,
): Promise<ApiResponse<{ reconciliations: AdminReconciliation[] }, AdminPaginationMeta>> {
  return apiFetch<{ reconciliations: AdminReconciliation[] }, AdminPaginationMeta>(
    `/admin/reconciliations${buildAdminQuery({
      page: params.page,
      limit: params.limit,
      status: params.status,
    })}`,
    ADMIN_NO_STORE,
    undefined,
    await adminCookie(),
  );
}

/** Single reconciliation (`GET /admin/reconciliations/:id`) — same shape as a row. */
export async function getAdminReconciliationDetail(id: string) {
  return apiFetch<AdminReconciliation>(
    `/admin/reconciliations/${id}`,
    ADMIN_NO_STORE,
    undefined,
    await adminCookie(),
  );
}
