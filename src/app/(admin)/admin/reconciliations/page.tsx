import type { Metadata } from "next";
import { Suspense } from "react";
import AdminPageHeader from "@/app/(admin)/admin/components/shared/AdminPageHeader";
import { AdminListSkeleton } from "@/app/(admin)/admin/components/shared/AdminSkeletons";
import { ReconciliationsManagerSection } from "./sections";

export const metadata: Metadata = { title: "Reconciliations" };

const RECONCILIATION_STATUSES = ["pending", "resolved"];

export default async function AdminReconciliationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  const params = await searchParams;
  const status = RECONCILIATION_STATUSES.find((candidate) => candidate === params.status) ?? "";
  const page = Math.max(1, Number(params.page ?? "1") || 1);

  return (
    <>
      <AdminPageHeader
        eyebrowKey="admin.nav.reconciliations"
        titleKey="admin.reconciliations.title"
        descriptionKey="admin.reconciliations.description"
      />
      <Suspense fallback={<AdminListSkeleton filtersCard filterCardStyle="chips" columns={6} />}>
        <ReconciliationsManagerSection status={status} page={page} />
      </Suspense>
    </>
  );
}
