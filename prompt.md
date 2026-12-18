# DEVELOPMENT CHALLENGE: NEON GENESIS — THE LAST FRONTIER

Act as a senior AAA game developer, software architect, gameplay engineer, UI/UX designer, and technical artist.

Your objective is to design and develop a complete, highly polished, interactive browser-based game called **NEON GENESIS: The Last Frontier**.

Do not create a basic prototype, static website, or simplified game demonstration. Build a genuinely playable game with interconnected gameplay mechanics, intelligent systems, immersive visuals, and meaningful progression.

You have creative freedom over implementation decisions, but the final product must satisfy the following requirements.

## 1. Game concept

Create a futuristic, procedurally generated, cyberpunk open-world survival game set in the year 2189.

Human civilization has collapsed after an artificial intelligence rebellion. The player controls one of the last surviving human commanders and must explore an abandoned futuristic city, collect resources, fight hostile machines, establish a base, develop technology, and restore civilization.

The game should combine elements inspired by:

- GTA: Open-world exploration.
- Factorio: Resource management and automation.
- Age of Empires: Base building and strategic decision-making.
- Cyberpunk 2077: Futuristic visual aesthetics.
- Civilization: Technology and progression systems.
- Vampire Survivors: Dynamic enemy encounters.

Develop an original experience rather than directly copying these games.

## 2. Technical requirements

- Use HTML5, CSS3, JavaScript or TypeScript.
- Use Canvas, WebGL, or Three.js for game rendering.
- No backend server, paid APIs, authentication, or API keys.
- All core gameplay must execute within the browser.
- Prefer procedurally generated assets where practical.
- Use delta-time-based movement and a fixed-timestep simulation where appropriate.
- Implement efficient rendering, collision detection, object pooling, and spatial partitioning.
- Target 60 FPS on a typical modern desktop browser.
- Support responsive screen sizes.
- Implement persistent save and load functionality using IndexedDB or localStorage.
- Organize the code into modular, maintainable systems.
- Provide a working launch method with clear instructions.

## 3. Procedurally generated open world

Implement a large, explorable world with multiple regions:

- Abandoned futuristic cities.
- Industrial zones.
- Radioactive wastelands.
- Underground laboratories.
- Forests and overgrown ruins.
- Enemy-controlled military facilities.
- Hidden resource deposits.
- Secret exploration locations.

The world must include:

- Seed-based procedural generation.
- Chunk-based world loading.
- Fog of war.
- Discoverable locations.
- Environmental obstacles and collision detection.
- Dynamic weather.
- Day and night cycles.
- Randomized environmental events.
- Region-specific enemies and resources.
- A functioning interactive minimap.

The same world seed must generate the same initial world layout.

## 4. Player mechanics

Implement a responsive player-control system featuring:

- Walking, running, sprinting, and dodging.
- Mouse-based aiming.
- Melee and ranged combat.
- Health, stamina, energy, and shield systems.
- Inventory management.
- Weapon switching.
- Character upgrades.
- Experience points and leveling.
- Equipment with differentiated attributes.
- Character death and respawning with meaningful consequences.

Suggested controls:

- WASD: Movement.
- Mouse: Aim.
- Left click: Attack.
- Right click: Secondary ability.
- Space: Dodge.
- Shift: Sprint.
- E: Interact.
- I: Inventory.
- B: Building mode.
- M: World map.
- Esc: Pause menu.

## 5. Intelligent enemy AI

Develop enemies that behave intelligently rather than simply following the player.

Include at least six enemy classes:

- Scout drones.
- Heavy combat robots.
- Sniper machines.
- Swarm units.
- Stealth assassins.
- Elite boss machines.

Implement:

- A* pathfinding or an equivalent navigation algorithm.
- Patrol behavior.
- Enemy vision and detection ranges.
- Attack and retreat decisions.
- Line-of-sight detection.
- Obstacle avoidance.
- Group coordination.
- Defensive positioning.
- Reinforcement behavior.
- Difficulty scaling based on player progression.

Use finite-state machines, behavior trees, or utility-based decision-making.

Enemies must respond differently to environmental conditions, player actions, and nearby allies.

