import { describe, expect, it } from 'vitest';
import { POUR_SECONDS } from '../src/config/constants.js';
import { LEVELS } from '../src/config/levels.js';
import { addIngredient, createGame, fillOf, pressKnob, step, tapCup } from '../src/engine/engine.js';

const level = LEVELS[2];
const run = (game, seconds) => { for (let t = 0; t < seconds - 1e-9; t += 0.05) step(game, 0.05); };
const kind = (game) => game.event?.kind;

// One ticket on the rail, and three empty places that stay empty.
function setup(items = ['espresso']) {
  const game = createGame(level, { seed: 7 });
  game.tickets = [{ id: 100, items }, null, null, null];
  game.waits = [99, 99, 99, 99];
  return game;
}
function pour(game, items = ['espresso']) {
  items.forEach((d) => addIngredient(game, d));
  pressKnob(game, game.selected);
}

describe('pouring and serving', () => {
  it('takes the ticket when the pour starts and moves to the next cup', () => {
    const game = setup();
    pour(game);
    expect(kind(game)).toBe('pour');
    expect(game.tickets[0]).toBeNull();
    expect(game.selected).toBe(1);
  });

  it('pays 1000 for serving straight away, then brings a new cup', () => {
    const game = setup();
    pour(game);
    run(game, POUR_SECONDS[1] + 0.1);
    expect(kind(game)).toBe('ready');
    pressKnob(game, 0);
    expect(game.event).toMatchObject({ kind: 'served', points: 1000 });
    expect(game.score).toBe(1000);
    expect(game.stations[0].phase).toBe('served');
    run(game, 1.1);
    expect(game.stations[0].phase).toBe('idle');
  });

  it('pays a little less for a late serve, never under 900', () => {
    const game = setup();
    pour(game);
    run(game, POUR_SECONDS[1] + 1.8);
    pressKnob(game, 0);
    expect(game.score).toBeGreaterThanOrEqual(900);
    expect(game.score).toBeLessThan(950);
  });

  it('ignores the knob until the cup is full', () => {
    const game = setup();
    pour(game);
    run(game, 5);
    pressKnob(game, 0);
    expect(game.stations[0].phase).toBe('pouring');
    expect(fillOf(game.stations[0])).toBeCloseTo(5 / 9, 1);
  });

  it('overflows, puts the order back in the queue, and can be thrown away', () => {
    const game = setup();
    const waiting = game.queue.length;
    pour(game);
    game.waits[0] = 99;
    run(game, POUR_SECONDS[1] + 2.1);
    expect(kind(game)).toBe('overflow');
    expect(game.queue.length).toBe(waiting + 1);
    expect(game.queue[0].id).toBe(100);
    pressKnob(game, 0);
    expect(kind(game)).toBe('discarded');
    run(game, 1);
    expect(game.stations[0].phase).toBe('idle');
    expect(game.score).toBe(0);
  });

  it('refuses a drink nobody ordered', () => {
    const game = setup();
    pour(game, ['cinnamon']);
    expect(kind(game)).toBe('noMatch');
    expect(game.stations[0].phase).toBe('wrong');
    pressKnob(game, 0);
    expect(game.stations[0].phase).toBe('discarded');
  });

  it('matches two ingredients in any order, and takes no third', () => {
    const game = setup(['milk', 'espresso']);
    pour(game, ['espresso', 'milk', 'milk']);
    expect(kind(game)).toBe('pour');
    expect(game.stations[0].items).toHaveLength(2);
  });
});

describe('cups', () => {
  it('selects on the first tap and empties on the second', () => {
    const game = setup();
    addIngredient(game, 'milk');
    tapCup(game, 1);
    tapCup(game, 0);
    expect(game.stations[0].items).toEqual(['milk']);
    tapCup(game, 0);
    expect(game.stations[0].phase).toBe('discarded');
  });

  it('refuses ingredients when every cup is in use', () => {
    const game = setup();
    game.tickets = Array.from({ length: 4 }, (_, i) => ({ id: i, items: ['espresso'] }));
    for (let i = 0; i < 4; i += 1) pour(game);
    addIngredient(game, 'espresso');
    expect(kind(game)).toBe('noCup');
  });
});

describe('the clock and the queue', () => {
  it('hangs the first tickets one by one', () => {
    const game = createGame(level, { seed: 1 });
    run(game, 0.8);
    expect(game.tickets.filter(Boolean)).toHaveLength(1);
    run(game, 2.5);
    expect(game.tickets.filter(Boolean)).toHaveLength(4);
  });

  it('closes at two minutes and ignores later taps', () => {
    const game = createGame(level, { seed: 1 });
    run(game, 121);
    expect(kind(game)).toBe('closed');
    addIngredient(game, 'milk');
    expect(kind(game)).toBe('closed');
  });

  it('gives three minutes at the relaxed pace', () => {
    expect(createGame(level, { relaxed: true }).timeLeft).toBe(180);
  });

  it('ends early with 20 points a second once every order is served', () => {
    const game = createGame({ ...level, orders: 1 }, { seed: 7 });
    run(game, 0.8);
    pour(game, game.tickets[0].items);
    run(game, POUR_SECONDS[game.stations[0].items.length] + 0.5);
    const before = Math.floor(game.timeLeft);
    pressKnob(game, 0);
    expect(kind(game)).toBe('finished');
    expect(game.bonus).toBe(before * 20);
    expect(game.score).toBe(1000 + game.bonus);
  });
});
