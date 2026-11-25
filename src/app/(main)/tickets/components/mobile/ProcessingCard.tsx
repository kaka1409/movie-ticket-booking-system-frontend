"use client";

import Link from "next/link";
import Image from "next/image";
import { CalendarDays, MapPin, UserCheck } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import type { ProcessingTicket } from "@/features/tickets/types";
import ObligationBadge from "@/app/(main)/tickets/components/shared/ObligationBadge";
import WithdrawOfferButton from "@/app/(main)/tickets/components/shared/WithdrawOfferButton";

/**
 * Processing-tab card (mobile): same shell as PastCard, but the status chip is
 * the open money obligation — a refund in flight/failed or a transfer payment
 * the recipient has not made yet.
 */
export default function ProcessingCard({ ticket }: { ticket: ProcessingTicket }) {
  const { translate } = useLocale();
  const { transferProvenance } = ticket;
  const isSent = transferProvenance?.direction === "sent";

  return (
    <article className="flex gap-3 p-4 rounded-2xl bg-(--color-surface) border border-(--color-gold)/25 shadow-(--shadow-card)">
      <div className="shrink-0 w-20 rounded-xl overflow-hidden aspect-2/3 relative">
        <Image src={ticket.poster} alt={ticket.movie} fill sizes="80px" className="object-cover" />
        <span className="absolute bottom-0 left-0 right-0 flex h-full items-end p-2 text-[8px] font-black uppercase tracking-tight text-white/15">
          {ticket.movie}
        </span>
      </div>

      <div className="flex-1 flex flex-col justify-between min-w-0">
        <div className="flex items-start justify-between">
          <h3 className="font-bold text-base leading-tight text-(--color-text-primary)">
            {ticket.movie}
          </h3>
          <ObligationBadge ticket={ticket} />
        </div>

        <div className="">
          <p className="text-sm mb-0.5 font-light text-(--color-gold-light)">{ticket.format}</p>
          <p className="flex items-center gap-1.5 text-xs text-(--color-text-secondary)">
            <CalendarDays size={12} className="shrink-0 text-(--color-gold)" />
            {ticket.datetime}
          </p>
          <p className="flex items-center gap-1.5 text-xs text-(--color-text-secondary)">
            <MapPin size={12} className="shrink-0 text-(--color-gold)" />
            {ticket.cinema}
            {ticket.room ? ` · ${ticket.room}` : ""}
          </p>
          {isSent && (
            <p className="flex items-center gap-1.5 text-xs text-(--color-text-secondary)">
              <UserCheck size={12} className="shrink-0 text-(--color-gold)" />
              {translate("tickets.transfer.recipient_label")}:{" "}
              {transferProvenance?.counterpartyName}
            </p>
          )}
        </div>

        {ticket.obligation?.kind === "transfer_payment" && (
          <WithdrawOfferButton ticketId={ticket.id} />
        )}

        <div className="flex items-center justify-between">
          <p className="text-sm font-light text-(--color-text-secondary)">
            {ticket.ticketCount}{" "}
            {ticket.ticketCount > 1 ? translate("common.tickets") : translate("common.ticket")}
          </p>
          <Link
            href={`/tickets/${ticket.id}`}
            className="text-sm font-bold underline underline-offset-2 transition-colors text-(--color-gold)"
          >
            {translate("tickets.view_details")}
          </Link>
        </div>
      </div>
    </article>
  );
}
