import { describe, expect, it } from 'vitest';
import { playShift, SKILLS } from '../scripts/player.js';
import { SHIFTS } from '../src/config/shifts.js';
import { multiplierFor, scoreServe, starsFor } from '../src/engine/scoring.js';

const play = (shift, skill, options) => Array.from({ length: 30 }, (_, i) => playShift(shift, SKILLS[skill], i + 1, options));
const share = (games, shift, stars) => games.filter((g) => starsFor(g.score, shift.stars) >= stars).length / games.length;

describe('scoring', () => {
  it('raises the multiplier at 3, 6 and 9 in a row', () => {
    expect([1, 2, 3, 5, 6, 8, 9, 20].map(multiplierFor)).toEqual([1, 1, 1.5, 1.5, 2, 2, 3, 3]);
  });
  it('adds a perfect pour and a tip before multiplying', () => {
    expect(scoreServe({ fill: 0.88, patienceShare: 0, run: 1 })).toBe(100);
    expect(scoreServe({ fill: 1, patienceShare: 1, run: 9 })).toBe(600);
  });
});

describe.each(SHIFTS)('shift $id', (shift) => {
  it('has rising star targets', () => {
    expect([...shift.stars].sort((a, b) => a - b)).toEqual(shift.stars);
    expect(shift.stars[0]).toBeGreaterThan(0);
  });
  it('opens the next shift for a steady player, and three stars take skill', () => {
    expect(share(play(shift, 'steady'), shift, 1)).toBeGreaterThan(0.95);
    expect(share(play(shift, 'steady'), shift, 3)).toBeLessThan(0.35);
    expect(share(play(shift, 'sharp'), shift, 3)).toBeGreaterThan(0.6);
  });
  it('keeps three stars reachable at the relaxed pace', () => {
    expect(share(play(shift, 'sharp', { relaxed: true }), shift, 3)).toBeGreaterThan(0.6);
  });
});

it('gets harder: late shifts lose more customers than early ones', () => {
  const lost = (shift) => play(shift, 'beginner').reduce((sum, g) => sum + g.stats.lost, 0);
  expect(lost(SHIFTS[0])).toBeLessThan(lost(SHIFTS[6]));
  expect(lost(SHIFTS[6])).toBeLessThan(lost(SHIFTS[9]));
});
