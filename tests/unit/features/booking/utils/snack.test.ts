import { describe, expect, it } from "vitest";

import { withItemQty } from "@/features/booking/utils/snack";

const COMBO_POPCORN = { id: "combo-1", name: "Popcorn combo", price: 120000 };
const DRINK = { id: "food-1", name: "Coca-Cola", price: 25000 };

describe("withItemQty", () => {
  it("adds a new item at the given delta", () => {
    const result = withItemQty([], COMBO_POPCORN, 2);
    expect(result).toEqual([{ id: "combo-1", name: "Popcorn combo", qty: 2, price: 120000 }]);
  });

  it("updates an existing item in place by id", () => {
    const first = withItemQty([], COMBO_POPCORN, 1);
    const second = withItemQty(first, COMBO_POPCORN, 2);
    expect(second).toHaveLength(1);
    expect(second[0].qty).toBe(3);
  });

  it("removes the entry when quantity reaches zero", () => {
    const first = withItemQty([], COMBO_POPCORN, 2);
    expect(withItemQty(first, COMBO_POPCORN, -2)).toEqual([]);
    expect(withItemQty(first, COMBO_POPCORN, -5)).toEqual([]);
  });

  it("clamps at the per-item maximum of 10", () => {
    const first = withItemQty([], COMBO_POPCORN, 9);
    expect(withItemQty(first, COMBO_POPCORN, 5)[0].qty).toBe(10);
  });

  it("keeps other items and refreshes name/price from the catalog entry", () => {
    let selected = withItemQty([], COMBO_POPCORN, 1);
    selected = withItemQty(selected, DRINK, 1);
    selected = withItemQty(selected, { ...COMBO_POPCORN, price: 130000 }, 1);
    expect(selected).toHaveLength(2);
    const combo = selected.find((entry) => entry.id === "combo-1");
    expect(combo?.qty).toBe(2);
    expect(combo?.price).toBe(130000);
  });
});
