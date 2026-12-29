import { useCallback, useState } from 'react';
import { LEVELS } from '../config/levels.js';
import { loadStore, writeStore } from './storage.js';

function load() {
  const { best = {}, cleared } = loadStore();
  const scores = LEVELS.map(({ id }) => [id, best?.[id]]).filter(([, score]) => Number.isFinite(score));
  return {
    best: Object.fromEntries(scores),
    cleared: Number.isInteger(cleared) ? Math.min(Math.max(cleared, 0), LEVELS.length) : 0,
  };
}

export function useProgress() {
  const [progress, setProgress] = useState(load);

  // Returns true when this score beats the saved one.
  const record = useCallback((id, score, passed) => {
    const isBest = score > (progress.best[id] ?? 0);
    const next = {
      best: isBest ? { ...progress.best, [id]: score } : progress.best,
      cleared: passed ? Math.max(progress.cleared, id) : progress.cleared,
    };
    setProgress(next);
    writeStore(next);
    return isBest;
  }, [progress]);

  const { best, cleared } = progress;
  return { best, cleared, record, nextId: Math.min(cleared + 1, LEVELS.length) };
}
