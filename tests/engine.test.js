import { describe, expect, it } from 'vitest';
import { SHIFTS } from '../src/config/shifts.js';
import { addIngredient, createGame, pressKnob, stationPhase, step, tapCup } from '../src/engine/engine.js';

const shift = { ...SHIFTS[2], patience: 60 };
const run = (game, seconds) => { for (let t = 0; t < seconds - 1e-9; t += 0.05) step(game, 0.05); };
const kinds = (game) => game.event?.kind;

// One customer who wants a single espresso, and an empty window beside them.
function setup() {
  const game = createGame(shift, { seed: 7 });
  game.gaps = [99, 99, 99];
  game.customers = [{ id: 1, look: 0, order: ['espresso'], patience: 60, maxPatience: 60 }, null, null];
  return game;
}

describe('pouring and serving', () => {
  it('serves a matching drink and pays for a perfect pour', () => {
    const game = setup();
    addIngredient(game, 'espresso');
    pressKnob(game, 0);
    expect(game.selected).toBe(1);
    run(game, 5);
    expect(stationPhase(game.stations[0])).toBe('ready');
    pressKnob(game, 0);
    expect(game.event).toMatchObject({ kind: 'served', perfect: true, points: 196 });
    expect(game.stats).toMatchObject({ served: 1, perfect: 1 });
    expect(game.customers[0]).toBeNull();
    expect(stationPhase(game.stations[0])).toBe('idle');
  });

  it('ignores the knob until the cup is nearly full', () => {
    const game = setup();
    addIngredient(game, 'espresso');
    pressKnob(game, 0);
    run(game, 3);
    pressKnob(game, 0);
    expect(game.score).toBe(0);
    expect(stationPhase(game.stations[0])).toBe('pouring');
  });

  it('says once that a cup is ready', () => {
    const game = setup();
    addIngredient(game, 'espresso');
    pressKnob(game, 0);
    run(game, 4.4);
    expect(kinds(game)).toBe('ready');
    const { nonce } = game;
    run(game, 1);
    expect(game.nonce).toBe(nonce);
  });

  it('overflows once, then needs a rinse', () => {
    const game = setup();
    addIngredient(game, 'espresso');
    pressKnob(game, 0);
    run(game, 7);
    expect(kinds(game)).toBe('overflow');
    const { nonce } = game;
    run(game, 1);
    expect(game.nonce).toBe(nonce);
    pressKnob(game, 0);
    expect(kinds(game)).toBe('rinsed');
    expect(game.score).toBe(0);
  });

  it('keeps a drink nobody ordered and asks for a rinse', () => {
    const game = setup();
    addIngredient(game, 'milk');
    pressKnob(game, 0);
    run(game, 5);
    pressKnob(game, 0);
    expect(kinds(game)).toBe('noMatch');
    expect(stationPhase(game.stations[0])).toBe('spoiled');
  });

  it('gives the cup to the matching customer with the least patience', () => {
    const game = setup();
    game.customers[2] = { id: 2, look: 1, order: ['espresso'], patience: 20, maxPatience: 60 };
    addIngredient(game, 'espresso');
    pressKnob(game, 0);
    run(game, 5);
    pressKnob(game, 0);
    expect(game.event.customerId).toBe(2);
  });

  it('matches two ingredients in any order', () => {
    const game = setup();
    game.customers[0].order = ['milk', 'espresso'];
    addIngredient(game, 'espresso');
    addIngredient(game, 'milk');
    addIngredient(game, 'milk');
    expect(kinds(game)).toBe('cupFull');
    pressKnob(game, 0);
    run(game, 8);
    pressKnob(game, 0);
    expect(kinds(game)).toBe('served');
  });
});

describe('cups', () => {
  it('selects on the first tap and empties on the second', () => {
    const game = setup();
    addIngredient(game, 'milk');
    tapCup(game, 1);
    expect(game.stations[0].items).toEqual(['milk']);
    tapCup(game, 0);
    expect(game.stations[0].items).toEqual(['milk']);
    tapCup(game, 0);
    expect(game.stations[0].items).toEqual([]);
  });

  it('refuses ingredients when every cup is pouring, then frees the rinsed one', () => {
    const game = setup();
    [0, 1, 2].forEach((i) => { addIngredient(game, 'milk'); pressKnob(game, i); });
    addIngredient(game, 'milk');
    expect(kinds(game)).toBe('noCup');
    run(game, 7);
    pressKnob(game, 1);
    expect(game.selected).toBe(1);
  });
});

describe('customers and the clock', () => {
  it('loses a customer whose patience runs out and resets the run', () => {
    const game = setup();
    game.run = 5;
    game.customers[0].patience = 1;
    run(game, 1.1);
    expect(game.event).toMatchObject({ kind: 'lost', customerId: 1 });
    expect(game.run).toBe(0);
    expect(game.stats.lost).toBe(1);
  });

  it('closes after 90 seconds and then ignores every action', () => {
    const game = createGame(SHIFTS[0], { seed: 3 });
    run(game, 91);
    expect(game.over).toBe(true);
    expect(kinds(game)).toBe('closed');
    addIngredient(game, 'milk');
    expect(kinds(game)).toBe('closed');
  });

  it('replays the same shift from the same seed', () => {
    const a = createGame(SHIFTS[9], { seed: 42 });
    const b = createGame(SHIFTS[9], { seed: 42 });
    run(a, 60);
    run(b, 60);
    expect(a.customers).toEqual(b.customers);
  });

  it('waits longer at the relaxed pace', () => {
    const normal = createGame(SHIFTS[0], { seed: 5 }).customers[0];
    const relaxed = createGame(SHIFTS[0], { seed: 5, relaxed: true }).customers[0];
    expect(relaxed.patience / normal.patience).toBeCloseTo(1.5);
  });
});
