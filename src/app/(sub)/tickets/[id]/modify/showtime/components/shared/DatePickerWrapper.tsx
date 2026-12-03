"use client";

import { useCallback } from "react";
import { useModification } from "@/features/tickets/contexts/ModificationContext";
import DatePicker from "@/components/shared/showtimes/DatePicker";

/**
 * Draft-bound date strip: no eligible day means nothing to pick. Switching the
 * day drops the picked slot — the booking draft does the same in
 * `SET_CINEMA_DATE`, and without it the rail would keep offering a showtime
 * that no longer appears in the filtered list.
 */
export default function DatePickerWrapper() {
  const { dates, selectedDate, setSelectedDate, setSelectedShowtime } = useModification();

  const handleSelect = useCallback(
    (nextDate: string) => {
      if (nextDate === selectedDate) return;
      setSelectedDate(nextDate);
      setSelectedShowtime(null);
    },
    [selectedDate, setSelectedDate, setSelectedShowtime],
  );

  if (dates.length === 0) return null;

  return <DatePicker dates={dates} selected={selectedDate} onSelect={handleSelect} />;
}
