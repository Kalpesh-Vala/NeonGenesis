# NEON GENESIS — The Last Frontier

## Play

Open **NeonGenesis.html** in a modern desktop browser with a keyboard and mouse. The file contains the game, title illustration, font and sound engine. No installation, account or network connection is required. The project’s **index.html** also works when kept alongside game.js, style.css and assets/.

For a stable browser storage origin, run `npm start` from this folder with Node.js installed and open **http://localhost:3000**. The optional static server uses only Node's standard library. Use `node server.js 8080` to select a different port.

Select **New game**, pick a difficulty and mode, then **Deploy**. Keep the seed to replay that layout. New deployments replace the single local save. Use the same browser profile and address to continue. Local-file storage varies by browser, and switching from a file to localhost will use a different save. Gameplay saves every 30 simulated seconds, when leaving the page, at death and at victory. Esc opens manual saving. A storage warning means the browser could not persist the game.

## First deployment

1. Follow the gold ring to a glowing deposit, move close and press E. Salvage three deposits. Shoot rusted wrecks for extra materials.
2. Press B, choose a generator and click a cyan tile near Haven. Add an extractor, turret and research lab. Move close to a structure and press E to repair or upgrade it. Generators lose output as they take damage. Consumers draw power in construction order.
3. Research a technology with T. Follow the eastern road underground to rescue Mira at Vault 06. Activate the northern Spire and defeat ARCHON. Dodge between volleys and save EMP for reinforcements.
4. Return to your command center. If you have yet to repel a raid, E starts the final defense. Secure the core, then press E there to transmit. Free play remains available after victory.

The optional western WARDEN encounter, six contracts and hidden caches offer additional rewards. Visit Relay Market southwest of Haven to exchange metal for supplies. Eliminate relay guards and press E at the beacon to reclaim machine territory. In Survival, stay alive for ten minutes. Respawning restarts that timer. Death costs 15% of each resource, rounded down.

## Controls

| Input | Action |
| --- | --- |
| WASD, Shift, Alt | Move, sprint, walk |
| Mouse, left click, right click | Aim, attack, EMP |
| Space, Q | Dodge, orbital strike after research |
| 1–5 | Equip rifle, blade, scattergun, plasma lance or railgun |
| E, H, F | Interact, use medkit, use power cell |
| I, C, B, T | Arsenal, crafting, construction, technology |
| J, M | Mission log, world map |
| Click minimap, click world map | Open map, set waypoint |
| Wheel | Camera zoom |
| Esc | Cancel placement, close a panel, pause or resume |
| F3 | Toggle simulation statistics |

## Project structure

- `src/main.js` connects browser input, animation frames, pause state and storage. The simulation steps at 60 Hz with bounded catch-up after slow frames.
- `src/game.js` coordinates progression, the event director, save validation and world streaming. `src/data.js` defines buildings, recipes, technologies, enemies, quests and landmarks.
- `src/world.js` generates seeded 8×8-tile chunks, indexes collision cells, tests visibility and computes bounded A* paths. Distant terrain unloads while settlements stay active.
- `src/combat.js` handles the commander, machine behavior, bosses, drones, turrets, damage and reusable projectile and effect pools. `src/economy.js` handles inventory, transactions, research and power.
- `src/render.js` draws cached ground layers, animated vector sprites, effects and both maps with Canvas 2D. `src/ui.js`, `src/icons.js` and `style.css` provide menus and the HUD. `src/audio.js` synthesizes music and effects with Web Audio after interaction.

## Development and verification

Use Node.js 24 for the included development commands. The shipped game has no runtime dependencies.

- `npm ci` installs the test dependencies. Run `npm test` for the simulation and DOM suite.
- `npm run build` bundles the source with esbuild 0.27.7 via npx and regenerates the portable HTML. The first build needs npm registry access or a cached copy of esbuild. `npm run pack` only repackages the current game.js, styles and assets.
- The tests play the campaign on Commander and ten minutes of Survival on Explorer. Other tests cover navigation, the secondary boss, construction and power loss, resource invariants, research, death, save round trips, corrupt data, menu input and a stress encounter starting with 120 enemies.

## Limitations

The world has finite borders. Districts and campaign landmarks occupy fixed locations, with procedural obstacles, encounters and deposits. The lab district shares the world coordinate system. Fog of war is shown on the maps. Saves omit in-flight shots, short-lived effects and camera position. The game is designed for a desktop keyboard and mouse.

The development sandbox had no runnable graphical browser and blocked listening sockets. The packaged script ran in Happy DOM with instrumented Canvas calls. Selected scene draws were replayed with Cairo for visual inspection. Audio tests exercised scheduling against a mock context. Browser-specific layout, audible output, fullscreen, actual browser reload persistence and displayed frame rate remain unverified.

The original project brief is preserved as prompt.md. The title illustration was generated for this project. The bundled Geist typeface is distributed under the SIL Open Font License in assets/geist-LICENSE.
