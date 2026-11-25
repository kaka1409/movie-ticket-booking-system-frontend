"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MonitorPlay, CalendarDays, Clock, Loader2, XCircle } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import { formatVND } from "@/libs/utils";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import DetailRow from "@/components/shared/DetailRow";
import PriceBreakdown from "@/components/shared/PriceBreakdown";
import MicroLabel from "@/components/ui/MicroLabel";
import QRCode from "@/components/shared/tickets/QRCode";
import TearLine from "@/components/ui/TearLine";
import { useTicketDetail } from "@/features/tickets/contexts/TicketDetailContext";
import { isPastStatus, PAST_STATUS_META } from "@/features/tickets/constants";
import { useCancelTransfer } from "@/features/tickets/hooks/useCancelTransfer";
import { formatDeadlineTime } from "@/features/tickets/utils";
import TransferProvenance from "../shared/TransferProvenance";
import RefundsSection from "../shared/RefundsSection";

export default function TicketInfo() {
  const { ticket, transfer, incomingTransfer } = useTicketDetail();
  const { translate, locale } = useLocale();
  const { cancelFormAction, isCancelPending, error: cancelError } = useCancelTransfer();
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const withdrawFormRef = useRef<HTMLFormElement>(null);

  const seatItems = ticket?.seatItems ?? [];

  return (
    <main className="flex-1 overflow-y-auto pb-8 p-4">
      <div className="rounded-3xl overflow-visible bg-(--color-surface) border border-(--color-border) shadow-(--shadow-card)">
        <div className="relative w-full h-80 bg-(--color-surface) rounded-t-3xl overflow-hidden">
          <Image
            src={ticket.poster}
            alt={ticket.movie}
            fill
            sizes="100%"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
            <div className="flex items-center gap-2 mb-1.5">
              <span className="px-2.5 py-1 rounded-full text-2xs font-bold bg-black/80 text-(--color-text-secondary) border border-(--color-border)">
                {ticket.format}
              </span>
              {ticket?.ageRating && (
                <span className="px-2.5 py-1 rounded-full text-2xs font-bold bg-black/80 text-(--color-text-secondary) border border-(--color-border)">
                  {ticket.ageRating}
                </span>
              )}
            </div>
            <h2 className="text-white font-extrabold text-2xl leading-tight">{ticket.movie}</h2>
          </div>
        </div>

        <TearLine className="px-0 my-0" lineClassName="mx-3" />

        <div className="px-4 py-4 space-y-4">
          {/* The venue column takes the leftover width (a long name wraps), the
              time column keeps its natural width so the clock never breaks. */}
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
            <DetailRow
              icon={MonitorPlay}
              label={translate("booking.common.theater")}
              value={
                <>
                  {ticket?.cinema ?? "—"}
                  {ticket?.location && <>, {ticket.location}</>}
                  {ticket?.room && <>, {ticket.room}</>}
                </>
              }
            />
            <DetailRow
              icon={CalendarDays}
              label={translate("booking.common.date_time")}
              value={ticket.datetime}
              valueClass="text-white font-bold text-sm text-right whitespace-nowrap"
              labelClass="justify-end"
            />
          </div>

          <PriceBreakdown
            seats={seatItems}
            snacks={ticket?.foodDrink ?? []}
            paymentMethod={ticket?.paymentMethod}
            total={ticket?.totalPrice}
          />

          <RefundsSection />
        </div>

        <TearLine className="px-0 my-0" lineClassName="mx-3" />

        {transfer ? (
          /* Owner: the offer is out, so the QR is parked until the deal closes. */
          <div className="px-4 pb-5 pt-4 flex flex-col items-center gap-3 text-center">
            <span className="px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 bg-(--color-gold)/10 border border-(--color-gold)/40">
              <Clock size={13} className="text-(--color-gold)" />
              <span className="text-[11px] font-bold uppercase tracking-wide text-(--color-gold)">
                {translate(
                  transfer.status === "pending"
                    ? "tickets.transfer.pending_badge"
                    : "tickets.transfer.awaiting_badge",
                )}
              </span>
            </span>

            <p className="text-sm text-(--color-text-muted)">
              {translate(
                transfer.status === "pending"
                  ? "tickets.transfer.pending_waiting"
                  : "tickets.transfer.awaiting_payment",
              ).replace("{name}", transfer.recipient.name)}
            </p>

            <div className="w-full rounded-2xl border border-(--color-border) bg-(--color-surface-2) px-4 py-3 text-left">
              <MicroLabel className="text-(--color-text-muted)">
                {translate("tickets.transfer.amount_label")}
              </MicroLabel>
              <p className="mt-1 text-lg font-extrabold text-(--color-gold)">
                {formatVND(transfer.amount, locale)}
              </p>
              <p className="mt-1 text-xs text-(--color-text-muted)">
                {transfer.status === "pending"
                  ? translate("tickets.transfer.amount_hint")
                  : translate("tickets.transfer.awaiting_deadline").replace(
                      "{time}",
                      formatDeadlineTime(transfer.paymentExpiresAt, locale),
                    )}
              </p>
            </div>

            {transfer.status === "awaiting_payment" && (
              <p className="text-xs text-(--color-text-muted)">
                {translate("tickets.transfer.awaiting_cancel_hint")}
              </p>
            )}

            <form ref={withdrawFormRef} action={cancelFormAction} className="mt-1">
              <input type="hidden" name="ticketId" value={ticket.id} />
              <button
                type="button"
                disabled={isCancelPending}
                onClick={() => setIsWithdrawOpen(true)}
                className="px-5 py-2.5 rounded-xl font-extrabold text-xs tracking-widest uppercase transition duration-150 active:scale-[0.98] border border-red-500/60 text-red-400 bg-transparent disabled:opacity-40"
              >
                {isCancelPending ? (
                  <Loader2 size={14} className="animate-spin" />
                ) : (
                  translate("tickets.transfer.cancel_transfer")
                )}
              </button>
            </form>

            {cancelError && (
              <p role="alert" className="text-xs text-red-400">
                {cancelError}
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
          </div>
        ) : incomingTransfer ? (
          /* Recipient: no QR until the money lands and ownership moves. */
          <div className="px-4 pb-5 pt-4 flex flex-col items-center gap-3 text-center">
            <span className="px-3 py-1.5 rounded-full inline-flex items-center gap-1.5 bg-(--color-gold)/10 border border-(--color-gold)/40">
              <Clock size={13} className="text-(--color-gold)" />
              <span className="text-[11px] font-bold uppercase tracking-wide text-(--color-gold)">
                {translate(
                  incomingTransfer.status === "pending"
                    ? "tickets.transfer.incoming_badge"
                    : "tickets.transfer.incoming_awaiting",
                )}
              </span>
            </span>

            <p className="text-sm text-(--color-text-muted)">
              {translate("tickets.transfer.incoming_from").replace(
                "{name}",
                incomingTransfer.sender.name,
              )}
            </p>

            <div className="w-full rounded-2xl border border-(--color-border) bg-(--color-surface-2) px-4 py-3 text-left">
              <MicroLabel className="text-(--color-text-muted)">
                {translate("tickets.transfer.amount_label")}
              </MicroLabel>
              <p className="mt-1 text-lg font-extrabold text-(--color-gold)">
                {formatVND(incomingTransfer.amount, locale)}
              </p>
              <p className="mt-1 text-xs text-(--color-text-muted)">
                {incomingTransfer.status === "pending"
                  ? translate("tickets.transfer.incoming_hint")
                  : translate("tickets.transfer.awaiting_deadline").replace(
                      "{time}",
                      formatDeadlineTime(incomingTransfer.paymentExpiresAt, locale),
                    )}
              </p>
            </div>
          </div>
        ) : "transferProvenance" in ticket && ticket.transferProvenance?.direction === "sent" ? (
          /* Sender: the ticket is someone else's now — history, not a pass. */
          <div className="px-4 pb-5 pt-4">
            <TransferProvenance provenance={ticket.transferProvenance} align="center" />
          </div>
        ) : (
          /* QR Code — only when the backend issued a payload (usable, owner
             view). A dead entitlement must not render a scannable-looking QR. */
          <div className="px-4 pb-5 pt-4 flex flex-col items-center gap-3">
            {"qrCode" in ticket && ticket.qrCode ? (
              <QRCode value={ticket.qrCode} ticketId={ticket.id} />
            ) : (
              <div className="w-full flex flex-col items-center gap-2 px-4 py-6 rounded-2xl border border-(--color-border) bg-(--color-surface-2)">
                <XCircle size={26} className="text-(--color-text-muted)" />
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-(--color-text-muted)">
                  {isPastStatus(ticket.status)
                    ? translate(PAST_STATUS_META[ticket.status].labelKey)
                    : translate("tickets.detail.qr_invalid")}
                </span>
                <p className="text-xs text-center text-(--color-text-muted)">
                  {translate("tickets.detail.qr_invalid_hint")}
                </p>
              </div>
            )}
            <p className="text-xs text-white/60 tracking-wide">
              {translate("tickets.detail.booking_id")}
              <span className="font-bold text-white">#{ticket.id}</span>
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
