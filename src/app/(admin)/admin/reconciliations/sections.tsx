import AdminDataError from "@/app/(admin)/admin/components/shared/AdminDataError";
import { getAdminReconciliations } from "@/features/admin/api/reconciliations";
import type { AdminReconciliationStatus } from "@/features/admin/types/reconciliations";
import { isUnauthorizedResult } from "@/libs/session";
import ReconciliationsManager from "./components/ReconciliationsManager";

/** The query the page resolved from `searchParams`. */
export interface AdminReconciliationsQuery {
  status: string;
  page: number;
}

export async function ReconciliationsManagerSection({ status, page }: AdminReconciliationsQuery) {
  const validStatus: AdminReconciliationStatus | "" =
    status === "pending" || status === "resolved" ? status : "";

  const result = await getAdminReconciliations({ page, limit: 15, status: validStatus });
  if (isUnauthorizedResult(result)) return null;
  if ("error" in result) return <AdminDataError error={result.error} />;

  return (
    // Remount on committed-filter change so unapplied draft edits cannot leak
    // into the new result set (same convention as the other console tables).
    <ReconciliationsManager
      key={`${validStatus}|${page}`}
      reconciliations={result.data.reconciliations}
      pagination={result.meta!}
      status={validStatus}
    />
  );
}
