# Humanaquarium: project notes

Read this first. Months can pass between sessions, and these notes are the memory of the project.

## What this is

Humanaquarium is a people simulator of a small modern Midwest town called Sprungfeld, with about 200–400 named people across generations. You watch them, follow favorites, and meddle with god powers. The tone is a bit darker than The Sims but keeps the absurd fun.

The owner is Mat (BOPware). He's not a coder: Claude is the lead developer. He tests on iPhone Safari and desktop Chrome, often playing side by side with his partner, each in their own town.

**Current version: v0.22** (see `const VERSION` in `index.html`).

## How the project is laid out

- `index.html` is the whole game: vanilla HTML/CSS/JS in a single file, with no build step. GitHub Pages serves it straight from `main`, so **a push to main is live for players.**
- `data/` holds Mat's CSVs (job roles, activities). Merge from them additively.
- `tests/` holds the test harness. Read `tests/README.md`.
- `tests/builds/` holds each build's source files and its `patchNN.py`. A patch turns the previous `index.html` into the next one with exact text replacements, so any version can be rebuilt.
- The JS inside `index.html` has a simulation half and a UI half, split at the marker `/* ==== UI ====`. The tests load only the simulation half in Node. Later function definitions override earlier ones, and new versions wrap existing functions rather than editing them.

## How a build is made and shipped

1. Scope it with Mat in chat first. He decides gameplay questions.
2. Write `tests/builds/simNN.js`, `uiNN.js` and `patchNN.py`, then build: `python3 tests/builds/patchNN.py index.html new.html`.
3. Every new system gets a **per-town on/off switch** (stored in `S.cfg.lifeNN` or similar), on by default.
4. Run the tests:
   - `node tests/smoke.js new.html`
   - `python3 tests/browser.py new.html`
   - `node tests/compare.js old.html new.html 28 3,7,11 "<switches off>"`. This **must** say "fingerprints identical" when the new switches are off.
   - The feature test for the build, plus `compare.js` with the switches on. Read the vital-signs drift.
5. Add a one-year save from the new version to `tests/fixtures/` (gzipped).
6. Commit with the version in the message (`v0.23: …`) and push to main. Tags can't be pushed from Claude's environment, so the commit messages are the version history.
7. If a release breaks, revert to the previous commit and push.

## Mat's standing rules (never break these)

- **Protect the current gameplay.** He considers this possibly the best game they've built. New features must not change how the existing town plays unless that's the point of the feature and he agreed. With a feature's switch off, the town must play exactly as before.
- **Romance, dating, moving in, marriage and sex are adults (18+) only**, including god powers. Murder victims are adults only. Teens 13+ can commit petty crimes only.
- **Merge his data additively.** Never replace or change existing entries.
- **Every blocked action tells the player why.**
- **Full accessibility for people with any disability:** labels on controls, never color alone, keyboard support, readable text.
- **Keep the screen uncluttered.** New features live inside existing menus. Watch and TV mode share one button.
- **Scoping and discussion happen in chat, not in files.** Keep stored files to a minimum.
- The town's dice must stay in order: code behind a switch that's off must never call `rand()`. Use `Math.random()` only for things that are display-only.

## Roadmap

**Done:**
- v0.1–v0.21: the town, people, jobs, money, crime, prison, outfits, the books, map views, Stories (Brewing and Storylines), TV mode, the cast strip.
- v0.22: weddings people attend, and childcare (including child services).

**Next:**
1. **v0.23:**
   - trips out of town (off-map, with postcards; the empty house shows on the map; the cast strip shows what they're doing on vacation), camping, honeymoons
   - pets out in the world (dog park, owners meeting through their dogs)
   - pet sitters and boarding
   - owner-scheduled vet, grooming and training visits
   - pet personalities (lost pets, bites, thieves)
   - pets in the cast strip
   - fix the pet population decline
2. **v0.24: farm life.** Seasons, farmhouses (OK to add to existing saves if it can't corrupt them), harvest hiring, weather-driven harvests, pumpkin patch, hayrides, the corn maze, county fair ribbons, livestock.
3. **Payoffs:**
   - "You started this" tags, a "while you were away" recap, the yearbook, optional challenges
   - **Re-ask Mat these three questions first:** trophies only, or in-game perks too? How often should recaps happen? Which yearbook awards does he want?
4. **Sharing:** story cards, family tree, relationship web, "send my person to your town", a starter cast.

**Backlog:**
- business money balance (most businesses earn six figures a week; this is the only gameplay-changing item, so do it last and only if Mat wants it)
- realism slider
- Builder (a no-code data editor)
- CityForge / real maps
- choosing where new neighborhoods go
- beyond the web

**Spinoff:** a generation-ship game on this engine has its own chat. It starts after this roadmap is finished.
