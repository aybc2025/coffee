// A simulated player: one tap at a time, a fixed pace, and a slip now and then.
import { addIngredient, createGame, pressKnob, stationPhase, step, tapCup } from '../src/engine/engine.js';
import { drinkKey } from '../src/engine/orders.js';
import { makeRandom, pickOne } from '../src/engine/random.js';

export const SKILLS = {
  beginner: { tap: 1.15, slip: 0.08, serveAt: 0.88 },
  steady: { tap: 0.75, slip: 0.03, serveAt: 0.92 },
  sharp: { tap: 0.42, slip: 0.005, serveAt: 0.94 },
};

function choose(game, skill, random) {
  const phases = game.stations.map(stationPhase);
  const ready = phases.findIndex((p, i) => p === 'ready' && game.stations[i].fill >= skill.serveAt);
  if (ready >= 0) return () => pressKnob(game, ready);

  const cup = game.stations[game.selected];
  const orders = game.customers.filter(Boolean).sort((a, b) => a.patience - b.patience);
  const inCups = game.stations.filter((s) => s.pouring && !s.rejected).map((s) => drinkKey(s.items));
  const target = orders.find((c) => {
    const at = inCups.indexOf(drinkKey(c.order));
    if (at < 0) return true;
    inCups.splice(at, 1);
    return false;
  });
  if (target && !cup.pouring) {
    const need = [...target.order];
    const extra = cup.items.some((item) => {
      const at = need.indexOf(item);
      if (at < 0) return true;
      need.splice(at, 1);
      return false;
    });
    if (extra) return () => tapCup(game, game.selected);
    if (!need.length) return () => pressKnob(game, game.selected);
    const drink = random() < skill.slip ? pickOne(random, ['espresso', 'cinnamon']) : need[0];
    return () => addIngredient(game, drink);
  }
  const spoiled = phases.indexOf('spoiled');
  return spoiled >= 0 ? () => pressKnob(game, spoiled) : null;
}

export function playShift(shift, skill, seed, options = {}) {
  const game = createGame(shift, { seed, ...options });
  const random = makeRandom(seed + 9999);
  let wait = 1;
  while (!game.over) {
    step(game, 0.05);
    wait -= 0.05;
    if (wait > 0) continue;
    const act = choose(game, skill, random);
    if (!act) continue;
    act();
    wait = skill.tap * (0.7 + random() * 0.6);
  }
  return game;
}
