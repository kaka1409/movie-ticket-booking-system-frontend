import { apiFetch, type ApiResponse } from "@/libs/api";
import type { AdminPaginationMeta } from "../types";
import type {
  AdminContactMessage,
  AdminContactMessageStatusFilter,
} from "../types/contact-messages";
import { ADMIN_NO_STORE, adminCookie, buildAdminQuery } from "./shared";

/**
 * Admin contact inbox (`GET /admin/contact-messages`): newest-first, paginated
 * like `/admin/reviews`. `status` is the only filter — the endpoint has no
 * search or sort params.
 */
export async function getAdminContactMessages(params: {
  page?: number;
  limit?: number;
  status?: AdminContactMessageStatusFilter;
}): Promise<ApiResponse<{ messages: AdminContactMessage[] }, AdminPaginationMeta>> {
  return apiFetch<{ messages: AdminContactMessage[] }, AdminPaginationMeta>(
    `/admin/contact-messages${buildAdminQuery({
      page: params.page,
      limit: params.limit,
      status: params.status,
    })}`,
    ADMIN_NO_STORE,
    undefined,
    await adminCookie(),
  );
}
