import { describe, expect, it } from "vitest";

import type { GroupedShowtimeCinema, ShowtimeDateOption } from "@/features/showtimes/types";
import {
  buildFallbackDateChips,
  isValidDateParam,
  pickDefaultCinemaId,
  resolveDefaultShowtimeDate,
  toShowtimeDateChips,
} from "@/features/showtimes/utils";

const TODAY = "2026-06-17";

function makeDateOption(overrides: Partial<ShowtimeDateOption> = {}): ShowtimeDateOption {
  return {
    date: "2026-06-18",
    dayOfWeek: "THU",
    day: 18,
    month: 6,
    hasShowtimes: true,
    ...overrides,
  };
}

describe("isValidDateParam", () => {
  it("requires the YYYY-MM-DD shape", () => {
    expect(isValidDateParam("2026-6-8", [], TODAY)).toBe(false);
    expect(isValidDateParam("18/06/2026", [], TODAY)).toBe(false);
    expect(isValidDateParam("", [], TODAY)).toBe(false);
  });

  it("accepts only dates on the API list when it answered", () => {
    const available = ["2026-06-18", "2026-06-20"];
    expect(isValidDateParam("2026-06-18", available, TODAY)).toBe(true);
    expect(isValidDateParam("2026-06-19", available, TODAY)).toBe(false);
    expect(isValidDateParam("2020-01-01", available, TODAY)).toBe(false);
  });

  it("falls back to the local strip window when the dates API is unavailable", () => {
    // DATE_STRIP_DAYS=10 window: today … today+9.
    expect(isValidDateParam(TODAY, [], TODAY)).toBe(true);
    expect(isValidDateParam("2026-06-26", [], TODAY)).toBe(true);
    expect(isValidDateParam("2026-06-27", [], TODAY)).toBe(false);
    expect(isValidDateParam("2026-06-16", [], TODAY)).toBe(false);
  });
});

describe("toShowtimeDateChips", () => {
  it("maps records to display chips and disables days without showtimes", () => {
    const chips = toShowtimeDateChips(
      [makeDateOption({ hasShowtimes: false, dayOfWeek: "FRI" }), makeDateOption()],
      "en",
    );
    expect(chips).toHaveLength(2);
    expect(chips[0].value).toBe("2026-06-18");
    expect(chips[0].day).toBe("18");
    expect(chips[0].weekday).toBe("FRI");
    expect(chips[0].disabled).toBe(true);
    expect(chips[1].disabled).toBe(false);
    expect(chips[1].label.length).toBeGreaterThan(0);
  });
});

describe("pickDefaultCinemaId", () => {
  function cinema(id: string, available: boolean[]): GroupedShowtimeCinema {
    return {
      id,
      name: id,
      address: "",
      badge: "",
      showtimes: available.map((isAvailable, index) => ({
        id: `${id}-slot-${index}`,
        startTime: "19:00",
        endTime: "21:00",
        format: "2D",
        roomId: "r1",
        roomName: "Room 1",
        roomNameVi: null,
        isAvailable,
      })),
    };
  }

  it("picks the first cinema with a bookable slot", () => {
    const cinemas = [
      cinema("full", [false]),
      cinema("open", [false, true]),
      cinema("later", [true]),
    ];
    expect(pickDefaultCinemaId(cinemas)).toBe("open");
  });

  it("falls back to the first cinema when none have availability, and to empty for none", () => {
    expect(pickDefaultCinemaId([cinema("a", [false]), cinema("b", [])])).toBe("a");
    expect(pickDefaultCinemaId([])).toBe("");
  });
});

describe("resolveDefaultShowtimeDate", () => {
  it("returns today when it has showtimes", () => {
    const records = [makeDateOption({ date: TODAY }), makeDateOption({ date: "2026-06-19" })];
    expect(resolveDefaultShowtimeDate(records, TODAY)).toBe(TODAY);
  });

  it("returns the first available date when today is not listed", () => {
    const records = [
      makeDateOption({ date: "2026-06-16", hasShowtimes: false }),
      makeDateOption({ date: "2026-06-18" }),
      makeDateOption({ date: "2026-06-19" }),
    ];
    expect(resolveDefaultShowtimeDate(records, TODAY)).toBe("2026-06-18");
  });

  it("returns today when no record has showtimes", () => {
    expect(resolveDefaultShowtimeDate([makeDateOption({ hasShowtimes: false })], TODAY)).toBe(
      TODAY,
    );
    expect(resolveDefaultShowtimeDate([], TODAY)).toBe(TODAY);
  });
});

describe("buildFallbackDateChips", () => {
  it("builds consecutive days from the anchor with padded labels", () => {
    const chips = buildFallbackDateChips("2026-06-17", "en", 3);
    expect(chips.map((chip) => chip.value)).toEqual(["2026-06-17", "2026-06-18", "2026-06-19"]);
    expect(chips[0].day).toBe("17");
    expect(chips.every((chip) => chip.label.length > 0 && (chip.weekday ?? "").length > 0)).toBe(
      true,
    );
  });
});
