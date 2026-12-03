/**
 * Wire shapes for the admin contact inbox (`GET/PATCH /admin/contact-messages`).
 * Dates arrive as ISO strings; the row already carries the full message body,
 * so the console renders the expanded panel straight from list data.
 */
export type AdminContactMessageStatus = "NEW" | "READ" | "REPLIED" | "CLOSED";

/** `status` query param accepts the same enum; `""` means "no filter". */
export type AdminContactMessageStatusFilter = AdminContactMessageStatus | "";

export interface AdminContactMessage {
  id: string;
  name: string | null;
  email: string;
  subject: string;
  message: string;
  status: AdminContactMessageStatus;
  userId: string | null;
  createdAt: string;
  updatedAt: string;
}
