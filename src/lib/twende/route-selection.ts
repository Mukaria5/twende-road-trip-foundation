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

/** Resolve a saved or requested index and route together so they cannot drift apart. */
export function selectRoute<T>(
  routes: readonly T[],
  requestedIndex: number | null | undefined,
): { index: number; route: T | null } {
  const index = normalizeRouteIndex(routes.length, requestedIndex);
  return { index, route: routes[index] ?? null };
}