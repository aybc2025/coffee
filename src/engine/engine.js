// The rules of a level. No screen, sound or browser code belongs here.
// State is mutated in place; `event` describes the latest thing that happened
// and is told apart from older ones by its `nonce`.
import {
  DISCARDED_SECONDS, FIRST_TICKETS_EVERY, FULL_POINTS_FOR, LEVEL_SECONDS, MAX_SCOOPS, NEXT_TICKET_AFTER,
  POINTS, POUR_SECONDS, RELAXED_SECONDS, SERVE_WINDOW, SERVED_SECONDS,
} from '../config/constants.js';
import { drinkKey, makeOrder } from './orders.js';
import { makeRandom } from './random.js';

// Phases: idle (empty), filled (can pour), wrong (nobody ordered it), pouring, ready (serve now),
// overflowed, served and discarded (shown briefly, then a new cup arrives).
const newStation = () => ({ phase: 'idle', items: [], time: 0, order: null, points: 0 });

export function createGame(level, { seed = 1, relaxed = false } = {}) {
  const random = makeRandom(seed);
  return {
    level, timeLeft: relaxed ? RELAXED_SECONDS : LEVEL_SECONDS, over: false, score: 0, bonus: 0, selected: 0,
    event: null, nonce: 0,
    queue: Array.from({ length: level.orders }, (_, i) => makeOrder(random, level, i + 1)),
    tickets: Array(level.tickets).fill(null),
    waits: Array.from({ length: level.tickets }, (_, i) => (i + 1) * FIRST_TICKETS_EVERY),
    stations: Array.from({ length: level.stations }, newStation),
    stats: { served: 0, best: 0, lost: 0 },
  };
}

function emit(game, kind, payload = {}) {
  game.nonce += 1;
  game.event = { kind, nonce: game.nonce, ...payload };
}

export const isBusy = (station) => !['idle', 'filled', 'wrong'].includes(station.phase);

// 0 to 1 while pouring.
export const fillOf = ({ items, time }) => (items.length ? Math.min(time / POUR_SECONDS[items.length], 1) : 0);

function pointsFor(secondsReady) {
  const late = Math.max(0, secondsReady - FULL_POINTS_FOR) / (SERVE_WINDOW - FULL_POINTS_FOR);
  return Math.round(POINTS.best - (POINTS.best - POINTS.least) * Math.min(late, 1));
}

// The jars fill a cup already started, otherwise the first empty one.
function selectNextCup(game) {
  const next = [game.stations.findIndex((s) => s.phase === 'filled'), game.stations.findIndex((s) => s.phase === 'idle')];
  game.selected = next.find((i) => i >= 0) ?? game.selected;
}

function stepStation(game, station, index, seconds) {
  station.time += seconds;
  const full = POUR_SECONDS[station.items.length];
  if (station.phase === 'pouring' && station.time >= full) {
    station.phase = 'ready';
    emit(game, 'ready');
  }
  if (station.phase === 'ready' && station.time >= full + SERVE_WINDOW) {
    station.phase = 'overflowed';
    game.queue.unshift(station.order); // The customer still wants their coffee.
    game.stats.lost += 1;
    emit(game, 'overflow');
  }
  const gone = (station.phase === 'served' && station.time >= SERVED_SECONDS)
    || (station.phase === 'discarded' && station.time >= DISCARDED_SECONDS);
  if (gone) {
    game.stations[index] = newStation();
    if (isBusy(game.stations[game.selected])) game.selected = index;
  }
}

function finish(game, kind) {
  game.over = true;
  if (kind === 'finished') {
    game.bonus = Math.floor(game.timeLeft) * POINTS.perSecondLeft;
    game.score += game.bonus;
  }
  emit(game, kind);
}

export function step(game, seconds) {
  if (game.over) return;
  game.timeLeft = Math.max(0, game.timeLeft - seconds);
  game.stations.forEach((station, i) => stepStation(game, station, i, seconds));
  game.tickets.forEach((ticket, place) => {
    if (ticket) return;
    game.waits[place] -= seconds;
    if (game.waits[place] <= 0 && game.queue.length) game.tickets[place] = game.queue.shift();
  });
  if (game.timeLeft === 0) finish(game, 'closed');
}

export function addIngredient(game, drink) {
  if (game.over) return;
  const station = game.stations[game.selected];
  if (isBusy(station)) return emit(game, 'noCup');
  if (station.items.length >= MAX_SCOOPS) return emit(game, 'cupFull');
  station.items.push(drink);
  station.phase = 'filled';
  emit(game, 'added');
}

// First tap selects a cup; tapping the selected cup empties it.
export function tapCup(game, index) {
  const station = game.stations[index];
  if (game.over || isBusy(station)) return;
  if (game.selected === index && station.items.length) discard(game, index);
  else {
    game.selected = index;
    emit(game, 'selected');
  }
}

function discard(game, index) {
  game.stations[index] = { ...newStation(), phase: 'discarded' };
  if (game.selected === index) selectNextCup(game);
  emit(game, 'discarded');
}

export function pressKnob(game, index) {
  if (game.over) return;
  const station = game.stations[index];
  if (station.phase === 'filled') startPour(game, station);
  else if (station.phase === 'wrong' || station.phase === 'overflowed') discard(game, index);
  else if (station.phase === 'ready') serve(game, station);
}

// Starting a drink takes its ticket off the rail.
function startPour(game, station) {
  const place = game.tickets.findIndex((t) => t && drinkKey(t.items) === drinkKey(station.items));
  if (place < 0) {
    station.phase = 'wrong';
    return emit(game, 'noMatch');
  }
  station.order = game.tickets[place];
  station.phase = 'pouring';
  station.time = 0;
  game.tickets[place] = null;
  game.waits[place] = NEXT_TICKET_AFTER;
  selectNextCup(game);
  emit(game, 'pour');
}

function serve(game, station) {
  const points = pointsFor(station.time - POUR_SECONDS[station.items.length]);
  Object.assign(station, { phase: 'served', time: 0, points });
  game.score += points;
  game.stats.served += 1;
  if (points === POINTS.best) game.stats.best += 1;
  emit(game, 'served', { points });
  if (game.stats.served === game.level.orders) finish(game, 'finished');
}
