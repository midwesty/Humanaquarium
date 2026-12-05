# Humanaquarium test harness

This folder lives in the repo so it can't get lost. `index.html` is the only source of the game; the tests read it directly.

## Run everything before a release

```
sh tests/run_all.sh index.html previous_version.html
```

This runs three checks:

1. **smoke.js** (about 3 minutes)
   - Plays a normal town and a gritty town for two game years.
   - Checks every game week for broken data: money that isn't a number, missing homes or partners, a partner under 18, and so on.
   - Saves and reloads both towns.
   - Loads every save in `fixtures/` and keeps them running.
   - Prints how long one game week takes to simulate.
2. **browser.py** (about 2 minutes, needs Playwright)
   - Opens the real page at phone size and desktop size.
   - Starts a town, then visits every major screen and every map view, plus Watch and TV mode.
   - Fails on any page error. Screenshots are saved so a person can look them over.
3. **compare.js** (old vs new)
   - Runs the same towns, from the same seeds, in both versions.
   - Reports whether the two towns came out identical, and a table of vital signs (population, jobs, couples, births, deaths, weddings, crimes, mood, money, businesses, pets) with anything that moved more than 25% flagged.

## The rules that protect the gameplay

- **A UI-only build must produce identical fingerprints.** Same seed in, same town out.
- **A gameplay build's new systems each get an on/off switch.** With every new switch off, the fingerprint must match the previous version exactly. With the switches on, the vital-signs table is the review: drift is expected where the new feature acts (more weddings, kids at daycare). Big drift anywhere else is a bug until proven otherwise.
- **Every release adds a save fixture.** Save a one-year town from the new version into `fixtures/` (gzipped), so future versions are tested against it.
- **The town's dice must stay in the town's order.** A feature that is switched off must not roll `rand()`. Use the town's `rand()` for anything that changes the town. Use `Math.random()` only for display.

## Switch-off test for v0.22

```
node tests/compare.js v0.21.html index.html 28 3,7,11 "S.cfg.life22={weddings:false,childcare:false}"
```

This must print `fingerprints identical on 3 of 3 seeds`. The v0.21 baseline used here includes the one-line crash fix from v0.22 (see the v0.22 notes), because unpatched v0.21 crashes on some seeds.

## Switch-off test for v0.23

```
node tests/compare.js v0.22.html index.html 28 3,7,11 "S.cfg.life23={trips:false,camping:false,pets:false}"
```

## Files

| File | What it does |
|---|---|
| `lib.js` | Loads the simulation half of any `index.html` into its own sandbox. Provides fingerprint and vital-signs helpers. |
| `smoke.js` | The two-year run, invariant checks, save/load, fixtures, and speed. |
| `browser.py` | The screen-by-screen check in a real browser. |
| `compare.js` | Old vs new, same seeds. |
| `run_all.sh` | Runs all three. |
| `fixtures/` | Old saves that must keep loading. |
| `diffstate.js` | Shows exactly where two same-seed towns differ, when compare.js says they shouldn't. |
| `feature22.js` | v0.22 check: weddings and childcare happen at sensible rates. |
| `feature23.js` | v0.23 check: trips, camping, the dog park, sitters, lost pets and pet numbers. |
| `builds/` | The source and patch for each build since v0.22 (`patchNN.py OLD.html NEW.html`), so any version can be rebuilt. |

Baseline at v0.21:
- **Speed:** a 230-person town runs 7 game days in about 7 seconds.
- **After two game years:** about 310–330 people, 16 weddings a year, and 50–90 pets.
