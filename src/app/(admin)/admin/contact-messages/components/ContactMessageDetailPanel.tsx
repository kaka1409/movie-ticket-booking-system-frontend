"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { useLocale } from "@/contexts/LocaleContext";
import { useToast } from "@/contexts/ToastContext";
import AdminButton from "@/app/(admin)/admin/components/shared/AdminButton";
import { ADMIN_LABEL_CLASS } from "@/features/admin/constants";
import { updateAdminContactMessageStatusAction } from "@/features/admin/actions/contact-messages.action";
import { resolveAdminError } from "@/features/admin/utils/errorMessages";
import type {
  AdminContactMessage,
  AdminContactMessageStatus,
} from "@/features/admin/types/contact-messages";
import { toLocaleTag } from "@/libs/utils";
import ContactMessageStatusBadge from "./ContactMessageStatusBadge";

/** Triage targets in workflow order; the current status is filtered out below. */
const TRIAGE_STATUSES: AdminContactMessageStatus[] = ["READ", "REPLIED", "CLOSED"];

/**
 * Expanded contact-message row. The backend has no richer detail endpoint —
 * the list row already carries the full body — so the panel renders it
 * directly and offers the three triage verbs (`PATCH .../status`). The row
 * prop refreshes through `router.refresh()` after a successful write.
 */
export default function ContactMessageDetailPanel({ message }: { message: AdminContactMessage }) {
  const { translate, locale } = useLocale();
  const { token } = useAuth();
  const { notify } = useToast();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const formatInstant = (iso: string) => new Date(iso).toLocaleString(toLocaleTag(locale));

  const handleSetStatus = (target: AdminContactMessageStatus) => {
    if (!token) return;
    startTransition(async () => {
      const result = await updateAdminContactMessageStatusAction(token, message.id, target);
      if (!result.success) {
        notify(resolveAdminError(result, translate), { variant: "error" });
        return;
      }
      notify(translate("admin.contact_messages.status_updated"), { variant: "success" });
      router.refresh();
    });
  };

  const targets = TRIAGE_STATUSES.filter((candidate) => candidate !== message.status);

  return (
    <div className="space-y-3">
      <div className="grid gap-3 text-[12px] sm:grid-cols-3">
        <div className="min-w-0">
          <p className={ADMIN_LABEL_CLASS}>{translate("admin.contact_messages.column_sender")}</p>
          <p className="mt-0.5 truncate font-semibold text-(--color-text-primary)">
            {message.name ?? message.email}
          </p>
          {message.name && <p className="truncate text-(--color-text-muted)">{message.email}</p>}
          <p className="truncate text-[11px] text-(--color-text-muted)">
            {message.userId
              ? `${translate("admin.contact_messages.user_id")}: ${message.userId}`
              : translate("admin.contact_messages.guest")}
          </p>
        </div>

        <div className="min-w-0">
          <p className={ADMIN_LABEL_CLASS}>{translate("admin.contact_messages.column_subject")}</p>
          <p className="mt-0.5 font-semibold text-(--color-text-primary)">{message.subject}</p>
          <div className="mt-1">
            <ContactMessageStatusBadge status={message.status} />
          </div>
        </div>

        <div>
          <p className={ADMIN_LABEL_CLASS}>{translate("admin.contact_messages.column_created")}</p>
          <p className="mt-0.5 text-(--color-text-primary)">{formatInstant(message.createdAt)}</p>
          <p className="text-(--color-text-muted)">
            {translate("admin.contact_messages.detail_updated")}: {formatInstant(message.updatedAt)}
          </p>
        </div>
      </div>

      <div>
        <p className={ADMIN_LABEL_CLASS}>{translate("admin.contact_messages.message")}</p>
        <p className="mt-1 whitespace-pre-wrap rounded-lg border border-(--color-border) bg-(--color-surface-2) p-3 text-[12px] leading-relaxed text-(--color-text-primary)">
          {message.message}
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-(--color-border) pt-3">
        {targets.map((target) => (
          <AdminButton
            key={target}
            size="sm"
            variant={target === "CLOSED" ? "ghost" : "outline"}
            disabled={isPending}
            onClick={() => handleSetStatus(target)}
          >
            {translate(`admin.contact_messages.action_${target.toLowerCase()}`)}
          </AdminButton>
        ))}
      </div>
    </div>
  );
}
