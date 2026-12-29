import { DRINKS } from '../config/drinks.js';
import { pickOne } from './random.js';

export const drinkKey = (items) => [...items].sort().join('+');

export function makeOrder(random, level, id) {
  const jars = DRINKS.slice(0, level.jars);
  const first = pickOne(random, jars);
  if (random() >= level.large) return { id, items: [first] };
  if (random() >= level.mixed) return { id, items: [first, first] };
  return { id, items: [first, pickOne(random, jars.filter((d) => d !== first))] };
}
