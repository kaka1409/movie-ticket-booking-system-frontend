"use client";

import { useRef, useState } from "react";
import { Loader2 } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { useCancelTransfer } from "@/features/tickets/hooks/useCancelTransfer";
import ConfirmDialog from "@/components/ui/ConfirmDialog";

/**
 * "Withdraw offer" CTA for a processing card whose `transfer_payment`
 * obligation means the recipient's payment window is still open — only the
 * sender ever sees that obligation, so the cancel is always theirs to make.
 * Same form-action + confirm pattern as the ticket detail page; on success
 * `router.refresh()` drops the card back into the upcoming bucket.
 */
export default function WithdrawOfferButton({ ticketId }: { ticketId: string }) {
  const { translate } = useLocale();
  const { cancelFormAction, isCancelPending, error } = useCancelTransfer();
  const withdrawFormRef = useRef<HTMLFormElement>(null);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);

  return (
    <>
      <form ref={withdrawFormRef} action={cancelFormAction}>
        <input type="hidden" name="ticketId" value={ticketId} />
        <button
          type="button"
          disabled={isCancelPending}
          onClick={() => setIsWithdrawOpen(true)}
          className="text-xs font-bold text-red-400 underline underline-offset-2 transition-colors hover:text-red-300 disabled:opacity-40"
        >
          {isCancelPending ? (
            <Loader2 size={12} className="animate-spin" />
          ) : (
            translate("tickets.transfer.cancel_transfer")
          )}
        </button>
      </form>

      {error && (
        <p role="alert" className="text-2xs text-red-400">
          {error}
        </p>
      )}

      <ConfirmDialog
        isOpen={isWithdrawOpen}
        onClose={() => setIsWithdrawOpen(false)}
        onConfirm={() => {
          setIsWithdrawOpen(false);
          withdrawFormRef.current?.requestSubmit();
        }}
        title={translate("tickets.transfer.withdraw_title")}
        description={translate("tickets.transfer.withdraw_body")}
        confirmLabel={translate("tickets.transfer.cancel_transfer")}
        cancelLabel={translate("tickets.transfer.cancel")}
        isPending={isCancelPending}
        danger
      />
    </>
  );
}
