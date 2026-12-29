# משמרת בוקר (Morning Shift)

A coffee kiosk game for phones. Customers walk up with an order and limited patience. Fill the right cup, stop the pour in time, and serve them before they leave. Hebrew first, with English in settings. It installs to the home screen and works offline. There are no accounts and no server, and scores stay on the device.

Play: https://aybc2025.github.io/coffee/

## Commands

| Command | What it does |
|---|---|
| `npm install` | Installs packages and turns on the commit checks |
| `npm run dev` | Runs the game locally at `/coffee/` |
| `npm test` | Tests the rules and the balance of every shift |
| `npm run simulate` | Plays each shift 200 times at three skill levels, for tuning |
| `npm run build` | Builds the site into `dist/` |

## Where things are

- `src/engine/` holds the rules. It has no screen, sound or browser code, so it can be tested and simulated alone. It describes the latest thing that happened in `event`, and the screen and sounds react to that.
- `src/config/` holds shifts, drinks and tuning numbers.
- `src/screens/`, `src/components/` and `src/art/` hold what you see. All art is drawn in code.
- `src/hooks/` holds the game clock, progress, settings, sound and navigation.
- `src/i18n/` holds every word, in `he.js` and `en.js`.
- `scripts/player.js` is the simulated player.

## Decisions to keep

- **Star targets come from simulation.** After changing patience, pour times or points, run `npm run simulate` and update `stars` in `src/config/shifts.js`. The tests fail if a shift becomes too hard to pass or three stars become too easy.
- **Relaxed pace never caps stars.** It lengthens patience and nothing else.
- **Green means "ready to serve" and red means "late or lost".** Knob states also have their own icons, so colour is never the only signal.
- **The machine sound is a real recording.** Each station plays a public domain recording of an espresso machine, from switch-on to switch-off (`src/audio/recordings/SOURCE.md`). Fully synthetic versions did not sound like a coffee machine. The bell, cup and knock sounds are made in code.
- **Updates wait.** The new version banner never appears during a shift.

## Installing

On Android use Chrome's menu, then **Install app**. On iPhone use Share, then **Add to Home Screen**.

Every project under `aybc2025.github.io` shares one browser origin, so this app keeps to its own names: storage key `coffee:v1`, cache prefix `coffee`, scope `/coffee/`. The manifest `id` is `/coffee/app`, different from the start URL on purpose. If a phone says the app is already installed when it isn't, change that `id`, remove the old shortcut and install again.

## Publishing

Each push to `main` is tested, built and published by GitHub Actions. This needs Settings, Pages, Source set to **GitHub Actions** once.

Icons come from `python3 icon-design/make_icons.py` (needs Pillow).
