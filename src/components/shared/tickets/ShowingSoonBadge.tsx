"use client";

import { useState } from "react";
import { useLocale } from "@/contexts/LocaleContext";
import { useMounted } from "@/hooks/useMounted";
import Badge from "@/components/ui/Badge";

const THREE_HOURS_MS = 3 * 60 * 60 * 1000;
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * "Showing soon" chip for upcoming cards — a wider, categorical companion to
 * the `TicketCountdown` ribbon (which already counts down to the start). It
 * renders only after mount because `startsAtMs - Date.now()` would mismatch
 * between server and client renders; the ≤3h tier swaps to the gold emphasis
 * variant and the "starting soon" wording.
 */
export default function ShowingSoonBadge({ startsAtMs }: { startsAtMs: number }) {
  const { translate } = useLocale();
  const mounted = useMounted(0);
  // Same trick as TicketCountdown: the clock read lives in a state initializer
  // so render stays pure; the badge only needs the mount-time value.
  const [now] = useState(() => Date.now());

  if (!mounted) return null;

  const remainingMs = startsAtMs - now;
  if (remainingMs > DAY_MS || remainingMs <= 0) return null;

  const isStartingSoon = remainingMs <= THREE_HOURS_MS;

  return (
    <Badge variant={isStartingSoon ? "gold" : "neutral"} size="xs" className="uppercase font-bold">
      {translate(isStartingSoon ? "tickets.starting_soon" : "tickets.showing_soon")}
    </Badge>
  );
}