## 6. Combat system

Create satisfying, skill-based combat with:

- Multiple weapon categories.
- Projectile physics.
- Different firing rates and damage profiles.
- Critical hits.
- Area-of-effect attacks.
- Explosions.
- Status effects.
- Shield absorption.
- Enemy health bars.
- Floating damage indicators.
- Hit feedback.
- Particle effects.
- Screen shake.
- Boss battles with multiple attack phases.

Combat should require movement, timing, resource management, and tactical decision-making.

## 7. Base building and automation

Allow players to construct and upgrade their own futuristic settlement.

Available structures should include:

- Command center.
- Power generators.
- Resource extractors.
- Storage facilities.
- Defensive walls.
- Automated turrets.
- Research laboratories.
- Medical stations.
- Robot production facilities.
- Shield generators.

Implement:

- Grid-based building placement.
- Valid and invalid placement previews.
- Construction resource requirements.
- Electrical power generation and consumption.
- Resource production over time.
- Building upgrades.
- Automated defensive systems.
- Building damage and destruction.
- Enemy raids against the player's base.

Buildings must interact through a functioning power and resource economy.

## 8. Resource and crafting system

Introduce at least six resources:

- Metal.
- Energy.
- Crystals.
- Electronic components.
- Fuel.
- Rare technology fragments.

Resources should be obtainable through exploration, combat, mining, dismantling, and automated production.

Build a functional crafting system with:

- Crafting recipes.
- Resource validation.
- Weapon crafting.
- Equipment upgrades.
- Building materials.
- Consumable items.
- Rare equipment.
- Inventory capacity limitations.

Resource transactions must never produce negative balances or duplicate items unintentionally.

## 9. Technology tree

Create an interactive technology tree with at least 20 unlockable technologies across multiple branches:

- Combat.
- Defense.
- Engineering.
- Automation.
- Energy.
- Artificial intelligence.

Technologies must have prerequisites, costs, unlock conditions, and meaningful gameplay effects.

Examples include:

- Plasma weapons.
- Autonomous defense drones.
- Advanced energy reactors.
- Nanotechnology healing.
- Adaptive armor.
- Long-range scanners.
- Automated mining.
- Orbital strike abilities.

The technology tree must be fully functional, not merely decorative.

## 10. Dynamic mission system

Implement a mission system supporting:

- Main story missions.
- Side quests.
- Exploration objectives.
- Resource collection missions.
- Rescue operations.
- Base defense missions.
- Boss encounters.
- Random world events.

Mission progress must update automatically based on player actions.

Include a complete gameplay progression loop with a reachable victory condition and the option to continue playing afterward.

## 11. Dynamic world simulation

Create an environment that feels alive.

Include:

- Dynamic weather transitions.
- Time-dependent enemy behavior.
- Increased threats during nighttime.
- Resource regeneration where appropriate.
- Enemy faction expansion.
- Random ambushes.
- Traveling merchants or trading stations.
- Environmental hazards.
- Scheduled enemy raids.
- Difficulty that increases over time without making the game unfair.

World systems should interact logically. For example, damaged generators should reduce available power and may disable dependent defensive structures.

## 12. User interface and experience

Create a premium, futuristic, AAA-inspired interface.

Include:

- Animated main menu.
- New game and continue game options.
- Difficulty selection.
- Game settings.
- Player HUD.
- Health, shield, stamina, and energy indicators.
- Resource dashboard.
- Interactive minimap.
- Inventory screen.
- Crafting interface.
- Technology tree.
- Mission tracker.
- Building menu.
- Pause menu.
- Game-over screen.
- Victory screen.
- Contextual tooltips and notifications.

Use a consistent cyberpunk visual identity featuring dark metallic surfaces, neon cyan and magenta accents, holographic effects, smooth transitions, and readable typography.

The interface must feel like a real video game rather than a standard web dashboard.

## 13. Graphics and visual effects

Prioritize visually impressive gameplay.

Implement:

- Dynamic lighting.
- Neon glow effects.
- Animated environmental elements.
- Particle systems.
- Bullet trails.
- Explosions.
- Rain and fog.
- Moving shadows.
- Smooth camera movement.
- Camera zoom.
- Animated character movement.
- Distinct enemy designs.
- Destructible objects where practical.
- Layered environmental details.

