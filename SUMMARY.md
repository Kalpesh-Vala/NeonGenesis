# Neon Genesis 2.0 · Release report

## What changed

The 1.0 campaign, survival mode, world streaming, six regions, technology, settlement grid, raids and story remain playable. Steel Reserve now credits metal actually collected from deposits, wrecks, drops, supply pods and caches. Storage overflow, production and contract rewards do not add credit.

The expansion adds six operators with live customization and 24 active skills, 20 weapon profiles, attachments, ammunition, executions, charged attacks, deployable mines, mastery and equipment wear. The five chassis have different handling, hulls, weapons, fuel and cargo capacities. Four factions simulate territory, production, agreements, research, patrols, merchants and changing prices. Three expeditions add the Leviathan, Architect and Void Reaper. Rail links, procedural terminals, logs, map tracking and reputation connect exploration to the economy.

Local play now has multiple characters, migration, JSON backups, graphics presets, adjustable render scale, keyboard swaps, accessibility controls and three volume channels. The Canvas renderer retains the cached world floors, adds a salvage atlas, articulated pilots and vehicles, directional shadows, lighting, fog, reflections, impact warnings and boss introductions. Web Audio synthesizes exploration, combat and boss music plus positional explosions and equipment sounds.

Duel, Team Deathmatch, Battle Royale and Haven defense run on a shared simulation. The online server owns the match. Practice reuses the rules locally. Guest records, XP, rankings and match history use SQLite. The multiplayer service uses WebSockets with input validation, heartbeats, rate limits, periodic full snapshots, reconnects and a three-second countdown. Campaign equipment is separate from standardized arena loadouts.

## Architecture and preservation

The 1.0 workspace and tag remain unchanged. Development started from 5c8d02b on a separate feature branch. Rebuilding the baseline reproduced game.js byte for byte and all 15 baseline tests passed. The original code used one browser save, global commander state and pairwise enemy checks. The expansion retains the existing 60 Hz game and implements the server-authoritative 25 Hz match separately. Canvas stays compatible with the single-file build. Spatial bins cover large battles and the arena uses a precomputed graph around cover.

| Area | Main files |
| --- | --- |
| World, progression and combat | src/game.js, world.js, economy.js, combat.js, data.js |
| Operator, vehicles, factions, trade, encounters | src/operators.js, vehicles.js, frontier.js |
| Saves, input and panels | src/saves.js, main.js, ui.js, expansion-ui.js, style.css |
| Graphics and audio | src/render.js, sprites.js, audio.js, assets/ |
| Match rules and browser networking | src/arena.js, multiplayer.js |
| Self-hosting | online.js, server/rooms.js, server/profiles.js, server/static.js |
| Builds | build.js, pack.js, game.js, NeonGenesis.html |

## Verified results

All 37 Node tests passed after a clean dependency installation and a rebuild with cached esbuild 0.27.7. The suite runs the full Commander campaign and ten minutes of Explorer Survival on both state versions. It also exercises all six classes and 20 weapon profiles, the five chassis, 600 faction turns, station activation, three boss encounters, save copies, invalid data and transaction replay. Packaged DOM tests run the expanded character menus, export a JSON blob, import it into a fresh slot with a simulated file picker, verify the previous slot stays unchanged and launch all practice modes. Separate WebSocket clients and two isolated copies of the shipped JS play a duel with simulated delayed and dropped updates. Other checks cover readiness, reconnects, invalid inputs, rate limiting, co-op, SQLite reopen and static file serving.

Tests caught and fixed several issues including duplicated Battle Royale loot, invalid loot drawing coordinates, co-op spawns and movement through cover, repeated tie rounds, negative final health and friendly drones hitting a hijacked machine. Selected campaign and expedition draw calls were replayed through Cairo for visual review. Audio scheduling used a mock context.

### Performance

Node 24.21.0, Linux x64, Intel Core 3 100U. The seeded test holds the pilot stationary and immune while mixed raid enemies remain active. Each run warms up for 60 steps and measures 360 more at a fixed simulated 60 Hz. Values are elapsed CPU-side simulation time per step from one run.

| Active enemies | Mean ms | 95th percentile ms | Maximum ms |
| ---: | ---: | ---: | ---: |
| 100 | 0.546 | 1.139 | 4.120 |
| 250 | 1.374 | 2.015 | 9.291 |
| 500 | 3.449 | 4.478 | 6.142 |

This excludes browser drawing, GPU work, DOM, audio and networking. Displayed FPS and the 60 FPS target remain unverified. Run `npm run bench` to repeat.

## Limitations and next verification

- TCP listen returned EPERM. No browser executable or Playwright installation was available. WebSocket tests use real frames over duplex streams with the HTTP upgrade bypassed. Real browser handshakes, cross-device sessions, fullscreen, displayed layout at the three target sizes, file picker downloads, reload persistence and audible playback are unverified.
- Run the optional Playwright instructions in README.md, then test a real LAN match with different devices, reconnect during a round, inspect the 1280×720 HUD and check frame pacing under load with F3. Profile and tune before exposing a server publicly.
- Expeditions share world coordinates and use bounded combat zones. Faction leaders and squads use local rules. Territory battles away from the player are resolved in strategic turns. Vehicles carry metal. Online exchanges cover co-op metal transfers and deposits. The co-op settlement is a wave-defense arena with a core and turrets. The full campaign is single-player.
- The operator panel has four independent ranked skill paths. Rebinding covers letter controls. Tooltips retain the default letters. Directional sound currently applies to nearby explosions. Settings, progress and guest tokens are specific to the browser origin. A quota failure can prevent saving. Saves omit live projectiles, particles and camera state.
- Rooms are memory-resident and require one server process. Server persistence covers guests and completed matches. Players use bearer tokens without account recovery. The current release has no public-host load certification, distributed matchmaking or mid-match recovery after a process restart.

Launch instructions are in [README.md](README.md). The requirement ledger records the distinction between implementation, automated verification and blocked browser checks.
