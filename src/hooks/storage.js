import { STORAGE_KEY } from '../config/constants.js';

// Storage can be full, blocked or hand-edited. The game plays on without it.
export function readStore() {
  try {
    const value = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return value && typeof value === 'object' ? value : {};
  } catch {
    return {};
  }
}

export function writeStore(patch) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readStore(), ...patch }));
  } catch {
    // Nothing to do: progress lasts until the app closes.
  }
}
