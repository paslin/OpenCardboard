import { expect, it } from 'vitest';
import { tempoFilters } from './audio-tempo.ts';

it.each([0.1, 0.5, 1, 1.5, 3, 4, 16])('preserves %sx audio speed', (speed) => {
  const factors = tempoFilters(speed).map((filter) => {
    expect(filter).toMatch(/^atempo=/);
    return Number(filter.slice('atempo='.length));
  });
  for (const factor of factors) {
    expect(factor).toBeGreaterThanOrEqual(0.5);
    expect(factor).toBeLessThanOrEqual(2);
  }
  expect(factors.reduce((a, b) => a * b, 1)).toBeCloseTo(speed);
});

it('leaves normal speed audio untouched', () => {
  expect(tempoFilters(1)).toEqual([]);
});

it.each([0, -1, Infinity, NaN])('rejects invalid speed %s', (speed) => {
  expect(() => tempoFilters(speed)).toThrow(RangeError);
});
