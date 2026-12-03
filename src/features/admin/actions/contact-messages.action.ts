"use server";

import { mutateAdmin } from "../api/mutation";
import type { AdminActionResult } from "../types";
import type { AdminContactMessage, AdminContactMessageStatus } from "../types/contact-messages";

/**
 * Inbox triage write (`PATCH /admin/contact-messages/:id/status`). Bearer-only
 * on the backend, so the RAM token goes through `mutateAdmin`; the backend
 * accepts any target status, including moving a message backwards.
 */
export async function updateAdminContactMessageStatusAction(
  token: string,
  messageId: string,
  status: AdminContactMessageStatus,
): Promise<AdminActionResult<AdminContactMessage>> {
  return mutateAdmin<AdminContactMessage>(
    "PATCH",
    `/admin/contact-messages/${messageId}/status`,
    token,
    { status },
  );
}