Avoid using plain rectangles as the primary representation of characters, buildings, and environments.

Create visually differentiated assets using procedural graphics, vector shapes, generated textures, or suitable available assets.

## 14. Audio system

Implement browser-compatible sound effects and music using the Web Audio API or bundled assets.

Include:

- Weapon sounds.
- Explosion sounds.
- Footsteps.
- Environmental ambience.
- Interface feedback.
- Enemy alerts.
- Background music.
- Separate volume controls for music and sound effects.
- Mute functionality.

Respect browser audio autoplay restrictions.

## 15. Save and load system

Persist all significant game state:

- World seed.
- Player position.
- Player statistics.
- Inventory.
- Unlocked technologies.
- Constructed buildings.
- Mission progress.
- Resource quantities.
- World modifications.
- Game time and settings.

Include automatic saving and manual saving.

Reloading the browser must restore the saved game correctly.

Handle missing, corrupted, or incompatible save data gracefully.

## 16. Performance and reliability

The game must:

- Avoid unnecessary memory allocations inside the game loop.
- Remove inactive projectiles and particles.
- Avoid rendering objects outside the visible area when appropriate.
- Handle large numbers of active entities efficiently.
- Prevent duplicate event listeners.
- Pause correctly when the pause menu is opened.
- Handle browser resizing without breaking gameplay.
- Avoid crashes, infinite loops, and critical console errors.
- Prevent invalid resource transactions and building placements.

Provide an optional developer debug panel displaying FPS, entity counts, simulation time, player coordinates, and loaded world chunks.

## 17. Additional advanced features

Implement the following where feasible without compromising core functionality:

- Dynamic enemy difficulty director.
- Friendly companion drones.
- Equipment rarity system.
- Procedural loot generation.
- Achievements.
- Multiple boss encounters.
- NPC dialogue system.
- Trading economy.
- Replayable world seeds.
- Accessibility settings.
- Interactive tutorial.
- Time-limited survival mode.

## 18. Architecture and development process

Before implementation, internally determine:

- Game architecture.
- Entity and component structure.
- Rendering pipeline.
- Game-state management.
- AI architecture.
- World-generation algorithm.
- Collision system.
- Resource economy.
- Save-data structure.
- Performance strategy.

Then proceed directly to implementation without waiting for approval.

Do not stop after providing a development plan.

## 19. Acceptance criteria

The final game must demonstrate that:

1. A player can start a new game from the main menu.
2. The player can explore a procedurally generated world.
3. Movement, combat, and collision detection function correctly.
4. Enemies navigate obstacles and change behavior based on circumstances.
5. Resources can be collected, spent, and produced.
6. Buildings can be constructed, upgraded, damaged, and destroyed.
7. Researching technologies produces real gameplay changes.
8. Missions can be accepted, progressed, and completed.
9. Enemy raids create meaningful defensive challenges.
10. The player can engage in and defeat a multi-phase boss encounter.
11. Game progress survives a browser reload.
12. The player can reach a meaningful victory condition.
13. The game remains responsive during substantial combat encounters.
14. All major buttons and menus are functional.
15. The game has no critical runtime errors during normal gameplay.

## 20. Final delivery instructions

- Build the actual working game in the available coding environment.
- Create all necessary source files.
- Do not provide pseudocode, incomplete functions, TODO placeholders, or nonfunctional UI.
- Do not substitute screenshots or mockups for gameplay.
- Do not claim features are implemented unless they actually function.
- Run and test the game using available browser and execution tools.
- Identify and fix discovered issues.
- If testing tools are unavailable, clearly distinguish untested behavior from verified functionality.
- Provide simple launch instructions.
- Include a concise feature summary, architecture explanation, and known limitations.
- Prioritize complete, interconnected gameplay over a larger number of superficial features.

Make independent technical and creative decisions wherever necessary.

Your goal is to demonstrate the maximum capability of an advanced AI coding agent by delivering an impressive, playable, technically sophisticated browser game.

**Do not merely explain how to build the game. Build it.**
