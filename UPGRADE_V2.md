# NEON GENESIS 2.0: RISE OF THE FACTIONS

## Advanced Game Expansion and Software Engineering Challenge

Act as a principal game developer, multiplayer networking engineer, technical artist, gameplay designer, software architect, and QA automation engineer.

Your objective is to transform the existing Neon Genesis 1.0 game into a significantly more advanced, visually impressive, multiplayer-capable survival RPG.

This is an upgrade of an existing application, not a new project.

## Phase 0: Existing codebase analysis

Before modifying anything:

- Read the original game specification.
- Read SUMMARY.md, README.md and CHECKLIST.md.
- Inspect the entire existing source code.
- Understand the simulation, rendering, combat, economy, AI, audio, progression and save systems.
- Run all existing automated tests and establish a baseline.
- Inspect the existing Git status and preserve user changes.
- Identify architectural limitations and technical debt.
- Fix the known Steel Reserve contract inconsistency.
- Create a V2_IMPLEMENTATION_STATUS.md file.

Preserve all existing working gameplay functionality.

Do not rewrite the entire application unnecessarily.

## Phase 1: Advanced graphics and rendering

Transform the visual presentation into a premium cyberpunk gaming experience.

Evaluate whether the existing Canvas 2D renderer should be enhanced or gradually migrated to WebGL, PixiJS or Three.js.

Implement:

- High-quality animated character sprites or models.
- Eight-directional character movement animations.
- Idle, walking, running, attacking, dodging, reloading and death animations.
- Dynamic lighting and directional shadows.
- Weapon muzzle flashes.
- Neon reflections on wet surfaces.
- Advanced particle systems.
- Volumetric-style fog effects.
- Environmental destruction.
- Animated buildings and machines.
- Smooth camera movement and zoom.
- Cinematic boss introductions.
- Improved explosions and combat feedback.
- Multiple graphics quality presets.
- Fullscreen support.
- Resolution scaling.

Avoid placeholder geometric graphics wherever practical.

Create original procedural, vector or appropriately licensed visual assets.

Maintain a functional standalone offline edition.

## Phase 2: Character creation and customization

Create a complete character creation interface before starting a new game.

Allow customization of:

- Character name.
- Body appearance.
- Face.
- Skin tone.
- Hairstyle and hair color.
- Eye color.
- Armor.
- Helmet.
- Outfit.
- Accessories.
- Character color theme.

Provide a live animated character preview.

Implement six playable character classes:

1. Titan: Heavy assault and defensive abilities.
2. Phantom: Stealth, teleportation and assassination.
3. Netrunner: Hacking and drone specialization.
4. Ranger: Long-range weapons and reconnaissance.
5. Sentinel: Healing and team support.
6. Reaper: High-damage plasma combat.

Each class must have:

- Unique starting statistics.
- Unique visual appearance.
- Three active abilities.
- Two passive abilities.
- One ultimate ability.
- Ability cooldowns.
- A meaningful progression path.
- Distinct strengths and weaknesses.

Character equipment changes must be reflected visually during gameplay.

Persist character customization in save data.

## Phase 3: Advanced combat and equipment

Expand the existing combat system.

Implement:

- At least 20 differentiated weapons.
- Multiple ammunition types.
- Weapon reload mechanics.
- Recoil and accuracy.
- Weapon attachments.
- Deployable traps.
- Charged attacks.
- Combo attacks.
- Executions with non-graphic animations.
- Directional shields.
- Destructible cover.
- Friendly-fire configuration.
- Class-specific abilities.
- Environmental damage interactions.

Introduce five equipment rarity tiers:

- Common.
- Uncommon.
- Rare.
- Epic.
- Legendary.

Equipment must support randomized attributes, upgrades, durability and meaningful trade-offs.

Ensure damage calculations and resource transactions are deterministic where required and covered by automated tests.

## Phase 4: Real-time multiplayer networking

Introduce a separate online edition while preserving the existing offline edition.

Use a suitable architecture based on TypeScript or JavaScript, Node.js and WebSockets.

Socket.IO or a comparable networking library may be used.

Implement a server-authoritative multiplayer architecture.

Include:

- Player connection management.
- Guest identities.
- Unique player identifiers.
- Private rooms.
- Room invitation codes.
- Public room discovery.
- Ready-state management.
- Match start synchronization.
- Real-time movement synchronization.
- Server-authoritative combat.
- Client-side prediction.
- Entity interpolation.
- Server reconciliation.
- Network latency indicators.
- Disconnect handling.
- Reconnection support.
- Match result synchronization.

Do not trust client-provided damage, inventory, currency or player position without server validation.

Implement server-side input validation, message-rate limiting and basic anti-cheat protections.

Use a server-side simulation tick rate appropriate for the game, targeting 20–30 Hz initially, with smooth client-side rendering.

Document how multiplayer works over localhost, LAN and an optionally deployed public server.

Do not represent simulated bots as real connected human players.

## Phase 5: Multiplayer game modes

