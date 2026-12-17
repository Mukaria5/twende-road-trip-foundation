import { expect, test } from "bun:test";

import { formatDuration } from "../src/lib/twende/format";

test("shows fractional provider minutes as whole minutes", () => {
  expect(formatDuration(753.6666666666666)).toBe("~12h 34m");
});