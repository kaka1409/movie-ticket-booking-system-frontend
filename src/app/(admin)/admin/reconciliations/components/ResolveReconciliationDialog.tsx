"use client";

import { useState } from "react";
import AdminFormField from "@/app/(admin)/admin/components/shared/AdminFormField";
import AdminFormModal from "@/app/(admin)/admin/components/shared/AdminFormModal";
import { ADMIN_INPUT_CLASS } from "@/features/admin/constants";

/**
 * Resolve dialog for one pending reconciliation. The note is optional free
 * text (audit trail, capped at the backend's 500 chars); a rejected write
 * keeps the dialog open with the operator's input intact.
 */
export default function ResolveReconciliationDialog({
  isOpen,
  onClose,
  onSubmit,
  error,
  isPending = false,
}: {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (note: string) => void;
  error?: string | null;
  isPending?: boolean;
}) {
  const [note, setNote] = useState("");

  // The dialog stays mounted between opens — reset the draft on each open so
  // a previous attempt's text never leaks into the next resolution. Derived
  // during render (same pattern as AdminTable's expansion tracking).
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) setNote("");
  }

  return (
    <AdminFormModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={() => onSubmit(note)}
      titleKey="admin.reconciliations.resolve_title"
      descriptionKey="admin.reconciliations.resolve_description"
      submitLabelKey="admin.reconciliations.resolve_submit"
      error={error}
      isPending={isPending}
      size="md"
    >
      <AdminFormField
        labelKey="admin.reconciliations.note_label"
        hintKey="admin.reconciliations.note_hint"
      >
        <textarea
          name="resolutionNote"
          rows={3}
          maxLength={500}
          value={note}
          onChange={(event) => setNote(event.target.value)}
          className={ADMIN_INPUT_CLASS}
        />
      </AdminFormField>
    </AdminFormModal>
  );
}