Implement the following independently playable modes.

### Duel

- 1v1 competitive combat.
- Best-of-three rounds.
- Configurable arena.
- Round timer.
- Spectator mode after elimination.

### Team Deathmatch

- 3v3 teams.
- Team score tracking.
- Respawn system.
- Match timer.
- Team balancing.
- End-of-match scoreboard.

### Battle Royale

- Up to eight players initially.
- Procedurally distributed loot.
- Shrinking safe zone.
- Randomized spawn locations.
- Environmental hazards.
- Elimination tracking.
- Last surviving player wins.

### Cooperative Survival

- Up to four players.
- Shared settlement.
- Cooperative construction.
- Resource sharing.
- Shared missions.
- Increasing enemy waves.
- Teammate revival system.
- Cooperative boss encounters.

### Offline Practice

Allow players to practice competitive modes against clearly identified AI-controlled opponents.

Use bots to fill empty slots only when configured to do so.

## Phase 6: Intelligent faction simulation

Introduce four competing factions:

- The Neon Vanguard.
- The Machine Collective.
- The Crimson Syndicate.
- The Forgotten Colonists.

Each faction must have:

- Unique visual identity.
- Leaders and personalities.
- Territory.
- Settlements.
- Military units.
- Resource stockpiles.
- Economic priorities.
- Diplomatic relationships.
- Technology progression.
- Strategic objectives.

Implement autonomous faction behavior using utility-based AI, finite-state machines or another appropriate decision-making architecture.

Factions must be able to:

- Collect resources.
- Construct buildings.
- Expand settlements.
- Recruit units.
- Research technologies.
- Attack rival factions.
- Defend territory.
- Negotiate alliances.
- Trade resources.
- Retreat when disadvantaged.
- Rebuild damaged settlements.

Introduce an interactive territory map and faction reputation system.

Faction activity must change the actual simulation rather than only appearing in UI notifications.

## Phase 7: Vehicles and mechs

Introduce at least five controllable vehicle categories:

- Cyber motorcycle.
- Armored rover.
- Hoverboard.
- Combat mech.
- Heavy assault tank.

Implement:

- Entering and exiting vehicles.
- Vehicle-specific movement physics.
- Health and armor.
- Fuel or energy consumption.
- Vehicle weapons.
- Repair systems.
- Vehicle customization.
- Vehicle storage and transportation.
- Vehicle destruction.
- Appropriate collision detection.

Vehicle mechanics must integrate with the existing combat and resource systems.

## Phase 8: Economy and trading

Create a functioning dynamic economy.

Implement:

- NPC merchants.
- Supply-and-demand-based pricing.
- Player inventory trading.
- Equipment buying and selling.
- Crafting marketplace.
- Resource scarcity.
- Faction-specific prices.
- Player-to-player trading in supported online modes.
- Transaction history.

Prevent:

- Negative resource balances.
- Item duplication.
- Invalid purchases.
- Repeated processing of the same transaction.
- Unauthorized inventory manipulation.

Online transactions must be validated by the server.

Use atomic inventory transfers where appropriate.

## Phase 9: Expanded world and exploration

Extend the existing world with:

- Underground dungeons.
- Abandoned spaceports.
- Research laboratories.
- Secret military installations.
- High-risk radiation zones.
- Faction-controlled settlements.
- Procedurally generated encounter locations.
- Secret boss arenas.
- Underground transportation networks.

Introduce at least three distinct dungeon types with their own enemy populations, loot, hazards and objectives.

Add fast-travel points that must be discovered and activated.

Improve environmental storytelling with abandoned terminals, collectible logs and NPC dialogue.

## Phase 10: Boss encounters and intelligent enemies

Add at least three new bosses with distinct combat mechanics.

Example bosses:

- Leviathan: A massive mobile combat machine.
- The Architect: An intelligent AI that changes battlefield conditions.
- Void Reaper: A high-speed boss using stealth, teleportation and decoys.

Implement:

- Multiple attack phases.
- Clearly telegraphed attacks.
- Environmental combat interactions.
- Summoned reinforcements.
- Adaptive difficulty.
- Cooperative boss scaling.
- Distinct rewards.
- Cinematic introductions.

Improve existing enemies with:

- Tactical cover selection.
- Flanking.
- Squad formations.
- Coordinated attacks.
- Retreat and regroup behavior.
- Threat prioritization.
- Class-specific counter-strategies.

Implement bounded adaptive AI that responds to repeated player strategies without requiring external AI services.

## Phase 11: Premium UI and user experience

Redesign and improve the interface.

Include:

- Animated main menu.
- Character creation screen.
- Character selection screen.
- Multiplayer lobby.
- Matchmaking or room browser.
- Interactive inventory.
- Equipment comparison.
- Character statistics.
- Skill tree.
- Faction diplomacy screen.
- Global territory map.
- Marketplace.
- Achievement gallery.
- Match history.
- Leaderboards.
- Graphics settings.
- Audio settings.
- Keybinding customization.
- Accessibility options.

