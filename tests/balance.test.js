import { describe, expect, it } from 'vitest';
import { playLevel, SKILLS } from '../scripts/player.js';
import { LEVELS } from '../src/config/levels.js';

const passed = (level, skill, options) => {
  const games = Array.from({ length: 30 }, (_, i) => playLevel(level, SKILLS[skill], i + 1, options));
  return games.filter((g) => g.stats.served === level.orders).length / games.length;
};

describe.each(LEVELS)('level $id', (level) => {
  it('can be passed by a sharp player, and by a steady one at the relaxed pace', () => {
    expect(passed(level, 'sharp')).toBeGreaterThan(0.9);
    expect(passed(level, 'steady', { relaxed: true })).toBeGreaterThan(0.9);
  });
});

it('welcomes beginners and asks more of players later', () => {
  expect(passed(LEVELS[0], 'beginner')).toBeGreaterThan(0.95);
  expect(passed(LEVELS[5], 'steady')).toBeGreaterThan(0.8);
  expect(passed(LEVELS[11], 'steady')).toBeLessThan(0.3);
});
