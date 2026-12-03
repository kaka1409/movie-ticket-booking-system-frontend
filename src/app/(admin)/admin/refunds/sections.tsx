import AdminDataError from "@/app/(admin)/admin/components/shared/AdminDataError";
import { getAdminRefunds } from "@/features/admin/api/refunds";
import type { AdminRefundStatus } from "@/features/admin/types/refunds";
import { getRequestLocale, isUnauthorizedResult } from "@/libs/session";
import RefundsManager from "./components/RefundsManager";

/** The query the page resolved from `searchParams`. */
export interface AdminRefundsQuery {
  status: AdminRefundStatus | "";
  page: number;
}

export async function RefundsManagerSection({ status, page }: AdminRefundsQuery) {
  const locale = await getRequestLocale();
  const result = await getAdminRefunds({ page, limit: 15, status });
  if (isUnauthorizedResult(result)) return null;
  if ("error" in result) return <AdminDataError error={result.error} />;

  return (
    // Remount on committed-filter change so an unapplied draft cannot leak
    // into the new result set (same convention as the transactions list).
    <RefundsManager
      key={status}
      refunds={result.data.refunds}
      pagination={result.meta!}
      status={status}
      locale={locale}
    />
  );
}