Ensure every visible button performs its intended function.

Add loading states, helpful error messages and connection status indicators.

Support different desktop resolutions and prevent interface elements from obstructing gameplay.

## Phase 12: Persistent progression

Implement:

- Multiple character save slots.
- Character experience and levels.
- Unlockable cosmetic rewards.
- Achievement tracking.
- Campaign progress.
- Match statistics.
- Weapon mastery.
- Class mastery.
- Persistent settings.
- Save export and import.

Introduce a versioned save schema.

Existing version 1.0 saves must either migrate safely or remain available through a clearly documented compatibility mechanism.

Do not silently overwrite or delete existing player saves.

Online player progression must use server-side persistence rather than trusting browser localStorage.

SQLite is acceptable for a self-hosted server.

## Phase 13: Audio and immersion

Improve the game's sound design.

Implement:

- Dynamic combat music.
- Different exploration soundtracks.
- Positional sound.
- Weapon-specific audio.
- Vehicle engine sounds.
- Environmental ambience.
- Boss battle music.
- Ability sound effects.
- Character interaction sounds.
- Configurable music, effects and interface volumes.

All sounds must use original, procedural or appropriately licensed assets.

## Phase 14: Performance and scalability

Optimize the application using appropriate techniques:

- Spatial partitioning.
- Object pooling.
- Render culling.
- Texture atlases.
- Efficient pathfinding.
- Batched rendering where supported.
- Interest management for multiplayer.
- Delta-based network snapshots.
- Reduced network update sizes.
- Memory management.

Add an optional diagnostics overlay showing:

- FPS.
- Frame time.
- Active entity count.
- Simulation tick rate.
- Network latency.
- Network traffic.
- Connected players.
- Loaded map regions.

Stress-test with increasingly large enemy populations.

Target 60 FPS in normal desktop gameplay and evaluate performance with 100, 250 and 500 active enemies.

Report actual measured performance, test conditions and limitations. Do not claim graphical performance based solely on headless simulation.

## Phase 15: Automated testing

Retain the existing automated tests and add new coverage.

Use Playwright for real browser testing when available.

Required test scenarios:

1. Existing version 1.0 gameplay regression tests.
2. Character creation and customization persistence.
3. All six character classes and their abilities.
4. Multiplayer room creation and joining.
5. Two independent browser clients joining the same match.
6. Player movement synchronization.
7. Server-authoritative damage validation.
8. Match completion and scoring.
9. Player disconnection and reconnection.
10. Cooperative mission progression.
11. Faction simulation stability.
12. Vehicle movement and destruction.
13. Economy transaction consistency.
14. Duplicate transaction rejection.
15. Existing save migration.
16. Save export and import.
17. Browser reload persistence.
18. UI layout at 1280x720, 1920x1080 and 2560x1440.
19. Fullscreen mode.
20. Sustained gameplay and performance testing.

Simulate network latency and packet disruption where practical.

Test malformed network messages and invalid client actions.

Fix regressions before marking features complete.

If browser testing is unavailable, explicitly record the affected tests as unverified.

## Phase 16: Build and distribution

Maintain two delivery options:

### Offline edition

- Standalone browser game.
- No backend required.
- Existing campaign and survival modes.
- AI-based practice matches.
- Local character progression.
- Offline-compatible assets.

### Online edition

- Browser-based client.
- Self-hosted multiplayer server.
- Real-time PvP and cooperative modes.
- Server-side match validation.
- Persistent online data.
- Clear setup instructions.

Provide documented commands for:

- Installing dependencies.
- Building the project.
- Running the development client.
- Starting the multiplayer server.
- Running automated tests.
- Building the standalone offline edition.

Avoid paid API dependencies.

## Phase 17: Implementation tracking

Maintain V2_IMPLEMENTATION_STATUS.md throughout development.

For every requirement, record:

- Requirement identifier.
- Implementation status.
- Relevant source files.
- Test coverage.
- Verification results.
- Known limitations.

Use the following statuses:

- Not Started.
- In Progress.
- Implemented.
- Tested.
- Partially Implemented.
- Blocked.
- Failed.

Do not claim that a feature is tested without actual verification.

## Final delivery requirements

- Deliver a working upgrade, not a design proposal.
- Preserve the original game and existing functionality.
- Avoid placeholders, fake multiplayer, fake leaderboards and nonfunctional menus.
- Implement features as interconnected gameplay systems.
- Prioritize complete vertical slices over incomplete feature demonstrations.
- Run tests after each major implementation milestone.
- Keep changes modular and maintainable.
- Update README.md, SUMMARY.md and CHECKLIST.md.
- Provide the final test results.
- Document measured performance.
- Document unresolved bugs honestly.
- Provide instructions for launching both editions.

Work autonomously within the available permissions.

If the entire specification cannot be completed within one execution session, finish a coherent, playable milestone, preserve all implementation progress and document the exact next steps.

Do not stop after planning.

Begin by auditing the existing game and establishing the regression baseline. Then proceed with implementation.
