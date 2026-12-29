import { DRINKS, CUSTOMER_LOOKS } from '../config/drinks.js';
import { PATIENCE_SPREAD, RELAXED_PATIENCE } from '../config/constants.js';
import { pickOne } from './random.js';

export const drinkKey = (items) => [...items].sort().join('+');

export function makeOrder(random, shift) {
  const jars = DRINKS.slice(0, shift.jars);
  const first = pickOne(random, jars);
  if (random() >= shift.large) return [first];
  if (random() >= shift.mixed) return [first, first];
  return [first, pickOne(random, jars.filter((d) => d !== first))];
}

export function makeCustomer(random, shift, { id, relaxed, looksInUse }) {
  const looks = Array.from({ length: CUSTOMER_LOOKS }, (_, i) => i).filter((l) => !looksInUse.includes(l));
  const spread = 1 + (random() * 2 - 1) * PATIENCE_SPREAD;
  const patience = shift.patience * spread * (relaxed ? RELAXED_PATIENCE : 1);
  return { id, look: pickOne(random, looks), order: makeOrder(random, shift), patience, maxPatience: patience };
}

// Seconds until the next customer takes an empty place at the window.
export function nextGap(random, shift, secondsLeft) {
  const gap = shift.gap * (0.7 + random() * 0.6);
  const rush = shift.rushes.some(([from, to]) => secondsLeft <= from && secondsLeft > to);
  return rush ? gap * 0.35 : gap;
}
