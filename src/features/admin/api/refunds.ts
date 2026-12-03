import { apiFetch } from "@/libs/api";
import type { AdminPaginationMeta } from "../types";
import type { AdminRefund, AdminRefundQuery } from "../types/refunds";
import { ADMIN_NO_STORE, adminCookie, buildAdminQuery } from "./shared";

/**
 * Admin refund table (`GET /admin/refunds`): newest first, filtered by
 * lifecycle status. The row already nests its payment/booking/customer, so
 * the expanded panel renders it directly — no detail fetch.
 */
export async function getAdminRefunds(params: AdminRefundQuery) {
  return apiFetch<{ refunds: AdminRefund[] }, AdminPaginationMeta>(
    `/admin/refunds${buildAdminQuery({
      page: params.page,
      limit: params.limit,
      status: params.status,
    })}`,
    ADMIN_NO_STORE,
    undefined,
    await adminCookie(),
  );
}
