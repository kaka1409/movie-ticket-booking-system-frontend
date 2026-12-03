"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Inbox } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import AdminPagination from "@/app/(admin)/admin/components/shared/AdminPagination";
import AdminTable, {
  type AdminTableColumn,
} from "@/app/(admin)/admin/components/shared/AdminTable";
import type { AdminPaginationMeta } from "@/features/admin/types";
import type {
  AdminContactMessage,
  AdminContactMessageStatus,
} from "@/features/admin/types/contact-messages";
import { formatCalendarDate } from "@/libs/date";
import ContactMessagesFiltersCard from "./ContactMessagesFiltersCard";
import ContactMessageDetailPanel from "./ContactMessageDetailPanel";
import ContactMessageStatusBadge from "./ContactMessageStatusBadge";

interface ContactMessagesManagerProps {
  messages: AdminContactMessage[];
  pagination: AdminPaginationMeta;
  status: AdminContactMessageStatus | "";
}

/**
 * Contact inbox table over `GET /admin/contact-messages`. Backend-paginated
 * like `/admin/reviews`, so the status filter and page live in the URL; rows
 * expand into `ContactMessageDetailPanel` — the list row already carries the
 * full message, so no detail fetch is needed.
 */
export default function ContactMessagesManager({
  messages,
  pagination,
  status,
}: ContactMessagesManagerProps) {
  const { locale } = useLocale();
  const router = useRouter();
  const [isNavigating, startNavigation] = useTransition();

  const buildHref = (nextStatus: string, page = 1) => {
    const params = new URLSearchParams();
    if (nextStatus !== "") params.set("status", nextStatus);
    if (page > 1) params.set("page", String(page));

    const query = params.toString();
    return query === "" ? "/admin/contact-messages" : `/admin/contact-messages?${query}`;
  };

  const navigate = (href: string) => startNavigation(() => router.push(href));

  const columns: AdminTableColumn<AdminContactMessage>[] = [
    {
      id: "sender",
      headerKey: "admin.contact_messages.column_sender",
      cell: (message) => (
        <div className="min-w-0">
          <p className="truncate font-semibold text-(--color-text-primary)">
            {message.name ?? message.email}
          </p>
          {message.name && (
            <p className="truncate text-[11px] text-(--color-text-muted)">{message.email}</p>
          )}
        </div>
      ),
    },
    {
      id: "subject",
      headerKey: "admin.contact_messages.column_subject",
      cell: (message) => (
        <div className="min-w-0">
          <p className="truncate font-semibold text-(--color-text-primary)">{message.subject}</p>
          <p className="line-clamp-2 text-[12px] text-(--color-text-muted)">{message.message}</p>
        </div>
      ),
    },
    {
      id: "status",
      headerKey: "admin.contact_messages.column_status",
      className: "w-24",
      cell: (message) => <ContactMessageStatusBadge status={message.status} />,
    },
    {
      id: "created",
      headerKey: "admin.contact_messages.column_created",
      className: "w-32",
      cell: (message) => (
        <span className="text-[11px]">
          {formatCalendarDate(message.createdAt.slice(0, 10), locale)}
        </span>
      ),
    },
  ];

  const isFiltered = status !== "";

  return (
    <>
      <ContactMessagesFiltersCard
        status={status}
        total={pagination.total}
        isFiltered={isFiltered}
        onStatusChange={(value) => navigate(buildHref(value))}
        onClear={() => navigate("/admin/contact-messages")}
      />

      <div className={isNavigating ? "pointer-events-none opacity-60 transition-opacity" : ""}>
        <AdminTable
          columns={columns}
          rows={messages}
          getRowId={(message) => message.id}
          emptyIcon={Inbox}
          emptyTitleKey={
            isFiltered ? "admin.common.no_results" : "admin.contact_messages.empty_title"
          }
          emptyDescriptionKey={
            isFiltered ? "admin.common.no_results_body" : "admin.contact_messages.empty_body"
          }
          captionKey="admin.contact_messages.title"
          renderExpanded={(message) => (
            <ContactMessageDetailPanel key={message.id} message={message} />
          )}
        />

        <AdminPagination
          page={pagination.page}
          totalPages={pagination.totalPages}
          hrefFor={(page) => buildHref(status, page)}
        />
      </div>
    </>
  );
}
