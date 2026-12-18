# Neon Genesis — The Last Frontier

**Version 1.0.0 · Project summary · 18 December 2026**

Neon Genesis is a single-player, top-down survival game for desktop browsers. In 2189, a human commander returns to a machine-controlled city to rebuild Haven and restore the communications network.

**Play offline** by opening [NeonGenesis.html](NeonGenesis.html). Select **New game**, choose a mode and difficulty, then select **Deploy**. The standalone file includes the artwork, font, game code and audio engine. Use a keyboard and mouse.

## What you can play

- **Campaign.** Salvage supplies, build a powered settlement, research technology, rescue Mira and defeat ARCHON. Repel a raid and transmit the reboot from Haven. You can keep exploring after victory.
- **Survival.** Stay alive for ten minutes through escalating raids. Respawning restarts the survival timer.
- **Optional objectives.** Take six contracts, hunt the WARDEN boss, discover hidden caches, reclaim machine territory and earn achievements. Both modes offer Explorer, Commander and Veteran difficulty.

## Features

| System | What it does |
| --- | --- |
| Exploration | Six district types, seeded terrain, day and night, changing weather, radiation hazards, ambushes, supply drops, map fog and waypoints |
| Combat | Five weapons, dodge, EMP, orbital strikes, shields, critical hits, status effects and two bosses with three phases each |
| Enemy behavior | Machines patrol, check sight lines, navigate obstacles, retreat, call reinforcements and raid settlements |
| Settlement | Ten structure types with placement previews, upgrades, repairs and dismantling. Damage to generators can disable defenses |
| Economy | Six resources, mining, trading, crafting, inventory limits, automatic extraction, turrets and companion drones |
| Progression | Character levels, equipment upgrades and 24 technologies across six research branches |
| Interface | Animated title screen, health and resource displays, interactive minimap, mission tracker, field manual, audio controls, high contrast and reduced motion |
| Saves | One local save slot, manual saves from the pause menu and autosaves every 30 seconds of play |

## Bugs and limitations

**Fixed — shortcut bar obscured the character.** The seven shortcut buttons previously stacked vertically through the center of the screen. Both editions now place them in a single horizontal row at the bottom. An automated test checks the layout rules. Visual confirmation on a range of real screens is still pending.

**Open — Steel reserve contract wording.** The contract asks for 60 metal “from the field,” but only metal mined from deposits advances the counter. In a simulation, collecting six metal from enemy loot raised inventory from 40 to 46 while contract progress stayed at zero. To finish the contract, approach glowing deposits and press **E** with space available in storage.

**Save precautions.** Starting a new deployment replaces the existing save. Continue using the same browser profile and launch address. Opening the local file and using localhost can produce separate saves. In-flight projectiles, temporary visual effects and camera position reset when loading.

**World and controls.** The map has finite borders. District locations and story landmarks stay fixed across seeds while obstacles, deposits and encounters vary. The underground lab occupies a district on the same map. The game requires a keyboard and mouse.

## Verification

**All 15 automated tests passed** in the latest `npm test` run. The suite completed the campaign on Commander and ten minutes of Survival on Explorer. It also checked boss phases, navigation, resource accounting, power loss, save recovery, menus, shortcut layout rules and the standalone package.

The stress test started with 120 enemies and ran 360 simulation steps without rendering. It does not measure displayed frame rate. The development environment lacked a graphical browser and blocked local server sockets. Browser layout, fullscreen, audible playback, persistence across a real browser reload and the 60 FPS target still need verification on a desktop browser.

## Project files

The game uses JavaScript, Canvas 2D and Web Audio. The simulation runs at 60 fixed steps per second. The source modules in [src/](src/) handle terrain generation, combat, economy, progression, rendering, input and sound.

- [README.md](README.md) contains controls, launch alternatives, architecture and build instructions.
- [CHECKLIST.md](CHECKLIST.md) tracks implementation and verification against the original [project brief](prompt.md).
- [tests/](tests/) contains the campaign, systems and interface tests.
