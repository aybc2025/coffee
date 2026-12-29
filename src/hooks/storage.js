import { OLD_STORAGE_KEY, STORAGE_KEY } from '../config/constants.js';

function read(key) {
  const value = JSON.parse(localStorage.getItem(key));
  return value && typeof value === 'object' ? value : null;
}

// The first version had ten shifts with stars. A shift with a star counts as a cleared level.
function fromFirstVersion(old) {
  const done = Object.entries(old.best ?? {}).filter(([, b]) => b?.stars > 0).map(([id]) => Number(id));
  return { settings: old.settings ?? {}, cleared: Math.max(0, ...done) };
}

// Storage can be full, blocked or hand-edited. The game plays on without it.
export function loadStore() {
  try {
    const current = read(STORAGE_KEY);
    if (current) return current;
    const old = read(OLD_STORAGE_KEY);
    return old ? fromFirstVersion(old) : {};
  } catch {
    return {};
  }
}

export function writeStore(patch) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...loadStore(), ...patch }));
  } catch {
    // Nothing to do: progress lasts until the app closes.
  }
}
