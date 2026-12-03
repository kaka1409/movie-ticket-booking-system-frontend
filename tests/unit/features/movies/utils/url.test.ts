import { describe, expect, it } from "vitest";

import {
  readFiltersFromParams,
  readQueryFromParams,
  readTabFromParams,
  writeParamsFromState,
} from "@/features/movies/utils/url";
import type { Filters } from "@/features/movies/types";

const EMPTY_FILTERS: Filters = {
  releaseDate: "",
  genres: [],
  ratingMin: "",
  ratingMax: "",
  length: "",
  format: "",
  ageRating: "",
};

describe("readQueryFromParams", () => {
  it("reads q and defaults to empty", () => {
    expect(readQueryFromParams(new URLSearchParams("q=dune"))).toBe("dune");
    expect(readQueryFromParams(new URLSearchParams())).toBe("");
  });
});

describe("readTabFromParams", () => {
  it("only coming_soon escapes the now_showing default", () => {
    expect(readTabFromParams(new URLSearchParams("status=coming_soon"))).toBe("coming_soon");
    expect(readTabFromParams(new URLSearchParams("status=now_showing"))).toBe("now_showing");
    expect(readTabFromParams(new URLSearchParams("status=bogus"))).toBe("now_showing");
    expect(readTabFromParams(new URLSearchParams())).toBe("now_showing");
  });
});

describe("readFiltersFromParams", () => {
  it("parses genres, release token and scalar filters", () => {
    const filters = readFiltersFromParams(
      new URLSearchParams("genres=action,drama&release=week&length=90-120%20min&format=IMAX"),
    );
    expect(filters.genres).toEqual(["action", "drama"]);
    expect(filters.releaseDate).toBe("week");
    expect(filters.length).toBe("90-120 min");
    expect(filters.format).toBe("IMAX");
  });

  it("drops unknown release tokens and empty genre entries defensively", () => {
    const filters = readFiltersFromParams(new URLSearchParams("genres=action,,&release=decade"));
    expect(filters.releaseDate).toBe("");
    expect(filters.genres).toEqual(["action"]);
  });

  it("clamps rating bounds into 0–10 and drops edge values", () => {
    const params = new URLSearchParams("ratingMin=-5&ratingMax=99");
    const filters = readFiltersFromParams(params);
    // min clamps to 0 (the unbounded edge) → dropped; max clamps to 10 → dropped.
    expect(filters.ratingMin).toBe("");
    expect(filters.ratingMax).toBe("");
  });

  it("keeps interior rating bounds and drops an inverted pair", () => {
    const ok = readFiltersFromParams(new URLSearchParams("ratingMin=6.5&ratingMax=8"));
    expect(ok.ratingMin).toBe("6.5");
    expect(ok.ratingMax).toBe("8");

    const inverted = readFiltersFromParams(new URLSearchParams("ratingMin=9&ratingMax=5"));
    expect(inverted.ratingMin).toBe("");
    expect(inverted.ratingMax).toBe("");
  });

  it("treats blank and non-numeric rating params as absent", () => {
    const filters = readFiltersFromParams(new URLSearchParams("ratingMin=&ratingMax=abc"));
    expect(filters.ratingMin).toBe("");
    expect(filters.ratingMax).toBe("");
  });
});

describe("writeParamsFromState", () => {
  it("always writes status and omits empty values", () => {
    const params = writeParamsFromState("now_showing", EMPTY_FILTERS);
    expect(params.get("status")).toBe("now_showing");
    expect(params.get("q")).toBeNull();
    expect(params.get("genres")).toBeNull();
    expect(params.get("ratingMin")).toBeNull();
    expect(params.toString()).toBe("status=now_showing");
  });

  it("serializes populated state and round-trips through the readers", () => {
    const filters: Filters = {
      ...EMPTY_FILTERS,
      genres: ["action", "sci-fi"],
      ratingMin: "7",
      ratingMax: "9",
      length: "< 90 min",
      releaseDate: "month",
    };
    const params = writeParamsFromState("coming_soon", filters, "dune");
    expect(readTabFromParams(params)).toBe("coming_soon");
    expect(readQueryFromParams(params)).toBe("dune");
    const readBack = readFiltersFromParams(params);
    expect(readBack.genres).toEqual(["action", "sci-fi"]);
    expect(readBack.ratingMin).toBe("7");
    expect(readBack.ratingMax).toBe("9");
    expect(readBack.length).toBe("< 90 min");
    expect(readBack.releaseDate).toBe("month");
  });
});
