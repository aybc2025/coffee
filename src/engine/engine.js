// The rules of a shift. No screen, sound or browser code belongs here.
// State is mutated in place; `event` describes the latest thing that happened
// and is told apart from older ones by its `nonce`.
import { FILL_SECONDS, MAX_SCOOPS, POUR, SHIFT_SECONDS } from '../config/constants.js';
import { drinkKey, makeCustomer, nextGap } from './orders.js';
import { makeRandom } from './random.js';
import { isPerfect, multiplierFor, scoreServe } from './scoring.js';

const emptyStation = () => ({ items: [], fill: 0, pouring: false, rejected: false });

export function createGame(shift, { seed = 1, relaxed = false } = {}) {
  const game = {
    shift, relaxed, random: makeRandom(seed), nextId: 1,
    timeLeft: SHIFT_SECONDS, over: false, score: 0, run: 0, selected: 0, event: null, nonce: 0,
    stations: Array.from({ length: shift.stations }, emptyStation),
    customers: Array(shift.customers).fill(null),
    gaps: Array.from({ length: shift.customers }, (_, i) => i * 1.8),
    stats: { served: 0, perfect: 0, lost: 0, bestRun: 0 },
  };
  arrive(game, 0);
  return game;
}

function emit(game, kind, payload = {}) {
  game.nonce += 1;
  game.event = { kind, nonce: game.nonce, ...payload };
}

function arrive(game, place) {
  const looksInUse = game.customers.filter(Boolean).map((c) => c.look);
  game.customers[place] = makeCustomer(game.random, game.shift, { id: game.nextId++, relaxed: game.relaxed, looksInUse });
}

function leave(game, place) {
  game.customers[place] = null;
  game.gaps[place] = nextGap(game.random, game.shift, game.timeLeft);
}

// idle: empty cup. filled: ready to pour. pouring: wait. ready: serve now. spoiled: rinse.
export function stationPhase(station) {
  if (station.rejected || station.fill >= POUR.overflow) return 'spoiled';
  if (station.pouring) return station.fill >= POUR.ready ? 'ready' : 'pouring';
  return station.items.length ? 'filled' : 'idle';
}

// The cup the jars go into: one already started, otherwise an empty one.
function selectNextCup(game) {
  const open = game.stations.map((s, i) => ({ s, i })).filter(({ s }) => !s.pouring);
  const next = open.find(({ s }) => s.items.length) ?? open[0];
  if (next) game.selected = next.i;
}

function clearStation(game, index) {
  game.stations[index] = emptyStation();
  if (game.stations[game.selected].pouring) game.selected = index;
}

export function step(game, seconds) {
  if (game.over) return;
  game.timeLeft = Math.max(0, game.timeLeft - seconds);

  for (const station of game.stations) {
    if (!station.pouring || stationPhase(station) === 'spoiled') continue;
    const wasReady = stationPhase(station) === 'ready';
    station.fill += seconds / FILL_SECONDS[station.items.length];
    if (!wasReady && stationPhase(station) === 'ready') emit(game, 'ready');
    if (station.fill >= POUR.overflow) emit(game, 'overflow');
  }

  game.customers.forEach((customer, place) => {
    if (customer) {
      customer.patience -= seconds;
      if (customer.patience > 0) return;
      leave(game, place);
      game.run = 0;
      game.stats.lost += 1;
      emit(game, 'lost', { customerId: customer.id });
    } else {
      game.gaps[place] -= seconds;
      if (game.gaps[place] <= 0) arrive(game, place);
    }
  });

  if (game.timeLeft === 0) {
    game.over = true;
    emit(game, 'closed');
  }
}

export function addIngredient(game, drink) {
  if (game.over) return;
  const station = game.stations[game.selected];
  if (station.pouring) return emit(game, 'noCup');
  if (station.items.length >= MAX_SCOOPS) return emit(game, 'cupFull');
  station.items.push(drink);
  emit(game, 'added', { drink });
}

// First tap selects a cup; tapping the selected cup empties it.
export function tapCup(game, index) {
  const station = game.stations[index];
  if (game.over || station.pouring) return;
  if (game.selected === index && station.items.length) {
    station.items = [];
    emit(game, 'emptied');
  }
  game.selected = index;
}

export function pressKnob(game, index) {
  if (game.over) return;
  const station = game.stations[index];
  const phase = stationPhase(station);
  if (phase === 'filled') {
    station.pouring = true;
    selectNextCup(game);
    emit(game, 'pour');
  } else if (phase === 'spoiled') {
    clearStation(game, index);
    emit(game, 'rinsed');
  } else if (phase === 'ready') {
    serve(game, index);
  }
}

function serve(game, index) {
  const station = game.stations[index];
  const wanted = drinkKey(station.items);
  const customer = game.customers
    .filter((c) => c && drinkKey(c.order) === wanted)
    .sort((a, b) => a.patience - b.patience)[0];
  if (!customer) {
    station.rejected = true;
    return emit(game, 'noMatch');
  }
  const { fill } = station;
  const { stats } = game;
  game.run += 1;
  const points = scoreServe({ fill, patienceShare: customer.patience / customer.maxPatience, run: game.run });
  game.score += points;
  stats.served += 1;
  if (isPerfect(fill)) stats.perfect += 1;
  stats.bestRun = Math.max(stats.bestRun, game.run);
  leave(game, game.customers.indexOf(customer));
  clearStation(game, index);
  emit(game, 'served', { points, perfect: isPerfect(fill), multiplier: multiplierFor(game.run), customerId: customer.id });
}
