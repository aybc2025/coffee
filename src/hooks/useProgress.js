import { useCallback, useState } from 'react';
import { SHIFTS } from '../config/shifts.js';
import { readStore, writeStore } from './storage.js';

function load() {
  const saved = readStore().best ?? {};
  const valid = SHIFTS.map(({ id }) => [id, saved[id]]).filter(
    ([, b]) => Number.isFinite(b?.score) && [0, 1, 2, 3].includes(b?.stars),
  );
  return Object.fromEntries(valid);
}

export function useProgress() {
  const [best, setBest] = useState(load);

  // Returns true when this score beats the saved one.
  const record = useCallback((id, score, stars) => {
    if (score <= (best[id]?.score ?? 0)) return false;
    const next = { ...best, [id]: { score, stars } };
    setBest(next);
    writeStore({ best: next });
    return true;
  }, [best]);

  const isOpen = (id) => id === 1 || (best[id - 1]?.stars ?? 0) > 0;
  const openIds = SHIFTS.filter((s) => isOpen(s.id)).map((s) => s.id);
  const nextId = openIds.find((id) => !best[id]?.stars) ?? openIds.at(-1);
  return { best, record, isOpen, nextId };
}
