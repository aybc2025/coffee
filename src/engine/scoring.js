import { POINTS, POUR, RUN_MULTIPLIERS } from '../config/constants.js';

export const isPerfect = (fill) => fill >= POUR.perfectFrom && fill <= POUR.perfectTo;

export const multiplierFor = (run) => RUN_MULTIPLIERS.find(([from]) => run >= from)?.[1] ?? 1;

// `run` includes the customer being served now.
export function scoreServe({ fill, patienceShare, run }) {
  const base = POINTS.drink + (isPerfect(fill) ? POINTS.perfect : 0) + POINTS.tip * patienceShare;
  return Math.round(base * multiplierFor(run));
}

export const starsFor = (score, targets) => targets.filter((t) => score >= t).length;
