import { expect, test } from "bun:test";

import { durationMinutesFromSeconds } from "../src/lib/twende/route-math";

test("converts provider duration seconds to whole route minutes", () => {
  expect(durationMinutesFromSeconds(22_610)).toBe(377);
});