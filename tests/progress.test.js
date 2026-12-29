import { beforeEach, expect, it, vi } from 'vitest';
import { loadStore } from '../src/hooks/storage.js';

let saved;
beforeEach(() => {
  saved = {};
  vi.stubGlobal('localStorage', { getItem: (k) => saved[k] ?? null, setItem: (k, v) => { saved[k] = v; } });
});

it('carries unlocked levels and settings over from the first version', () => {
  saved['coffee:v1'] = JSON.stringify({ best: { 1: { stars: 2 }, 2: { stars: 1 }, 3: { stars: 0 } }, settings: { lang: 'en' }, seenHowTo: true });
  expect(loadStore()).toEqual({ settings: { lang: 'en' }, cleared: 2 });
});

it('prefers the current save, and survives a broken one', () => {
  saved['coffee:v2'] = JSON.stringify({ cleared: 4 });
  saved['coffee:v1'] = JSON.stringify({ best: { 1: { stars: 3 } } });
  expect(loadStore()).toEqual({ cleared: 4 });
  saved = { 'coffee:v2': '{oops', 'coffee:v1': '7' };
  expect(loadStore()).toEqual({});
});
