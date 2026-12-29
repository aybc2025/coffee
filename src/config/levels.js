// large: share of two-ingredient orders. mixed: share of those with two different ingredients.
// rooms: 2 puts the tickets and the machine in separate rooms.
// orders: how many to serve, set with `npm run simulate`.
export const LEVELS = [
  { id: 1, stations: 2, jars: 2, tickets: 2, rooms: 1, large: 0, mixed: 0, orders: 10 },
  { id: 2, stations: 3, jars: 2, tickets: 3, rooms: 1, large: 0.3, mixed: 0, orders: 14 },
  { id: 3, stations: 4, jars: 2, tickets: 4, rooms: 1, large: 0.5, mixed: 0, orders: 18 },
  { id: 4, stations: 4, jars: 3, tickets: 4, rooms: 1, large: 0.5, mixed: 0, orders: 20 },
  { id: 5, stations: 4, jars: 3, tickets: 4, rooms: 2, large: 0.5, mixed: 0, orders: 22 },
  { id: 6, stations: 6, jars: 4, tickets: 6, rooms: 2, large: 0.4, mixed: 0, orders: 28 },
  { id: 7, stations: 6, jars: 4, tickets: 6, rooms: 2, large: 0.4, mixed: 0, orders: 29 },
  { id: 8, stations: 6, jars: 5, tickets: 6, rooms: 2, large: 0.4, mixed: 0.3, orders: 30 },
  { id: 9, stations: 6, jars: 5, tickets: 6, rooms: 2, large: 0.4, mixed: 0.5, orders: 31 },
  { id: 10, stations: 8, jars: 5, tickets: 8, rooms: 2, large: 0.4, mixed: 0.3, orders: 33 },
  { id: 11, stations: 8, jars: 5, tickets: 8, rooms: 2, large: 0.4, mixed: 0.5, orders: 36 },
  { id: 12, stations: 8, jars: 5, tickets: 8, rooms: 2, large: 0.4, mixed: 0.6, orders: 40 },
];
export const levelById = (id) => LEVELS.find((level) => level.id === id);
