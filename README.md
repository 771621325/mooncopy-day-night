# MOONCOPY — the same place at noon and after dark: 24 scenes, 240 differences, 6 tiers, 8 ways to change overnight, eclipse blackouts, a 120-second dawn blitz
[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/771621325/mooncopy-day-night/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261216-0400/771621325/mooncopy-day-night/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Every spot-the-difference game shows you the same picture twice. MOONCOPY shows you the same *place* twice: once at noon, once after dark. Night is not a filter you can see through — the sun becomes a crescent moon, the sky fills with stars, windows and lanterns light up, fireflies come out, and every colour slides toward moonlight blue. Colour memory is useless. The only things that can betray a difference are shape, count and position.

## How it plays

- The left panel is day, the right panel is night. Click a difference on either panel and it is ringed in green on both.
- A remaining counter, progress pips, a timer, a score readout and a combo meter (back-to-back finds pay a growing bonus; a wrong click breaks the combo and costs time) sit in the frame.
- Six difficulty tiers — Novice, Easy, Classic, Expert, Master, Midnight — ask for 5 to 10 differences and allow 5 down to 1 hints (golden pulse ring, key `H`).
- From Expert up, an eclipse periodically dims both panels to near-silhouette for four seconds, more often on higher tiers.
- Campaign mode walks all 24 scenes with stars and progress dots. Dawn Blitz gives you 120 seconds: clear a scene for +15 seconds, lose 4 seconds per wrong click.
- Keys: `H` hint, `R` restart, `N` next scene, `B` Dawn Blitz, `1`–`6` difficulty tier. Optional WebAudio bleeps, mutable in the HUD.

## The 240 differences

Each of the 24 scenes — Sunrise Cove, Lantern Bazaar, Fern Hollow, Comet Dock, Amber Dunes, Pumpkin Farm, Glass Reef, First Snow Village, Volcano Observatory, Candy Lane, Mangrove Swamp, Sky Islands, Autumn Orchard, Circus Green, Glacier Bay, Clocktower Library, Aurora Harbor, Sakura Shrine, Desert Oasis, Mushroom Grotto, Toy Train Town, Penguin Carnival, Dragonfruit Market and Starfall Meadow — hides 10 authored differences across 8 mutation kinds: removed, added-after-dark (it only exists at night, on ground that is empty by day), moved, resized, flipped, rotated, swapped for a different prop, and duplicated as a twin. That is 240 differences, 432 hand-placed props and around three dozen prop types (boats, a lighthouse, owls, pumpkins, a teapot, an igloo, coral, a windmill, a ferris wheel, penguins…) drawn by hand in code.

Every scene is painted procedurally on canvas from its own layout data and palette, then dressed with a deterministic scenery layer seeded per scene — two strings of bunting pennants, a distant silhouette row, a winding path of flat stones, 110 ground-texture marks (tufts, pebbles, tiny flowers, sparkles), drifting motes and foreground foliage — painted identically by day and by night so the dressing can never fake a difference. No images, no external requests: one static `game/index.html` that runs offline.

## Run it

```sh
node serve.ts        # then open http://localhost:8080
```

Deterministic screenshot states, frozen clock and all, live at `?shot=1` (Circus Green, combo x3), `?shot=2` (Glass Reef on Expert, eclipse countdown), `?shot=3` (Pumpkin Farm in Dawn Blitz) and `?shot=4` (Penguin Carnival on Midnight). `node main.ts` stages `game/` and `screenshots/` into `MAKEFUN_OUTPUT_DIR` (or `/output`) and writes the make.fun `dossier.json`.
