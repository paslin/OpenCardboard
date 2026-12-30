// Keep each atempo stage in the range that processes every sample.
export function tempoFilters(speed: number): string[] {
  if (!Number.isFinite(speed) || speed <= 0) throw new RangeError('Invalid clip speed');
  const filters: string[] = [];
  while (speed > 2) {
    filters.push('atempo=2');
    speed /= 2;
  }
  while (speed < 0.5) {
    filters.push('atempo=0.5');
    speed *= 2;
  }
  if (speed !== 1) filters.push(`atempo=${speed}`);
  return filters;
}
