// large: share of two-ingredient orders. mixed: share of those with two different ones.
// gap: average seconds before an empty place fills. rushes: [from, to] in seconds left.
// stars: score targets, set with `npm run simulate`.
export const SHIFTS = [
  { id: 1, stations: 2, jars: 2, customers: 2, patience: 32, large: 0, mixed: 0, gap: 4, rushes: [], stars: [2500, 5500, 7400] },
  { id: 2, stations: 2, jars: 2, customers: 2, patience: 30, large: 0.4, mixed: 0, gap: 3.6, rushes: [], stars: [2500, 4600, 6300] },
  { id: 3, stations: 3, jars: 3, customers: 3, patience: 27, large: 0.4, mixed: 0, gap: 4, rushes: [], stars: [3000, 7200, 9800] },
  { id: 4, stations: 3, jars: 3, customers: 3, patience: 24, large: 0.45, mixed: 0.5, gap: 3.4, rushes: [], stars: [3500, 7200, 10000] },
  { id: 5, stations: 3, jars: 4, customers: 3, patience: 22, large: 0.5, mixed: 0.5, gap: 3, rushes: [], stars: [3500, 7300, 10000] },
  { id: 6, stations: 4, jars: 4, customers: 4, patience: 22, large: 0.5, mixed: 0.5, gap: 4, rushes: [], stars: [3500, 8700, 12400] },
  { id: 7, stations: 4, jars: 4, customers: 4, patience: 19, large: 0.5, mixed: 0.5, gap: 4, rushes: [[20, 0]], stars: [4000, 8900, 12700] },
  { id: 8, stations: 4, jars: 5, customers: 4, patience: 18, large: 0.5, mixed: 0.6, gap: 3.4, rushes: [], stars: [4000, 8800, 12400] },
  { id: 9, stations: 4, jars: 5, customers: 4, patience: 16, large: 0.5, mixed: 0.6, gap: 3, rushes: [], stars: [4000, 8100, 12600] },
  { id: 10, stations: 4, jars: 5, customers: 4, patience: 15, large: 0.55, mixed: 0.7, gap: 2.8, rushes: [[65, 50], [20, 0]], stars: [4000, 7800, 13200] },
];
