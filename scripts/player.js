// A simulated player: one tap at a time, a fixed pace, and a slip now and then.
import { addIngredient, createGame, isBusy, pressKnob, step, tapCup } from '../src/engine/engine.js';
import { DRINKS } from '../src/config/drinks.js';
import { makeRandom, pickOne } from '../src/engine/random.js';

// look: seconds to walk to the ticket room and back. remember: tickets kept in mind per look.
export const SKILLS = {
  beginner: { tap: 1.2, slip: 0.08, look: 3, remember: 2 },
  steady: { tap: 0.75, slip: 0.03, look: 2, remember: 3 },
  sharp: { tap: 0.42, slip: 0.005, look: 1.2, remember: 4 },
};

export function playLevel(level, skill, seed, options = {}) {
  const game = createGame(level, { seed, ...options });
  const random = makeRandom(seed + 9999);
  let wait = 1;
  let memory = [];

  // Returns how long the action takes, or 0 when there is nothing to do.
  const act = () => {
    const { stations } = game;
    const urgent = stations.findIndex((s) => s.phase === 'ready');
    if (urgent >= 0) { pressKnob(game, urgent); return skill.tap; }
    const cup = stations[game.selected];
    if (cup.phase === 'wrong') { tapCup(game, game.selected); return skill.tap; }
    if (!isBusy(cup)) {
      if (!memory.length) {
        memory = game.tickets.filter(Boolean).slice(0, skill.remember).map((t) => [...t.items]);
        return memory.length ? (level.rooms === 2 ? skill.look : 0.4) : 0;
      }
      const need = memory[0].slice(cup.items.length);
      if (!need.length) { memory.shift(); pressKnob(game, game.selected); return skill.tap; }
      addIngredient(game, random() < skill.slip ? pickOne(random, DRINKS.slice(0, level.jars)) : need[0]);
      return skill.tap * 0.7;
    }
    const spoiled = stations.findIndex((s) => s.phase === 'overflowed');
    if (spoiled >= 0) { pressKnob(game, spoiled); return skill.tap; }
    return 0;
  };

  while (!game.over) {
    step(game, 0.05);
    wait -= 0.05;
    if (wait <= 0) wait = act() * (0.7 + random() * 0.6);
  }
  return game;
}
