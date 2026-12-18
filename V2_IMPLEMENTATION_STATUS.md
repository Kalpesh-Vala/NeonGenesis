# Neon Genesis 2.0 · Implementation ledger

The source references link to UPGRADE_V2.md. Each table inherits the source files, evidence and limits immediately above it. Tested means the covered behavior ran successfully within those limits. Implemented means code or documentation is present without an isolated assertion. Partially Implemented indicates a narrower feature or an incomplete verification target. Blocked indicates a test that could not run.

## Verification key

All 37 automated tests passed. P is tests/campaign.test.js, S is tests/systems.test.js, E is tests/expansion.test.js, U is tests/ui.test.js, N is tests/network.test.js and C is tests/clients.test.js. Bench is tests/benchmark.js. B is the unexecuted tests/browser.mjs Playwright suite. C uses two independent VM and DOM instances with real WebSocket frames on duplex streams. No browser FPS has been inferred. [Release report](SUMMARY.md) includes measured times, identified defects and exact follow-up checks.

## Milestones

- Baseline at 5c8d02b with 15 passing tests, verified release backup and identical rebuilt JS.
- 4362442 added the Steel Reserve fix, server authority, online and practice modes.
- ae982a8 added operator and world systems, character slots and menus.
- 82a3fb7 added visual, audio, co-op and recovery work.
- Final pass added arena navigation, cache and validation improvements, disk-backed SQLite and friendly targeting tests.

## 00 · Existing codebase analysis

Relevant files include prompt.md, README.md, SUMMARY.md, CHECKLIST.md, src/game.js, src/economy.js, src/combat.js and the Git worktree.

