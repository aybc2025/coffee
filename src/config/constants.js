export const SHIFT_SECONDS = 90;
export const MAX_SCOOPS = 2;

// Seconds to reach 100% full, by number of ingredients.
export const FILL_SECONDS = { 1: 5, 2: 8 };
// Fill levels, as a share of a full cup.
export const POUR = { ready: 0.85, perfectFrom: 0.94, perfectTo: 1.04, overflow: 1.15 };

export const POINTS = { drink: 100, perfect: 50, tip: 50 };
// Longest run first.
export const RUN_MULTIPLIERS = [[9, 3], [6, 2], [3, 1.5]];

// Below this share of patience a customer is visibly annoyed.
export const LATE_AT = 0.3;
export const RELAXED_PATIENCE = 1.5;
// No two customers wait exactly as long as each other.
export const PATIENCE_SPREAD = 0.12;

export const STORAGE_KEY = 'coffee:v1';
export const BASE = '/coffee/';
