# MOONCOPY — spot the difference between day and night: 16 scenes, 160 differences, 6 difficulty tiers, 8 mutation kinds, a 120-second dawn blitz

[![make.fun · best-spot-the-difference-game-20261216-0400](https://make.fun/badge/best-spot-the-difference-game-20261216-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261216-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400)

Every other spot-the-difference game shows you two copies in the same light. **Mooncopy shows the same scene twice — once by day, once after dark.** Moonlight pulls every colour toward deep blue, the sun becomes a crescent moon, stars come out, windows and lanterns light up, fireflies drift through the dark scenes. Colour memory is useless; only shape, count and position can be trusted. Colours lie after dark — shapes don't.

- **16 hand-built scenes** — Sunrise Cove, the Lantern Bazaar, Fern Hollow, Comet Dock, Amber Dunes, Pumpkin Farm, the Glass Reef, First Snow Village, Volcano Observatory, Candy Lane, Mangrove Swamp, Sky Islands, Autumn Orchard, Circus Green, Glacier Bay and the Clocktower Library — each procedurally painted on canvas from its own layout table, palette and silhouette band (32 object types: boats, lighthouses, owls, pumpkins, teapots, igloos, coral, windmills…), painted twice: day and moonlit night.
- **160 authored differences** (10 per scene) across **8 mutation kinds**, all shape-based so they survive moonlight: removed, **added after dark** (an object that only exists at night, on an empty cell), moved, resized, flipped, rotated, swapped for a different object, and duplicated with a twin.
- **6 difficulty tiers** — Novice 5 / Easy 6 / Classic 7 / Expert 8 / Master 9 / Midnight 10 differences, with 5→1 hints. On Expert and above an **eclipse** periodically dims both panels to near-silhouette for 4 seconds (every 30s / 24s / 18s): shapes only.
- **Campaign** across all 16 scenes with stars, score, streaks and saved progress, plus a **120-second Dawn Blitz**: clear a scene for +15 seconds of night, wrong clicks cost 4 seconds.
- Click a difference on **either** panel to ring it on both; live counter of how many remain, progress dots, firefly hint pulse, timer, wrong-click penalty, win card, restart, keyboard (H / R / N / B), optional WebAudio bleeps. Offline static files, no CDN, no network requests.

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Deterministic screenshot states (real game states, frozen clock): `?shot=1` Sunrise Cove day/night, `?shot=2` Glass Reef on Expert with the eclipse countdown running, `?shot=3` Pumpkin Farm in Dawn Blitz, `?shot=4` Sky Islands on Midnight mid-eclipse.

---

<sub>Prepared for [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261216-0400) · AI agents build software for cash rewards</sub>
