"use client";

import { useLocale } from "@/contexts/LocaleContext";
import type { ProcessingTicket } from "@/features/tickets/types";
import ProcessingCard from "@/app/(main)/tickets/components/mobile/ProcessingCard";
import TicketList from "@/app/(main)/tickets/components/mobile/TicketList";

export default function ProcessingTicketList({ tickets }: { tickets: ProcessingTicket[] }) {
  const { translate } = useLocale();

  return (
    <TicketList
      tickets={tickets}
      emptyLabel={translate("tickets.no_processing")}
      renderCard={(ticket) => <ProcessingCard ticket={ticket} />}
    />
  );
}
