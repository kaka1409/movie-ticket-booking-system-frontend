import { describe, expect, it } from "vitest";

import type { Cinema, DateOption } from "@/features/showtimes/types";
import {
  buildCinemaHref,
  buildSeatsHref,
  resolveCinemaAdoption,
  resolveSlotSelection,
} from "@/features/booking/utils/cinema";

function makeCinema(overrides: Partial<Cinema> = {}): Cinema {
  return {
    id: "cinema-1",
    name: "CGV Vincom",
    address: "12 Nguyen Hue",
    badge: "",
    badgeColor: "",
    showtimes: [
      { id: "slot-1", time: "19:00", room: "Room 1", available: true },
      { id: "slot-2", time: "21:30", room: "Room 2", available: false },
    ],
    ...overrides,
  };
}

const DATES: DateOption[] = [{ value: "2026-06-20", day: 20, month: "JUN", weekday: "SAT" }];

describe("resolveSlotSelection", () => {
  it("matches by showtime id first so same-time slots in different rooms resolve correctly", () => {
    const cinema = makeCinema({
      showtimes: [
        { id: "slot-a", time: "19:00", room: "Room 1", available: true },
        { id: "slot-b", time: "19:00", room: "Room 2", available: true },
      ],
    });
    const draft = resolveSlotSelection(cinema, "19:00", "2026-06-20", "slot-b");
    expect(draft.showtimeId).toBe("slot-b");
    expect(draft.room).toBe("Room 2");
  });

  it("falls back to the time match when no id is given", () => {
    const draft = resolveSlotSelection(makeCinema(), "21:30", "2026-06-20", "");
    expect(draft.showtimeId).toBe("slot-2");
    expect(draft.room).toBe("Room 2");
  });

  it("keeps the raw id and empty room when nothing matches", () => {
    const draft = resolveSlotSelection(makeCinema(), "18:00", "2026-06-20", "missing-id");
    expect(draft.showtimeId).toBe("missing-id");
    expect(draft.room).toBe("");
    expect(draft.cinemaId).toBe("cinema-1");
    expect(draft.location).toBe("12 Nguyen Hue");
  });
});

describe("resolveCinemaAdoption", () => {
  const baseInput = {
    cinemas: [makeCinema()],
    dates: DATES,
    initialCinemaId: null,
    initialTime: "",
    initialDate: "",
    initialShowtimeId: null,
    draft: { cinemaId: null, time: "", date: "", showtimeId: "" },
  };

  it("returns an empty selection when the URL and draft carry nothing", () => {
    const result = resolveCinemaAdoption(baseInput);
    expect(result.cinemaId).toBeNull();
    expect(result.showtimeId).toBe("");
    // The date still falls back to the first available chip.
    expect(result.date).toBe("2026-06-20");
  });

  it("keeps the saved selection when the URL date matches the draft date", () => {
    const result = resolveCinemaAdoption({
      ...baseInput,
      initialDate: "2026-06-20",
      draft: { cinemaId: "cinema-1", time: "19:00", date: "2026-06-20", showtimeId: "slot-1" },
    });
    expect(result.cinemaId).toBe("cinema-1");
    expect(result.showtimeId).toBe("slot-1");
  });

  it("drops the saved selection when the URL date differs", () => {
    const result = resolveCinemaAdoption({
      ...baseInput,
      initialDate: "2026-06-21",
      draft: { cinemaId: "cinema-1", time: "19:00", date: "2026-06-20", showtimeId: "slot-1" },
    });
    // URL date wins; with no matching cinema the selection is empty.
    expect(result.date).toBe("2026-06-21");
    expect(result.cinemaId).toBeNull();
  });

  it("locates the cinema through a deep-linked showtimeId", () => {
    const result = resolveCinemaAdoption({
      ...baseInput,
      initialShowtimeId: "slot-2",
    });
    expect(result.cinemaId).toBe("cinema-1");
    expect(result.time).toBe("21:30");
    expect(result.room).toBe("Room 2");
    expect(result.showtimeId).toBe("slot-2");
  });
});

describe("buildSeatsHref / buildCinemaHref", () => {
  const selection = {
    showtimeId: "slot-1",
    cinemaId: "cinema-1",
    time: "19:00",
    date: "2026-06-20",
  };

  it("serializes every booked slot into the seats-step query", () => {
    expect(buildSeatsHref("dune-part-two", selection)).toBe(
      "/booking/dune-part-two/seats?showtimeId=slot-1&cinema=cinema-1&time=19%3A00&date=2026-06-20",
    );
  });

  it("serializes the cinema-step href identically", () => {
    expect(buildCinemaHref("dune-part-two", selection)).toBe(
      "/booking/dune-part-two/cinema?showtimeId=slot-1&cinema=cinema-1&time=19%3A00&date=2026-06-20",
    );
  });

  it("omits empty fields and the query string entirely when nothing is set", () => {
    expect(buildSeatsHref("slug", { showtimeId: "", cinemaId: "", time: "", date: "" })).toBe(
      "/booking/slug/seats",
    );
  });
});
