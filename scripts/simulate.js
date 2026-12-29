// Plays every shift many times at three skill levels, to set star targets in src/config/shifts.js.
import { SHIFTS } from '../src/config/shifts.js';
import { starsFor } from '../src/engine/scoring.js';
import { playShift, SKILLS } from './player.js';

const RUNS = 200;
const mean = (list, get) => list.reduce((sum, item) => sum + get(item), 0) / list.length;

for (const relaxed of [false, true]) {
  console.log(relaxed ? '\nRelaxed pace' : 'Normal pace');
  for (const shift of SHIFTS) {
    const cells = Object.entries(SKILLS).map(([name, skill]) => {
      const games = Array.from({ length: RUNS }, (_, i) => playShift(shift, skill, i + 1, { relaxed }));
      const scores = games.map((g) => g.score).sort((a, b) => a - b);
      const stars = [0, 1, 2, 3].map((n) => Math.round((100 * scores.filter((s) => starsFor(s, shift.stars) === n).length) / RUNS));
      return `${name} ${scores[20]}/${scores[100]}/${scores[180]} served ${mean(games, (g) => g.stats.served).toFixed(1)} lost ${mean(games, (g) => g.stats.lost).toFixed(1)} stars% ${stars.join(' ')}`;
    });
    console.log(String(shift.id).padStart(2), cells.join(' | '));
  }
}
