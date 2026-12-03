import type { Metadata } from "next";
import { Suspense } from "react";
import AdminPageHeader from "@/app/(admin)/admin/components/shared/AdminPageHeader";
import { AdminListSkeleton } from "@/app/(admin)/admin/components/shared/AdminSkeletons";
import { ContactMessagesManagerSection } from "./sections";
import type { AdminContactMessageStatus } from "@/features/admin/types/contact-messages";

export const metadata: Metadata = { title: "Contact messages" };

const MESSAGE_STATUSES: AdminContactMessageStatus[] = ["NEW", "READ", "REPLIED", "CLOSED"];

export default async function AdminContactMessagesPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; page?: string }>;
}) {
  const params = await searchParams;
  const status = MESSAGE_STATUSES.find((candidate) => candidate === params.status) ?? "";
  const page = Math.max(1, Number(params.page ?? "1") || 1);

  return (
    <>
      <AdminPageHeader
        eyebrowKey="admin.nav.system"
        titleKey="admin.contact_messages.title"
        descriptionKey="admin.contact_messages.description"
      />
      <Suspense fallback={<AdminListSkeleton filtersCard filterCardStyle="chips" columns={4} />}>
        <ContactMessagesManagerSection status={status} page={page} />
      </Suspense>
    </>
  );
}
