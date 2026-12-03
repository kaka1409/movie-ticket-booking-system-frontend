import AdminDataError from "@/app/(admin)/admin/components/shared/AdminDataError";
import { getAdminContactMessages } from "@/features/admin/api/contact-messages";
import type { AdminContactMessageStatusFilter } from "@/features/admin/types/contact-messages";
import { isUnauthorizedResult } from "@/libs/session";
import ContactMessagesManager from "./components/ContactMessagesManager";

/** The query the page resolved from `searchParams`. */
export interface AdminContactMessagesQuery {
  status: AdminContactMessageStatusFilter;
  page: number;
}

export async function ContactMessagesManagerSection({ status, page }: AdminContactMessagesQuery) {
  const result = await getAdminContactMessages({ page, status });

  if (isUnauthorizedResult(result)) {
    return null;
  }
  if ("error" in result) return <AdminDataError error={result.error} />;

  return (
    // Remount on committed-filter change so the expanded row cannot leak into
    // the new result set (same convention as ReviewsManager).
    <ContactMessagesManager
      key={`${status}|${page}`}
      messages={result.data.messages}
      pagination={result.meta!}
      status={status}
    />
  );
}
