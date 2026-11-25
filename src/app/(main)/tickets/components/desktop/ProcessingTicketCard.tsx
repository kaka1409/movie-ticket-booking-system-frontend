"use client";

import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Ticket, ArrowRight, UserCheck } from "lucide-react";
import { useLocale } from "@/contexts/LocaleContext";
import ObligationBadge from "@/app/(main)/tickets/components/shared/ObligationBadge";
import WithdrawOfferButton from "@/app/(main)/tickets/components/shared/WithdrawOfferButton";
import type { ProcessingTicket } from "@/features/tickets/types";

/**
 * Desktop processing-tab card: same shell as PastTicketCard, but the status
 * badge is the open money obligation (refund in flight/failed, or a transfer
 * payment the recipient has not made yet).
 */
export default function ProcessingTicketCard({ ticket }: { ticket: ProcessingTicket }) {
  const { translate } = useLocale();
  const { transferProvenance } = ticket;
  const isSent = transferProvenance?.direction === "sent";

  return (
    <article className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-(--color-gold)/25 bg-(--color-surface) transition-colors hover:border-(--color-gold)/40 shadow-(--shadow-card)">
      <div className="flex gap-4 p-4">
        <div className="relative aspect-[2/3] w-24 shrink-0 overflow-hidden rounded-xl bg-(--color-surface-2)">
          <Image
            src={ticket.poster}
            alt={ticket.movie}
            fill
            sizes="96px"
            className="object-cover"
          />
          <span className="absolute inset-0 flex items-end p-2 text-[8px] font-black tracking-tight text-white/20 uppercase">
            {ticket.movie}
          </span>
        </div>

        <div className="flex min-w-0 flex-1 flex-col justify-between">
          <div>
            <div className="flex items-start justify-between gap-3 mb-1.5">
              <h3 className="text-base font-bold text-white line-clamp-1">{ticket.movie}</h3>
              <ObligationBadge ticket={ticket} />
            </div>

            <div className="space-y-1 text-xs text-(--color-text-muted)">
              <p className="flex items-center gap-1.5 font-medium text-(--color-gold-light)">
                {ticket.format}
              </p>
              <p className="flex items-center gap-1.5">
                <CalendarDays size={13} className="shrink-0 text-(--color-text-muted)" />
                <span>{ticket.datetime}</span>
              </p>
              <p className="flex items-center gap-1.5">
                <MapPin size={13} className="shrink-0 text-(--color-text-muted)" />
                <span className="truncate">
                  {ticket.cinema}
                  {ticket.room ? ` · ${ticket.room}` : ""}
                </span>
              </p>
              {isSent && (
                <p className="flex items-center gap-1.5">
                  <UserCheck size={13} className="shrink-0 text-(--color-gold)" />
                  <span className="truncate">
                    {translate("tickets.transfer.recipient_label")}:{" "}
                    {transferProvenance?.counterpartyName}
                  </span>
                </p>
              )}
            </div>
          </div>

          {ticket.obligation?.kind === "transfer_payment" && (
            <div className="mt-2">
              <WithdrawOfferButton ticketId={ticket.id} />
            </div>
          )}

          <div className="mt-3 flex items-center justify-between border-t border-(--color-border)/40 pt-2 text-xs">
            <span className="flex items-center gap-1.5 text-(--color-text-secondary)">
              <Ticket size={13} className="text-(--color-gold)/70" />
              <span>
                {ticket.ticketCount}{" "}
                {ticket.ticketCount > 1 ? translate("common.tickets") : translate("common.ticket")}
              </span>
            </span>

            <Link
              href={`/tickets/${ticket.id}`}
              className="flex items-center gap-1 font-bold text-(--color-gold) hover:underline underline-offset-2"
            >
              <span>{translate("tickets.view_details")}</span>
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
