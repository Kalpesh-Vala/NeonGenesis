# Neon Genesis 2.0 implementation ledger

The source is UPGRADE_V2.md. Phase numbers correspond to its headings.

| ID | Status | Evidence |
| --- | --- | --- |
| 00 | In Progress | Clean development worktree at 5c8d02b. v1.0.0 bundle verified. All 15 original tests passed on Node 24.21.0. Rebuilding produced identical game.js. Steel Reserve counts mining alone. |
| 01–03 | In Progress | Keep Canvas 2D and its deterministic floor cache. Add articulated avatars and equipment. |
| 04–05 | Not Started | Build one authoritative arena engine shared with local practice. |
| 06–13 | Not Started | Extend simulation, save, UI and sound modules. |
| 14–17 | In Progress | Browser and TCP listener unavailable. Node, ws and local esbuild available. |

The existing 60 Hz campaign depends on one global commander, object mixins, positional item tuples, one save slot, one DOM overlay and client-owned state. Reusing that state as network authority would couple multiplayer progress to the browser. Keep arena input and simulation independent. Enemy separation currently scans every pair and will need spatial bins. The original 120-enemy simulation took 317 ms for 360 steps without rendering.

00 Tested. Steel Reserve now counts accepted metal from enemy drops, wrecks, supplies, caches and deposits. Campaign and survival passed. 04–05 In Progress. WebSocket streams and shared match rules in server/, online.js and src/arena.js. First co-op test found two spawns behind cover, now excluded. UI integration next.

04–05 Implemented. Client integration in src/multiplayer.js and src/render.js. Node tests 20/20 passing, including entry into offline Duel and four multiplayer rule/stream tests. Real browser connections and LAN tests remain blocked.

02, 03, 06–12 In Progress. Simulation and DOM integration passing 27/27 tests. src/operators.js, saves.js, frontier.js, vehicles.js and expansion-ui.js extend the campaign and survival modes. All class skills, gear profiles, vehicle supply and damage, reputation, territory, rail travel and three expedition objectives exercised by tests/expansion.test.js. Fixed negative health on execution. Remaining work includes visual and audio integration, validation of expanded menus and larger stress loads.

01, 10, 13–16 Implemented with browser verification pending. 32 tests passed. Both game versions finish Commander and survive ten minutes on Explorer. Packaged twin DOM clients play a duel with delayed snapshots and one dropped update. Fixed nonfinite coordinates on Royale loot, duplicate countdown loot, unbounded tie rounds, stale inputs and resynchronization. Replayed the campaign and Deep Helix through Cairo for inspection. First 500-active simulation averaged 3.200 ms per tick. The Playwright suite cannot run here and the OS rejects TCP listen with EPERM.
