"use client";

import { useMemo } from "react";
import { useBooking } from "@/features/booking/contexts/BookingContext";
import { resolveSlotSelection } from "@/features/booking/utils/cinema";
import type { Cinema } from "@/features/showtimes/types";

interface CinemaSelectionResult {
  /** Cinema/location search box value (draft slice). */
  query: string;
  setQuery: (query: string) => void;
  /** Cinemas matching the query on name or address. */
  filteredCinemas: Cinema[];
  selectedCinemaId: string | null;
  selectedTime: string;
  /** Draft's resolved showtime id — distinguishes same-time slots in
      different rooms, which `selectedTime` alone cannot. */
  selectedShowtimeId: string;
  /** Same cinema + time toggles the slot off; otherwise the slot is written into the draft. */
  handleSelect: (
    nextCinemaId: string,
    nextTime: string,
    meta?: { room?: string; date?: string; showtimeId?: string },
  ) => void;
}

/**
 * Cinema-step selection controller — filtering plus the slot toggle, shared by
 * the mobile cinema list and the desktop cinema rail. All state lives in the
 * booking draft, so both surfaces observe the same selection.
 */
export function useCinemaSelection(allCinemas: Cinema[]): CinemaSelectionResult {
  const { cinemaQuery, setCinemaQuery, cinemaId, time, date, showtimeId, setCinema, clearCinemaSlot } =
    useBooking();

  const filteredCinemas = useMemo(
    () =>
      allCinemas.filter(
        (cinema) =>
          cinema.name.toLowerCase().includes(cinemaQuery.toLowerCase()) ||
          cinema.address.toLowerCase().includes(cinemaQuery.toLowerCase()),
      ),
    [allCinemas, cinemaQuery],
  );

  /* Same slot = toggle off; same cinema + time but a DIFFERENT showtime id is
     a different room's session — switch to it, never clear. Ids only veto the
     toggle when both sides carry one. */
  const handleSelect = (
    nextCinemaId: string,
    nextTime: string,
    meta?: { room?: string; date?: string; showtimeId?: string },
  ) => {
    const clickedId = meta?.showtimeId ?? "";
    const idsConflict = clickedId !== "" && showtimeId !== "" && clickedId !== showtimeId;
    if (cinemaId === nextCinemaId && time === nextTime && !idsConflict) {
      clearCinemaSlot();
      return;
    }

    const cinema = allCinemas.find((entry) => entry.id === nextCinemaId);
    if (!cinema) return;

    setCinema(resolveSlotSelection(cinema, nextTime, date, meta?.showtimeId ?? ""));
  };

  return {
    query: cinemaQuery,
    setQuery: setCinemaQuery,
    filteredCinemas,
    selectedCinemaId: cinemaId,
    selectedTime: time,
    selectedShowtimeId: showtimeId,
    handleSelect,
  };
}
