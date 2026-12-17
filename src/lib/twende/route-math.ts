/** Convert routing-provider seconds to the whole minutes stored and shown by TWENDE. */
export function durationMinutesFromSeconds(seconds: number): number {
  return Math.round(seconds / 60);
}