import { expect, test } from "bun:test";

import { normalizeRouteIndex, selectRoute } from "../src/lib/twende/route-selection";

test("keeps the selected alternative when it exists", () => {
  expect(normalizeRouteIndex(3, 2)).toBe(2);
});

test("falls back to the last available alternative when a saved index is stale", () => {
  expect(normalizeRouteIndex(2, 8)).toBe(1);
});

test("uses the primary route for missing, negative, or empty selections", () => {
  expect(normalizeRouteIndex(2, undefined)).toBe(0);
  expect(normalizeRouteIndex(2, -1)).toBe(0);
  expect(normalizeRouteIndex(0, 1)).toBe(0);
});

test("selects and returns the same saved alternative for planning and display", () => {
  const alternatives = [{ distanceKm: 100 }, { distanceKm: 125 }, { distanceKm: 140 }];

  expect(selectRoute(alternatives, 1)).toEqual({ index: 1, route: alternatives[1] });
});

test("uses the last available alternative when a saved choice is no longer returned", () => {
  const alternatives = [{ distanceKm: 100 }, { distanceKm: 125 }];

  expect(selectRoute(alternatives, 8)).toEqual({ index: 1, route: alternatives[1] });
  expect(selectRoute([], 1)).toEqual({ index: 0, route: null });
});