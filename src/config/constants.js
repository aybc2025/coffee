export const LEVEL_SECONDS = 120;
export const RELAXED_SECONDS = 180;
export const MAX_SCOOPS = 2;

// Seconds from pressing the knob to a full cup, by number of ingredients.
export const POUR_SECONDS = { 1: 9, 2: 16.5 };
// How long a full cup waits before it overflows, and how much of that still earns full points.
export const SERVE_WINDOW = 2;
export const FULL_POINTS_FOR = 1;

export const POINTS = { best: 1000, least: 900, perSecondLeft: 20 };

// How long the served or discarded cup stays in view before a new one replaces it.
export const SERVED_SECONDS = 1;
export const DISCARDED_SECONDS = 0.8;

// Seconds between the first tickets, and before a taken ticket is replaced.
export const FIRST_TICKETS_EVERY = 0.7;
export const NEXT_TICKET_AFTER = 0.8;

export const STORAGE_KEY = 'coffee:v2';
export const OLD_STORAGE_KEY = 'coffee:v1';
export const BASE = '/coffee/';
