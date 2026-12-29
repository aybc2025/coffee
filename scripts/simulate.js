// Plays every level many times at three skill levels, to set `orders` in src/config/levels.js.
// "served" is how many a player would manage with no end to the queue.
import { LEVELS } from '../src/config/levels.js';
import { playLevel, SKILLS } from './player.js';

const RUNS = 60;
const seeds = Array.from({ length: RUNS }, (_, i) => i + 1);

for (const relaxed of [false, true]) {
  console.log(relaxed ? '\nRelaxed pace' : 'Normal pace');
  for (const level of LEVELS) {
    const cells = Object.entries(SKILLS).map(([name, skill]) => {
      const open = seeds.map((s) => playLevel({ ...level, orders: 200 }, skill, s, { relaxed }).stats.served).sort((a, b) => a - b);
      const passed = seeds.filter((s) => playLevel(level, skill, s, { relaxed }).stats.served === level.orders).length;
      return `${name} served ${open[RUNS * 0.1]}/${open[RUNS / 2]}/${open[RUNS * 0.9]} passed ${Math.round((100 * passed) / RUNS)}%`;
    });
    console.log(String(level.id).padStart(2), `${level.orders} orders`, cells.join(' | '));
  }
}
