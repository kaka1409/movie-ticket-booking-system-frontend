import type { Metadata } from "next";
import { Suspense } from "react";
import AdminPageHeader from "@/app/(admin)/admin/components/shared/AdminPageHeader";
import { AdminListSkeleton } from "@/app/(admin)/admin/components/shared/AdminSkeletons";
import type { AdminRefundStatus } from "@/features/admin/types/refunds";
import { RefundsManagerSection } from "./sections";

export const metadata: Metadata = { title: "Refunds" };

const REFUND_STATUSES: AdminRefundStatus[] = ["pending", "processing", "succeeded", "failed"];

export default async function AdminRefundsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  const params = await searchParams;
  const status = REFUND_STATUSES.find((candidate) => candidate === params.status) ?? "";
  const page = Math.max(1, Number(params.page ?? "1") || 1);

  return (
    <>
      <AdminPageHeader
        eyebrowKey="admin.nav.transactions"
        titleKey="admin.refunds.title"
        descriptionKey="admin.refunds.description"
      />
      <Suspense fallback={<AdminListSkeleton filtersCard filterCardStyle="chips" columns={7} />}>
        <RefundsManagerSection status={status} page={page} />
      </Suspense>
    </>
  );
}
