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
