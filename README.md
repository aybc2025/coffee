# משמרת בוקר (Morning Shift)

A coffee kiosk game for phones. Orders hang on a rail. Fill the right cups, start the pours, and serve each one the moment it is ready, before the two minutes run out. There are twelve levels, and from level 5 the orders and the machine are in separate rooms. Hebrew first, with English in settings. It installs to the home screen and works offline. There are no accounts and no server, and scores stay on the device.

Play: https://aybc2025.github.io/coffee/

## Commands

| Command | What it does |
|---|---|
| `npm install` | Installs packages and turns on the commit checks |
| `npm run dev` | Runs the game locally at `/coffee/` |
| `npm test` | Tests the rules and the balance of every level |
| `npm run simulate` | Plays each level 200 times at three skill levels, for tuning |
| `npm run build` | Builds the site into `dist/` |

## Where things are

- `src/engine/` holds the rules. It has no screen, sound or browser code, so it can be tested and simulated alone. It describes the latest thing that happened in `event`, and the screen and sounds react to that.
- `src/config/` holds levels, drinks and tuning numbers.
- `src/screens/`, `src/components/` and `src/art/` hold what you see. All art is drawn in code.
- `src/hooks/` holds the game clock, progress, settings, sound and navigation.
- `src/i18n/` holds every word, in `he.js` and `en.js`.
- `scripts/player.js` is the simulated player.

## Decisions to keep

- **Order targets come from simulation.** After changing pour times, points or level sizes, run `npm run simulate` and update `orders` in `src/config/levels.js`. The tests fail if a level becomes impossible or far too easy.
- **Rooms keep their sides.** Tickets are on the left and the machine on the right in both languages, so only the words follow the reading direction.
- **Green means "ready to serve", blue "can pour", red "throw away".** Each state also has its own icon, so colour is never the only signal.
- **Pours start with a real recording** of an espresso machine (`src/audio/recordings/SOURCE.md`), because fully synthetic versions did not sound like one. The other sounds and the music are made in code.
- **Progress from the first version carries over.** `src/hooks/storage.js` reads the old `coffee:v1` key once and never changes it.
- **Updates wait.** The new version banner never appears during a level.

## Installing

On Android use Chrome's menu, then **Install app**. On iPhone use Share, then **Add to Home Screen**.

Every project under `aybc2025.github.io` shares one browser origin, so this app keeps to its own names: storage key `coffee:v2`, cache prefix `coffee`, scope `/coffee/`. The manifest `id` is `/coffee/app`, different from the start URL on purpose. If a phone says the app is already installed when it isn't, change that `id`, remove the old shortcut and install again.

## Publishing

Each push to `main` is tested, built and published by GitHub Actions. This needs Settings, Pages, Source set to **GitHub Actions** once.

Icons come from `python3 icon-design/make_icons.py` (needs Pillow).