Baseline source review, bundle verification and byte comparison. P, S, E. Branch based on 5c8d02b. Stable checkout preserved. The audit found a single local slot, a client-owned commander and quadratic neighbor checks.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [00.01](UPGRADE_V2.md#L15) | Read the original game specification | Implemented | Reviewed |
| [00.02](UPGRADE_V2.md#L16) | Read SUMMARY.md, README.md and CHECKLIST.md | Implemented | Reviewed |
| [00.03](UPGRADE_V2.md#L17) | Inspect the entire existing source code | Implemented | Reviewed |
| [00.04](UPGRADE_V2.md#L18) | Understand the simulation, rendering, combat, economy, AI, audio, progression and save systems | Implemented | Reviewed |
| [00.05](UPGRADE_V2.md#L19) | Run all existing automated tests and establish a baseline | Tested | Pass within scope |
| [00.06](UPGRADE_V2.md#L20) | Inspect the existing Git status and preserve user changes | Tested | Pass within scope |
| [00.07](UPGRADE_V2.md#L21) | Identify architectural limitations and technical debt | Implemented | Reviewed |
| [00.08](UPGRADE_V2.md#L22) | Fix the known Steel Reserve contract inconsistency | Tested | Pass within scope |
| [00.09](UPGRADE_V2.md#L23) | Create a V2_IMPLEMENTATION_STATUS.md file | Implemented | Reviewed |
| [00.10](UPGRADE_V2.md#L25) | Preserve all existing working gameplay functionality | Tested | Pass within scope |
| [00.11](UPGRADE_V2.md#L27) | Do not rewrite the entire application unnecessarily | Implemented | Reviewed |

## 01 · Advanced graphics and rendering

Relevant files include src/render.js, src/sprites.js, src/main.js, src/combat.js, src/expansion-ui.js, style.css, assets/ and pack.js.

U, P and S exercise rendering calls and effects. Cairo replay of Haven and Deep Helix. B pending. Canvas 2D keeps cached floors and the one-file format. Lighting and volumetric fog are approximations. Visual quality, timing, fullscreen and scale need graphical QA.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [01.01](UPGRADE_V2.md#L31) | Transform the visual presentation into a premium cyberpunk gaming experience | Implemented | No isolated test |
| [01.02](UPGRADE_V2.md#L33) | Evaluate whether the existing Canvas 2D renderer should be enhanced or gradually migrated to WebGL, PixiJS or Three.js | Implemented | No isolated test |
| [01.03](UPGRADE_V2.md#L37) | High-quality animated character sprites or models | Implemented | No isolated test |
| [01.04](UPGRADE_V2.md#L38) | Eight-directional character movement animations | Implemented | No isolated test |
| [01.05](UPGRADE_V2.md#L39) | Idle, walking, running, attacking, dodging, reloading and death animations | Implemented | No isolated test |
| [01.06](UPGRADE_V2.md#L40) | Dynamic lighting and directional shadows | Implemented | No isolated test |
| [01.07](UPGRADE_V2.md#L41) | Weapon muzzle flashes | Implemented | No isolated test |
| [01.08](UPGRADE_V2.md#L42) | Neon reflections on wet surfaces | Implemented | No isolated test |
| [01.09](UPGRADE_V2.md#L43) | Advanced particle systems | Implemented | No isolated test |
| [01.10](UPGRADE_V2.md#L44) | Volumetric-style fog effects | Implemented | No isolated test |
| [01.11](UPGRADE_V2.md#L45) | Environmental destruction | Implemented | No isolated test |
| [01.12](UPGRADE_V2.md#L46) | Animated buildings and machines | Implemented | No isolated test |
| [01.13](UPGRADE_V2.md#L47) | Smooth camera movement and zoom | Implemented | No isolated test |
| [01.14](UPGRADE_V2.md#L48) | Cinematic boss introductions | Implemented | No isolated test |
| [01.15](UPGRADE_V2.md#L49) | Improved explosions and combat feedback | Implemented | No isolated test |
| [01.16](UPGRADE_V2.md#L50) | Multiple graphics quality presets | Implemented | No isolated test |
| [01.17](UPGRADE_V2.md#L51) | Fullscreen support | Implemented | No isolated test |
| [01.18](UPGRADE_V2.md#L52) | Resolution scaling | Implemented | No isolated test |
| [01.19](UPGRADE_V2.md#L54) | Avoid placeholder geometric graphics wherever practical | Implemented | No isolated test |
| [01.20](UPGRADE_V2.md#L56) | Create original procedural, vector or appropriately licensed visual assets | Implemented | No isolated test |
| [01.21](UPGRADE_V2.md#L58) | Maintain a functional standalone offline edition | Tested | Pass within scope |

## 02 · Character creation and customization

Relevant files include src/operators.js, src/expansion-ui.js, src/economy.js, src/combat.js, src/sprites.js and src/saves.js.

E checks 24 skill activations, class stats and saves. U changes appearance, trains and switches characters. Creation and equipment are local. Arena opponents use standardized gear. No visual pixel comparisons.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [02.01](UPGRADE_V2.md#L62) | Create a complete character creation interface before starting a new game | Tested | Pass within scope |
| [02.02](UPGRADE_V2.md#L66) | Character name | Tested | Pass within scope |
| [02.03](UPGRADE_V2.md#L67) | Body appearance | Implemented | No isolated test |
| [02.04](UPGRADE_V2.md#L68) | Face | Implemented | No isolated test |
| [02.05](UPGRADE_V2.md#L69) | Skin tone | Implemented | No isolated test |
| [02.06](UPGRADE_V2.md#L70) | Hairstyle and hair color | Tested | Pass within scope |
| [02.07](UPGRADE_V2.md#L71) | Eye color | Implemented | No isolated test |
| [02.08](UPGRADE_V2.md#L72) | Armor | Implemented | No isolated test |
| [02.09](UPGRADE_V2.md#L73) | Helmet | Tested | Pass within scope |
| [02.10](UPGRADE_V2.md#L74) | Outfit | Implemented | No isolated test |
| [02.11](UPGRADE_V2.md#L75) | Accessories | Implemented | No isolated test |
| [02.12](UPGRADE_V2.md#L76) | Character color theme | Implemented | No isolated test |
| [02.13](UPGRADE_V2.md#L78) | Provide a live animated character preview | Implemented | No isolated test |
| [02.14](UPGRADE_V2.md#L82) | Titan · Heavy assault and defensive abilities | Tested | Pass within scope |
| [02.15](UPGRADE_V2.md#L83) | Phantom · Stealth, teleportation and assassination | Tested | Pass within scope |
| [02.16](UPGRADE_V2.md#L84) | Netrunner · Hacking and drone specialization | Tested | Pass within scope |
| [02.17](UPGRADE_V2.md#L85) | Ranger · Long-range weapons and reconnaissance | Tested | Pass within scope |
| [02.18](UPGRADE_V2.md#L86) | Sentinel · Healing and team support | Tested | Pass within scope |
| [02.19](UPGRADE_V2.md#L87) | Reaper · High-damage plasma combat | Tested | Pass within scope |
| [02.20](UPGRADE_V2.md#L91) | Unique starting statistics | Tested | Pass within scope |
| [02.21](UPGRADE_V2.md#L92) | Unique visual appearance | Implemented | No isolated test |
| [02.22](UPGRADE_V2.md#L93) | Three active abilities | Tested | Pass within scope |
| [02.23](UPGRADE_V2.md#L94) | Two passive abilities | Implemented | No isolated test |
| [02.24](UPGRADE_V2.md#L95) | One ultimate ability | Tested | Pass within scope |
| [02.25](UPGRADE_V2.md#L96) | Ability cooldowns | Tested | Pass within scope |
| [02.26](UPGRADE_V2.md#L97) | A meaningful progression path | Tested | Pass within scope |
| [02.27](UPGRADE_V2.md#L98) | Distinct strengths and weaknesses | Implemented | No isolated test |
| [02.28](UPGRADE_V2.md#L100) | Character equipment changes must be reflected visually during gameplay | Implemented | No isolated test |
| [02.29](UPGRADE_V2.md#L102) | Persist character customization in save data | Tested | Pass within scope |

## 03 · Advanced combat and equipment

Relevant files include src/operators.js, src/combat.js, src/economy.js, src/arena.js, src/data.js and src/expansion-ui.js.

E covers all weapon profiles, deterministic rolls, ammo, cooldowns, mine, hijack and execution. S covers damage and collisions. Charged strikes, combos, directional reductions, attachments and friendly fire need dedicated balance tests. Damage is computed by the simulation. Friendly fire is a room option.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [03.01](UPGRADE_V2.md#L106) | Expand the existing combat system | Implemented | No isolated test |
| [03.02](UPGRADE_V2.md#L110) | At least 20 differentiated weapons | Tested | Pass within scope |
| [03.03](UPGRADE_V2.md#L111) | Multiple ammunition types | Tested | Pass within scope |
| [03.04](UPGRADE_V2.md#L112) | Weapon reload mechanics | Tested | Pass within scope |
| [03.05](UPGRADE_V2.md#L113) | Recoil and accuracy | Implemented | No isolated test |
| [03.06](UPGRADE_V2.md#L114) | Weapon attachments | Implemented | No isolated test |
| [03.07](UPGRADE_V2.md#L115) | Deployable traps | Tested | Pass within scope |
| [03.08](UPGRADE_V2.md#L116) | Charged attacks | Implemented | No isolated test |
| [03.09](UPGRADE_V2.md#L117) | Combo attacks | Implemented | No isolated test |
| [03.10](UPGRADE_V2.md#L118) | Executions with non-graphic animations | Tested | Pass within scope |
| [03.11](UPGRADE_V2.md#L119) | Directional shields | Implemented | No isolated test |
| [03.12](UPGRADE_V2.md#L120) | Destructible cover | Implemented | No isolated test |
| [03.13](UPGRADE_V2.md#L121) | Friendly-fire configuration | Implemented | No isolated test |
| [03.14](UPGRADE_V2.md#L122) | Class-specific abilities | Tested | Pass within scope |
| [03.15](UPGRADE_V2.md#L123) | Environmental damage interactions | Implemented | No isolated test |
| [03.16](UPGRADE_V2.md#L127) | Common | Implemented | No isolated test |
| [03.17](UPGRADE_V2.md#L128) | Uncommon | Implemented | No isolated test |
| [03.18](UPGRADE_V2.md#L129) | Rare | Implemented | No isolated test |
| [03.19](UPGRADE_V2.md#L130) | Epic | Implemented | No isolated test |
| [03.20](UPGRADE_V2.md#L131) | Legendary | Implemented | No isolated test |
| [03.21](UPGRADE_V2.md#L133) | Equipment must support randomized attributes, upgrades, durability and meaningful trade-offs | Implemented | No isolated test |
| [03.22](UPGRADE_V2.md#L135) | Ensure damage calculations and resource transactions are deterministic where required and covered by automated tests | Implemented | No isolated test |

## 04 · Real-time multiplayer networking

Relevant files include online.js, server/rooms.js, server/profiles.js, src/arena.js, src/multiplayer.js, src/render.js and README.md.

N and C exercise masked WebSocket frames, input validation, dropped updates and room state. In-memory transport bypassed HTTP upgrade. External latency, LAN, TLS and live reconnects need real devices. One host process owns the rooms.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [04.01](UPGRADE_V2.md#L139) | Introduce a separate online edition while preserving the existing offline edition | Implemented | No isolated test |
| [04.02](UPGRADE_V2.md#L141) | Use a suitable architecture based on TypeScript or JavaScript, Node.js and WebSockets | Implemented | No isolated test |
| [04.03](UPGRADE_V2.md#L143) | Socket.IO or a comparable networking library may be used | Implemented | No isolated test |
| [04.04](UPGRADE_V2.md#L145) | Implement a server-authoritative multiplayer architecture | Tested | Pass within scope |
| [04.05](UPGRADE_V2.md#L149) | Player connection management | Tested | Pass within scope |
| [04.06](UPGRADE_V2.md#L150) | Guest identities | Tested | Pass within scope |
| [04.07](UPGRADE_V2.md#L151) | Unique player identifiers | Tested | Pass within scope |
| [04.08](UPGRADE_V2.md#L152) | Private rooms | Tested | Pass within scope |
| [04.09](UPGRADE_V2.md#L153) | Room invitation codes | Tested | Pass within scope |
| [04.10](UPGRADE_V2.md#L154) | Public room discovery | Tested | Pass within scope |
| [04.11](UPGRADE_V2.md#L155) | Ready-state management | Tested | Pass within scope |
| [04.12](UPGRADE_V2.md#L156) | Match start synchronization | Tested | Pass within scope |
| [04.13](UPGRADE_V2.md#L157) | Real-time movement synchronization | Tested | Pass within scope |
| [04.14](UPGRADE_V2.md#L158) | Server-authoritative combat | Tested | Pass within scope |
| [04.15](UPGRADE_V2.md#L159) | Client-side prediction | Implemented | No isolated test |
| [04.16](UPGRADE_V2.md#L160) | Entity interpolation | Implemented | No isolated test |
| [04.17](UPGRADE_V2.md#L161) | Server reconciliation | Implemented | No isolated test |
| [04.18](UPGRADE_V2.md#L162) | Network latency indicators | Implemented | No isolated test |
| [04.19](UPGRADE_V2.md#L163) | Disconnect handling | Tested | Pass within scope |
| [04.20](UPGRADE_V2.md#L164) | Reconnection support | Tested | Pass within scope |
| [04.21](UPGRADE_V2.md#L165) | Match result synchronization | Tested | Pass within scope |
| [04.22](UPGRADE_V2.md#L167) | Do not trust client-provided damage, inventory, currency or player position without server validation | Tested | Pass within scope |
| [04.23](UPGRADE_V2.md#L169) | Implement server-side input validation, message-rate limiting and basic anti-cheat protections | Tested | Pass within scope |
| [04.24](UPGRADE_V2.md#L171) | Use a server-side simulation tick rate appropriate for the game, targeting 20–30 Hz initially, with smooth client-side rendering | Implemented | No isolated test |
| [04.25](UPGRADE_V2.md#L173) | Document how multiplayer works over localhost, LAN and an optionally deployed public server | Implemented | No isolated test |
| [04.26](UPGRADE_V2.md#L175) | Do not represent simulated bots as real connected human players | Tested | Pass within scope |

## 05 · Multiplayer game modes

Relevant files include src/arena.js, server/rooms.js, src/multiplayer.js and src/render.js.

N checks each ruleset, bot fill, score, wave progression and teams. U starts every practice mode. C completes Duel. Shared settlement consists of a core and turrets. Practice co-op is solo. No live six- or eight-browser run. Draws end after three Duel rounds.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [05.01](UPGRADE_V2.md#L179) | Implement the following independently playable modes | Implemented | No isolated test |
| [05.02](UPGRADE_V2.md#L183) | Duel · 1v1 competitive combat | Tested | Pass within scope |
| [05.03](UPGRADE_V2.md#L184) | Duel · Best-of-three rounds | Tested | Pass within scope |
| [05.04](UPGRADE_V2.md#L185) | Duel · Configurable arena | Implemented | No isolated test |
| [05.05](UPGRADE_V2.md#L186) | Duel · Round timer | Tested | Pass within scope |
| [05.06](UPGRADE_V2.md#L187) | Duel · Spectator mode after elimination | Implemented | No isolated test |
| [05.07](UPGRADE_V2.md#L191) | Team Deathmatch · 3v3 teams | Tested | Pass within scope |
| [05.08](UPGRADE_V2.md#L192) | Team Deathmatch · Team score tracking | Tested | Pass within scope |
| [05.09](UPGRADE_V2.md#L193) | Team Deathmatch · Respawn system | Tested | Pass within scope |
| [05.10](UPGRADE_V2.md#L194) | Team Deathmatch · Match timer | Tested | Pass within scope |
| [05.11](UPGRADE_V2.md#L195) | Team Deathmatch · Team balancing | Tested | Pass within scope |
| [05.12](UPGRADE_V2.md#L196) | Team Deathmatch · End-of-match scoreboard | Tested | Pass within scope |
| [05.13](UPGRADE_V2.md#L200) | Battle Royale · Up to eight players initially | Tested | Pass within scope |
| [05.14](UPGRADE_V2.md#L201) | Battle Royale · Procedurally distributed loot | Tested | Pass within scope |
| [05.15](UPGRADE_V2.md#L202) | Battle Royale · Shrinking safe zone | Implemented | No isolated test |
| [05.16](UPGRADE_V2.md#L203) | Battle Royale · Randomized spawn locations | Implemented | No isolated test |
| [05.17](UPGRADE_V2.md#L204) | Battle Royale · Environmental hazards | Implemented | No isolated test |
| [05.18](UPGRADE_V2.md#L205) | Battle Royale · Elimination tracking | Tested | Pass within scope |
| [05.19](UPGRADE_V2.md#L206) | Battle Royale · Last surviving player wins | Tested | Pass within scope |
| [05.20](UPGRADE_V2.md#L210) | Cooperative Survival · Up to four players | Implemented | No isolated test |
| [05.21](UPGRADE_V2.md#L211) | Cooperative Survival · Shared settlement | Tested | Pass within scope |
| [05.22](UPGRADE_V2.md#L212) | Cooperative Survival · Cooperative construction | Tested | Pass within scope |
| [05.23](UPGRADE_V2.md#L213) | Cooperative Survival · Resource sharing | Tested | Pass within scope |
| [05.24](UPGRADE_V2.md#L214) | Cooperative Survival · Shared missions | Tested | Pass within scope |
| [05.25](UPGRADE_V2.md#L215) | Cooperative Survival · Increasing enemy waves | Tested | Pass within scope |
| [05.26](UPGRADE_V2.md#L216) | Cooperative Survival · Teammate revival system | Tested | Pass within scope |
| [05.27](UPGRADE_V2.md#L217) | Cooperative Survival · Cooperative boss encounters | Tested | Pass within scope |
| [05.28](UPGRADE_V2.md#L221) | Offline Practice · Allow players to practice competitive modes against clearly identified AI-controlled opponents | Tested | Pass within scope |
| [05.29](UPGRADE_V2.md#L223) | Offline Practice · Use bots to fill empty slots only when configured to do so | Tested | Pass within scope |

## 06 · Intelligent faction simulation

Relevant files include src/frontier.js, src/game.js, src/combat.js, src/expansion-ui.js, src/sprites.js and src/render.js.

E simulates 600 turns and checks territory, positive stocks and research. U opens diplomacy. Faction battles outside view are abstract. Leaders use fixed personalities and weighted decisions. Alliance offers are between neighboring pairs.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [06.01](UPGRADE_V2.md#L229) | The Neon Vanguard | Tested | Pass within scope |
| [06.02](UPGRADE_V2.md#L230) | The Machine Collective | Tested | Pass within scope |
| [06.03](UPGRADE_V2.md#L231) | The Crimson Syndicate | Tested | Pass within scope |
| [06.04](UPGRADE_V2.md#L232) | The Forgotten Colonists | Tested | Pass within scope |
| [06.05](UPGRADE_V2.md#L236) | Unique visual identity | Implemented | No isolated test |
| [06.06](UPGRADE_V2.md#L237) | Leaders and personalities | Implemented | No isolated test |
| [06.07](UPGRADE_V2.md#L238) | Territory | Tested | Pass within scope |
| [06.08](UPGRADE_V2.md#L239) | Settlements | Tested | Pass within scope |
| [06.09](UPGRADE_V2.md#L240) | Military units | Implemented | No isolated test |
| [06.10](UPGRADE_V2.md#L241) | Resource stockpiles | Tested | Pass within scope |
| [06.11](UPGRADE_V2.md#L242) | Economic priorities | Implemented | No isolated test |
| [06.12](UPGRADE_V2.md#L243) | Diplomatic relationships | Implemented | No isolated test |
| [06.13](UPGRADE_V2.md#L244) | Technology progression | Tested | Pass within scope |
| [06.14](UPGRADE_V2.md#L245) | Strategic objectives | Implemented | No isolated test |
| [06.15](UPGRADE_V2.md#L247) | Implement autonomous faction behavior using utility-based AI, finite-state machines or another appropriate decision-making architecture | Implemented | No isolated test |
| [06.16](UPGRADE_V2.md#L251) | Collect resources | Tested | Pass within scope |
| [06.17](UPGRADE_V2.md#L252) | Construct buildings | Implemented | No isolated test |
| [06.18](UPGRADE_V2.md#L253) | Expand settlements | Implemented | No isolated test |
| [06.19](UPGRADE_V2.md#L254) | Recruit units | Implemented | No isolated test |
| [06.20](UPGRADE_V2.md#L255) | Research technologies | Tested | Pass within scope |
| [06.21](UPGRADE_V2.md#L256) | Attack rival factions | Implemented | No isolated test |
| [06.22](UPGRADE_V2.md#L257) | Defend territory | Implemented | No isolated test |
| [06.23](UPGRADE_V2.md#L258) | Negotiate alliances | Implemented | No isolated test |
| [06.24](UPGRADE_V2.md#L259) | Trade resources | Implemented | No isolated test |
| [06.25](UPGRADE_V2.md#L260) | Retreat when disadvantaged | Implemented | No isolated test |
| [06.26](UPGRADE_V2.md#L261) | Rebuild damaged settlements | Implemented | No isolated test |
| [06.27](UPGRADE_V2.md#L263) | Introduce an interactive territory map and faction reputation system | Implemented | No isolated test |
| [06.28](UPGRADE_V2.md#L265) | Faction activity must change the actual simulation rather than only appearing in UI notifications | Tested | Pass within scope |

## 07 · Vehicles and mechs

Relevant files include src/vehicles.js, src/combat.js, src/world.js, src/sprites.js, src/expansion-ui.js and src/main.js.

E drives and destroys all five models. U orders and boards a vehicle. Cargo is metal and customization is paint. Terrain blocks vehicles, parked fleet members have no mutual collision physics.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [07.01](UPGRADE_V2.md#L271) | Cyber motorcycle | Tested | Pass within scope |
| [07.02](UPGRADE_V2.md#L272) | Armored rover | Tested | Pass within scope |
| [07.03](UPGRADE_V2.md#L273) | Hoverboard | Tested | Pass within scope |
| [07.04](UPGRADE_V2.md#L274) | Combat mech | Tested | Pass within scope |
| [07.05](UPGRADE_V2.md#L275) | Heavy assault tank | Tested | Pass within scope |
| [07.06](UPGRADE_V2.md#L279) | Entering and exiting vehicles | Tested | Pass within scope |
| [07.07](UPGRADE_V2.md#L280) | Vehicle-specific movement physics | Tested | Pass within scope |
| [07.08](UPGRADE_V2.md#L281) | Health and armor | Tested | Pass within scope |
| [07.09](UPGRADE_V2.md#L282) | Fuel or energy consumption | Tested | Pass within scope |
| [07.10](UPGRADE_V2.md#L283) | Vehicle weapons | Implemented | No isolated test |
| [07.11](UPGRADE_V2.md#L284) | Repair systems | Implemented | No isolated test |
| [07.12](UPGRADE_V2.md#L285) | Vehicle customization | Implemented | No isolated test |
| [07.13](UPGRADE_V2.md#L286) | Vehicle storage and transportation | Tested | Pass within scope |
| [07.14](UPGRADE_V2.md#L287) | Vehicle destruction | Tested | Pass within scope |
| [07.15](UPGRADE_V2.md#L288) | Appropriate collision detection | Implemented | No isolated test |
| [07.16](UPGRADE_V2.md#L290) | Vehicle mechanics must integrate with the existing combat and resource systems | Implemented | No isolated test |

## 08 · Economy and trading

Relevant files include src/frontier.js, src/economy.js, src/expansion-ui.js, src/arena.js, src/multiplayer.js and server/rooms.js.

E checks price changes, gear transfers, balance and duplicate nonces. N checks online transfers and replay. Crafting orders cover medical supplies, cells and three suit or weapon upgrades. Online exchanges move co-op metal. Local save data is separate from online inventory.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [08.01](UPGRADE_V2.md#L294) | Create a functioning dynamic economy | Implemented | No isolated test |
| [08.02](UPGRADE_V2.md#L298) | NPC merchants | Implemented | No isolated test |
| [08.03](UPGRADE_V2.md#L299) | Supply-and-demand-based pricing | Tested | Pass within scope |
| [08.04](UPGRADE_V2.md#L300) | Player inventory trading | Tested | Pass within scope |
| [08.05](UPGRADE_V2.md#L301) | Equipment buying and selling | Tested | Pass within scope |
| [08.06](UPGRADE_V2.md#L302) | Crafting marketplace | Tested | Pass within scope |
| [08.07](UPGRADE_V2.md#L303) | Resource scarcity | Implemented | No isolated test |
| [08.08](UPGRADE_V2.md#L304) | Faction-specific prices | Implemented | No isolated test |
| [08.09](UPGRADE_V2.md#L305) | Player-to-player trading in supported online modes | Tested | Pass within scope |
| [08.10](UPGRADE_V2.md#L306) | Transaction history | Tested | Pass within scope |
| [08.11](UPGRADE_V2.md#L310) | Negative resource balances | Tested | Pass within scope |
| [08.12](UPGRADE_V2.md#L311) | Item duplication | Tested | Pass within scope |
| [08.13](UPGRADE_V2.md#L312) | Invalid purchases | Tested | Pass within scope |
| [08.14](UPGRADE_V2.md#L313) | Repeated processing of the same transaction | Tested | Pass within scope |
| [08.15](UPGRADE_V2.md#L314) | Unauthorized inventory manipulation | Implemented | No isolated test |
| [08.16](UPGRADE_V2.md#L316) | Online transactions must be validated by the server | Tested | Pass within scope |
| [08.17](UPGRADE_V2.md#L318) | Use atomic inventory transfers where appropriate | Tested | Pass within scope |

## 09 · Expanded world and exploration

Relevant files include src/frontier.js, src/world.js, src/game.js, src/sprites.js, src/render.js and src/expansion-ui.js.

E activates stations, checks objective tiles, completes each route and receives rewards. P checks normal world traversal. Expeditions occupy bounded areas on the world grid. Underground travel is station-to-station. No seamless separate underground world.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [09.01](UPGRADE_V2.md#L324) | Underground dungeons | Implemented | No isolated test |
| [09.02](UPGRADE_V2.md#L325) | Abandoned spaceports | Implemented | No isolated test |
| [09.03](UPGRADE_V2.md#L326) | Research laboratories | Implemented | No isolated test |
| [09.04](UPGRADE_V2.md#L327) | Secret military installations | Implemented | No isolated test |
| [09.05](UPGRADE_V2.md#L328) | High-risk radiation zones | Implemented | No isolated test |
| [09.06](UPGRADE_V2.md#L329) | Faction-controlled settlements | Implemented | No isolated test |
| [09.07](UPGRADE_V2.md#L330) | Procedurally generated encounter locations | Implemented | No isolated test |
| [09.08](UPGRADE_V2.md#L331) | Secret boss arenas | Tested | Pass within scope |
| [09.09](UPGRADE_V2.md#L332) | Underground transportation networks | Implemented | No isolated test |
| [09.10](UPGRADE_V2.md#L334) | Introduce at least three distinct dungeon types with their own enemy populations, loot, hazards and objectives | Tested | Pass within scope |
| [09.11](UPGRADE_V2.md#L336) | Add fast-travel points that must be discovered and activated | Tested | Pass within scope |
| [09.12](UPGRADE_V2.md#L338) | Improve environmental storytelling with abandoned terminals, collectible logs and NPC dialogue | Implemented | No isolated test |

## 10 · Boss encounters and intelligent enemies

Relevant files include src/frontier.js, src/combat.js, src/game.js, src/arena.js and src/render.js.

E exercises all three specials, phase changes and drops. P and S cover legacy bosses. N covers co-op scaling. Counterplay is bounded by weapon usage, class, range and squad roles. Balance and animation timing need human playtests.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [10.01](UPGRADE_V2.md#L342) | Add at least three new bosses with distinct combat mechanics | Tested | Pass within scope |
| [10.02](UPGRADE_V2.md#L346) | Leviathan · A massive mobile combat machine | Tested | Pass within scope |
| [10.03](UPGRADE_V2.md#L347) | The Architect · An intelligent AI that changes battlefield conditions | Tested | Pass within scope |
| [10.04](UPGRADE_V2.md#L348) | Void Reaper · A high-speed boss using stealth, teleportation and decoys | Tested | Pass within scope |
| [10.05](UPGRADE_V2.md#L352) | Multiple attack phases | Tested | Pass within scope |
| [10.06](UPGRADE_V2.md#L353) | Clearly telegraphed attacks | Tested | Pass within scope |
| [10.07](UPGRADE_V2.md#L354) | Environmental combat interactions | Implemented | No isolated test |
| [10.08](UPGRADE_V2.md#L355) | Summoned reinforcements | Implemented | No isolated test |
| [10.09](UPGRADE_V2.md#L356) | Adaptive difficulty | Implemented | No isolated test |
| [10.10](UPGRADE_V2.md#L357) | Cooperative boss scaling | Tested | Pass within scope |
| [10.11](UPGRADE_V2.md#L358) | Distinct rewards | Tested | Pass within scope |
| [10.12](UPGRADE_V2.md#L359) | Cinematic introductions | Implemented | No isolated test |
| [10.13](UPGRADE_V2.md#L363) | Tactical cover selection | Implemented | No isolated test |
| [10.14](UPGRADE_V2.md#L364) | Flanking | Implemented | No isolated test |
| [10.15](UPGRADE_V2.md#L365) | Squad formations | Implemented | No isolated test |
| [10.16](UPGRADE_V2.md#L366) | Coordinated attacks | Implemented | No isolated test |
| [10.17](UPGRADE_V2.md#L367) | Retreat and regroup behavior | Implemented | No isolated test |
| [10.18](UPGRADE_V2.md#L368) | Threat prioritization | Implemented | No isolated test |
| [10.19](UPGRADE_V2.md#L369) | Class-specific counter-strategies | Implemented | No isolated test |
| [10.20](UPGRADE_V2.md#L371) | Implement bounded adaptive AI that responds to repeated player strategies without requiring external AI services | Implemented | No isolated test |

## 11 · Premium UI and user experience

Relevant files include index.html, style.css, src/ui.js, src/expansion-ui.js, src/main.js, src/render.js and src/multiplayer.js.

U, C and E exercise navigation and state. B pending. DOM checks are selective. Letter bindings can be swapped. Hints display defaults. Three browser sizes remain unverified.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [11.01](UPGRADE_V2.md#L375) | Redesign and improve the interface | Implemented | No isolated test |
| [11.02](UPGRADE_V2.md#L379) | Animated main menu | Implemented | No isolated test |
| [11.03](UPGRADE_V2.md#L380) | Character creation screen | Tested | Pass within scope |
| [11.04](UPGRADE_V2.md#L381) | Character selection screen | Tested | Pass within scope |
| [11.05](UPGRADE_V2.md#L382) | Multiplayer lobby | Tested | Pass within scope |
| [11.06](UPGRADE_V2.md#L383) | Matchmaking or room browser | Tested | Pass within scope |
| [11.07](UPGRADE_V2.md#L384) | Interactive inventory | Tested | Pass within scope |
| [11.08](UPGRADE_V2.md#L385) | Equipment comparison | Implemented | No isolated test |
| [11.09](UPGRADE_V2.md#L386) | Character statistics | Implemented | No isolated test |
| [11.10](UPGRADE_V2.md#L387) | Skill tree | Tested | Pass within scope |
| [11.11](UPGRADE_V2.md#L388) | Faction diplomacy screen | Tested | Pass within scope |
| [11.12](UPGRADE_V2.md#L389) | Global territory map | Tested | Pass within scope |
| [11.13](UPGRADE_V2.md#L390) | Marketplace | Implemented | No isolated test |
| [11.14](UPGRADE_V2.md#L391) | Achievement gallery | Tested | Pass within scope |
| [11.15](UPGRADE_V2.md#L392) | Match history | Tested | Pass within scope |
| [11.16](UPGRADE_V2.md#L393) | Leaderboards | Tested | Pass within scope |
| [11.17](UPGRADE_V2.md#L394) | Graphics settings | Implemented | No isolated test |
| [11.18](UPGRADE_V2.md#L395) | Audio settings | Implemented | No isolated test |
| [11.19](UPGRADE_V2.md#L396) | Keybinding customization | Implemented | No isolated test |
| [11.20](UPGRADE_V2.md#L397) | Accessibility options | Implemented | No isolated test |
| [11.21](UPGRADE_V2.md#L399) | Ensure every visible button performs its intended function | Partially Implemented | See scope above |
| [11.22](UPGRADE_V2.md#L401) | Add loading states, helpful error messages and connection status indicators | Implemented | No isolated test |
| [11.23](UPGRADE_V2.md#L403) | Support different desktop resolutions and prevent interface elements from obstructing gameplay | Implemented | No isolated test |

## 12 · Persistent progression

Relevant files include src/saves.js, src/game.js, src/operators.js, src/main.js, src/expansion-ui.js, src/multiplayer.js and server/profiles.js.

E and U cover migration, backups, class data and separate slots. P covers both game versions. N reopens SQLite. Browser storage depends on origin, quota and profile. Backup download and upload exercised with a simulated picker. No guest recovery after token loss.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [12.01](UPGRADE_V2.md#L409) | Multiple character save slots | Tested | Pass within scope |
| [12.02](UPGRADE_V2.md#L410) | Character experience and levels | Tested | Pass within scope |
| [12.03](UPGRADE_V2.md#L411) | Unlockable cosmetic rewards | Implemented | No isolated test |
| [12.04](UPGRADE_V2.md#L412) | Achievement tracking | Implemented | No isolated test |
| [12.05](UPGRADE_V2.md#L413) | Campaign progress | Tested | Pass within scope |
| [12.06](UPGRADE_V2.md#L414) | Match statistics | Tested | Pass within scope |
| [12.07](UPGRADE_V2.md#L415) | Weapon mastery | Tested | Pass within scope |
| [12.08](UPGRADE_V2.md#L416) | Class mastery | Tested | Pass within scope |
| [12.09](UPGRADE_V2.md#L417) | Persistent settings | Implemented | No isolated test |
| [12.10](UPGRADE_V2.md#L418) | Save export and import | Tested | Pass within scope |
| [12.11](UPGRADE_V2.md#L420) | Introduce a versioned save schema | Tested | Pass within scope |
| [12.12](UPGRADE_V2.md#L422) | Existing version 1.0 saves must either migrate safely or remain available through a clearly documented compatibility mechanism | Tested | Pass within scope |
| [12.13](UPGRADE_V2.md#L424) | Do not silently overwrite or delete existing player saves | Tested | Pass within scope |
| [12.14](UPGRADE_V2.md#L426) | Online player progression must use server-side persistence rather than trusting browser localStorage | Tested | Pass within scope |
| [12.15](UPGRADE_V2.md#L428) | SQLite is acceptable for a self-hosted server | Tested | Pass within scope |

## 13 · Audio and immersion

Relevant files include src/audio.js, src/main.js, src/combat.js, src/operators.js, src/vehicles.js, src/game.js and src/expansion-ui.js.

S checks scheduling, mute and envelopes with a mock AudioContext. No audible verification. Stereo placement applies to nearby explosions. Ambience uses synthesized tones.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [13.01](UPGRADE_V2.md#L432) | Improve the game's sound design | Implemented | No isolated test |
| [13.02](UPGRADE_V2.md#L436) | Dynamic combat music | Implemented | No isolated test |
| [13.03](UPGRADE_V2.md#L437) | Different exploration soundtracks | Implemented | No isolated test |
| [13.04](UPGRADE_V2.md#L438) | Positional sound | Implemented | No isolated test |
| [13.05](UPGRADE_V2.md#L439) | Weapon-specific audio | Implemented | No isolated test |
| [13.06](UPGRADE_V2.md#L440) | Vehicle engine sounds | Implemented | No isolated test |
| [13.07](UPGRADE_V2.md#L441) | Environmental ambience | Implemented | No isolated test |
| [13.08](UPGRADE_V2.md#L442) | Boss battle music | Implemented | No isolated test |
| [13.09](UPGRADE_V2.md#L443) | Ability sound effects | Implemented | No isolated test |
| [13.10](UPGRADE_V2.md#L444) | Character interaction sounds | Implemented | No isolated test |
| [13.11](UPGRADE_V2.md#L445) | Configurable music, effects and interface volumes | Implemented | No isolated test |
| [13.12](UPGRADE_V2.md#L447) | All sounds must use original, procedural or appropriately licensed assets | Implemented | No isolated test |

## 14 · Performance and scalability

Relevant files include src/world.js, src/combat.js, src/render.js, src/arena.js, server/rooms.js, src/ui.js, src/multiplayer.js and tests/benchmark.js.

S checks pooling and map streaming. N and C exercise snapshots. Bench measures each population. Render FPS is unverified. Timing diagnostics show target tick rates. Traffic uses JSON character counts and excludes protocol framing. World and network overlays show mode-specific fields.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [14.01](UPGRADE_V2.md#L453) | Spatial partitioning | Tested | Pass within scope |
| [14.02](UPGRADE_V2.md#L454) | Object pooling | Tested | Pass within scope |
| [14.03](UPGRADE_V2.md#L455) | Render culling | Implemented | No isolated test |
| [14.04](UPGRADE_V2.md#L456) | Texture atlases | Implemented | No isolated test |
| [14.05](UPGRADE_V2.md#L457) | Efficient pathfinding | Tested | Pass within scope |
| [14.06](UPGRADE_V2.md#L458) | Batched rendering where supported | Implemented | No isolated test |
| [14.07](UPGRADE_V2.md#L459) | Interest management for multiplayer | Implemented | No isolated test |
| [14.08](UPGRADE_V2.md#L460) | Delta-based network snapshots | Tested | Pass within scope |
| [14.09](UPGRADE_V2.md#L461) | Reduced network update sizes | Implemented | No isolated test |
| [14.10](UPGRADE_V2.md#L462) | Memory management | Implemented | No isolated test |
| [14.11](UPGRADE_V2.md#L466) | FPS | Implemented | No isolated test |
| [14.12](UPGRADE_V2.md#L467) | Frame time | Implemented | No isolated test |
| [14.13](UPGRADE_V2.md#L468) | Active entity count | Implemented | No isolated test |
| [14.14](UPGRADE_V2.md#L469) | Simulation tick rate | Implemented | No isolated test |
| [14.15](UPGRADE_V2.md#L470) | Network latency | Implemented | No isolated test |
| [14.16](UPGRADE_V2.md#L471) | Network traffic | Implemented | No isolated test |
| [14.17](UPGRADE_V2.md#L472) | Connected players | Implemented | No isolated test |
| [14.18](UPGRADE_V2.md#L473) | Loaded map regions | Implemented | No isolated test |
| [14.19](UPGRADE_V2.md#L475) | Stress-test with increasingly large enemy populations | Tested | Pass within scope |
| [14.20](UPGRADE_V2.md#L477) | Target 60 FPS in normal desktop gameplay and evaluate performance with 100, 250 and 500 active enemies | Partially Implemented | See scope above |
| [14.21](UPGRADE_V2.md#L479) | Report actual measured performance, test conditions and limitations. Do not claim graphical performance based solely on headless simulation | Tested | Pass within scope |

## 15 · Automated testing

Relevant files include tests/ and the modules identified under each corresponding phase.

P, S, E, U, N, C and Bench passed. B pending. No runnable graphical browser. Sandbox blocked TCP listening. Local streams exercise the client and server without HTTP upgrades.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [15.01](UPGRADE_V2.md#L483) | Retain the existing automated tests and add new coverage | Tested | Pass within scope |
| [15.02](UPGRADE_V2.md#L485) | Use Playwright for real browser testing when available | Blocked | B unavailable |
| [15.03](UPGRADE_V2.md#L489) | Existing version 1.0 gameplay regression tests | Tested | Pass within scope |
| [15.04](UPGRADE_V2.md#L490) | Character creation and customization persistence | Tested | Pass within scope |
| [15.05](UPGRADE_V2.md#L491) | All six character classes and their abilities | Tested | Pass within scope |
| [15.06](UPGRADE_V2.md#L492) | Multiplayer room creation and joining | Tested | Pass within scope |
| [15.07](UPGRADE_V2.md#L493) | Two independent browser clients joining the same match | Blocked | B unavailable |
| [15.08](UPGRADE_V2.md#L494) | Player movement synchronization | Tested | Pass within scope |
| [15.09](UPGRADE_V2.md#L495) | Server-authoritative damage validation | Tested | Pass within scope |
| [15.10](UPGRADE_V2.md#L496) | Match completion and scoring | Tested | Pass within scope |
| [15.11](UPGRADE_V2.md#L497) | Player disconnection and reconnection | Tested | Pass within scope |
| [15.12](UPGRADE_V2.md#L498) | Cooperative mission progression | Tested | Pass within scope |
| [15.13](UPGRADE_V2.md#L499) | Faction simulation stability | Tested | Pass within scope |
| [15.14](UPGRADE_V2.md#L500) | Vehicle movement and destruction | Tested | Pass within scope |
| [15.15](UPGRADE_V2.md#L501) | Economy transaction consistency | Tested | Pass within scope |
| [15.16](UPGRADE_V2.md#L502) | Duplicate transaction rejection | Tested | Pass within scope |
| [15.17](UPGRADE_V2.md#L503) | Existing save migration | Tested | Pass within scope |
| [15.18](UPGRADE_V2.md#L504) | Save export and import | Tested | Pass within scope |
| [15.19](UPGRADE_V2.md#L505) | Browser reload persistence | Blocked | B unavailable |
| [15.20](UPGRADE_V2.md#L506) | UI layout at 1280x720, 1920x1080 and 2560x1440 | Blocked | B unavailable |
| [15.21](UPGRADE_V2.md#L507) | Fullscreen mode | Blocked | B unavailable |
| [15.22](UPGRADE_V2.md#L508) | Sustained gameplay and performance testing | Tested | Pass within scope |
| [15.23](UPGRADE_V2.md#L510) | Simulate network latency and packet disruption where practical | Tested | Pass within scope |
| [15.24](UPGRADE_V2.md#L512) | Test malformed network messages and invalid client actions | Tested | Pass within scope |
| [15.25](UPGRADE_V2.md#L514) | Fix regressions before marking features complete | Tested | Pass within scope |
| [15.26](UPGRADE_V2.md#L516) | If browser testing is unavailable, explicitly record the affected tests as unverified | Implemented | No isolated test |

## 16 · Build and distribution

Relevant files include package.json, package-lock.json, build.js, pack.js, NeonGenesis.html, index.html, server.js, online.js, server/ and README.md.

Clean locked install, build, portable asset check, P, U, N and C. B pending. Node 24.21.0 and cached esbuild 0.27.7 used here. TCP listening returned EPERM. Public-host checks remain outstanding.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [16.01](UPGRADE_V2.md#L524) | Offline edition · Standalone browser game | Tested | Pass within scope |
| [16.02](UPGRADE_V2.md#L525) | Offline edition · No backend required | Tested | Pass within scope |
| [16.03](UPGRADE_V2.md#L526) | Offline edition · Existing campaign and survival modes | Tested | Pass within scope |
| [16.04](UPGRADE_V2.md#L527) | Offline edition · AI-based practice matches | Tested | Pass within scope |
| [16.05](UPGRADE_V2.md#L528) | Offline edition · Local character progression | Tested | Pass within scope |
| [16.06](UPGRADE_V2.md#L529) | Offline edition · Offline-compatible assets | Tested | Pass within scope |
| [16.07](UPGRADE_V2.md#L533) | Online edition · Browser-based client | Implemented | No isolated test |
| [16.08](UPGRADE_V2.md#L534) | Online edition · Self-hosted multiplayer server | Implemented | No isolated test |
| [16.09](UPGRADE_V2.md#L535) | Online edition · Real-time PvP and cooperative modes | Partially Implemented | See scope above |
| [16.10](UPGRADE_V2.md#L536) | Online edition · Server-side match validation | Tested | Pass within scope |
| [16.11](UPGRADE_V2.md#L537) | Online edition · Persistent online data | Tested | Pass within scope |
| [16.12](UPGRADE_V2.md#L538) | Online edition · Clear setup instructions | Implemented | No isolated test |
| [16.13](UPGRADE_V2.md#L542) | Online edition · Installing dependencies | Tested | Pass within scope |
| [16.14](UPGRADE_V2.md#L543) | Online edition · Building the project | Tested | Pass within scope |
| [16.15](UPGRADE_V2.md#L544) | Online edition · Running the development client | Implemented | No isolated test |
| [16.16](UPGRADE_V2.md#L545) | Online edition · Starting the multiplayer server | Implemented | No isolated test |
| [16.17](UPGRADE_V2.md#L546) | Online edition · Running automated tests | Tested | Pass within scope |
| [16.18](UPGRADE_V2.md#L547) | Online edition · Building the standalone offline edition | Tested | Pass within scope |
| [16.19](UPGRADE_V2.md#L549) | Online edition · Avoid paid API dependencies | Implemented | No isolated test |

## 17 · Implementation tracking

Relevant files include V2_IMPLEMENTATION_STATUS.md, CHECKLIST.md and SUMMARY.md.

Manual ledger and source review. Status entries describe this branch and test environment only.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [17.01](UPGRADE_V2.md#L553) | Maintain V2_IMPLEMENTATION_STATUS.md throughout development | Implemented | Reviewed |
| [17.02](UPGRADE_V2.md#L557) | Requirement identifier | Implemented | Reviewed |
| [17.03](UPGRADE_V2.md#L558) | Implementation status | Implemented | Reviewed |
| [17.04](UPGRADE_V2.md#L559) | Relevant source files | Implemented | Reviewed |
| [17.05](UPGRADE_V2.md#L560) | Test coverage | Implemented | Reviewed |
| [17.06](UPGRADE_V2.md#L561) | Verification results | Implemented | Reviewed |
| [17.07](UPGRADE_V2.md#L562) | Known limitations | Implemented | Reviewed |
| [17.15](UPGRADE_V2.md#L574) | Do not claim that a feature is tested without actual verification | Implemented | Reviewed |

## Delivery

Relevant files include README.md, SUMMARY.md, CHECKLIST.md, src/, server/, tests/, online.js, game.js and NeonGenesis.html.

Milestone runs passed at 15, 20, 27, 32, 35, 36 and 37 tests. See SUMMARY.md. No production publication. Real browser and multiplayer transport QA remain open.

| ID | Requirement | Status | Verification |
| --- | --- | --- | --- |
| [D.01](UPGRADE_V2.md#L578) | Deliver a working upgrade, not a design proposal | Implemented | Reviewed |
| [D.02](UPGRADE_V2.md#L579) | Preserve the original game and existing functionality | Tested | Pass within scope |
| [D.03](UPGRADE_V2.md#L580) | Avoid placeholders, fake multiplayer, fake leaderboards and nonfunctional menus | Implemented | Reviewed |
| [D.04](UPGRADE_V2.md#L581) | Implement features as interconnected gameplay systems | Implemented | Reviewed |
| [D.05](UPGRADE_V2.md#L582) | Prioritize complete vertical slices over incomplete feature demonstrations | Implemented | Reviewed |
| [D.06](UPGRADE_V2.md#L583) | Run tests after each major implementation milestone | Tested | Pass within scope |
| [D.07](UPGRADE_V2.md#L584) | Keep changes modular and maintainable | Implemented | Reviewed |
| [D.08](UPGRADE_V2.md#L585) | Update README.md, SUMMARY.md and CHECKLIST.md | Implemented | Reviewed |
| [D.09](UPGRADE_V2.md#L586) | Provide the final test results | Tested | Pass within scope |
| [D.10](UPGRADE_V2.md#L587) | Document measured performance | Tested | Pass within scope |
| [D.11](UPGRADE_V2.md#L588) | Document unresolved bugs honestly | Implemented | Reviewed |
| [D.12](UPGRADE_V2.md#L589) | Provide instructions for launching both editions | Implemented | Reviewed |
| [D.13](UPGRADE_V2.md#L591) | Work autonomously within the available permissions | Implemented | Reviewed |
| [D.14](UPGRADE_V2.md#L593) | If the entire specification cannot be completed within one execution session, finish a coherent, playable milestone, preserve all implementation progress and document the exact next steps | Implemented | Reviewed |
| [D.15](UPGRADE_V2.md#L595) | Do not stop after planning | Implemented | Reviewed |
| [D.16](UPGRADE_V2.md#L597) | Begin by auditing the existing game and establishing the regression baseline. Then proceed with implementation | Implemented | Reviewed |
