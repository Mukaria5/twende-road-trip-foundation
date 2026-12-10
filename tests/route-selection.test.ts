import { expect, test } from "bun:test";

import { normalizeRouteIndex } from "../src/lib/twende/route-selection";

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