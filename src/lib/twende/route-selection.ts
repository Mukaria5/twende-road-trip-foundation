/** Keep a saved route choice within the alternatives currently returned. */
export function normalizeRouteIndex(
  routeCount: number,
  requestedIndex: number | null | undefined,
): number {
  if (!Number.isFinite(routeCount) || routeCount < 1) return 0;

  const requested = requestedIndex ?? 0;
  if (!Number.isFinite(requested)) return 0;

  return Math.min(Math.max(Math.trunc(requested), 0), Math.floor(routeCount) - 1);
}