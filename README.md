# Neon Genesis 2.0 · Rise of the Factions

This checkout contains both editions. In the original workspace, run commands in `development/` on `feature/rise-of-the-factions`. The separate stable checkout and tag `v1.0.0` contain the original game.

## Play offline

Open **NeonGenesis.html** in a modern desktop browser. The game, artwork, font and procedural audio are embedded. Select **New game**, choose a class and call sign, adjust your appearance, choose a mode and press **Deploy**. Choose **Multiplayer → Launch practice** for local matches with explicitly labeled AI. Haven defense practice is solo.

For consistent local storage use Node.js 24 and run `npm run dev`. Open [localhost on port 3001](http://localhost:3001). The static server reads the checked-in client. `npm start` serves it on port 3000. Both use the browser build already in this checkout.

## Play online

Use Node.js 24 with built-in SQLite. From this folder run

```sh
npm ci
npm run online
```

1. Open [the online edition](http://localhost:3002) on the host. Each player needs a separate browser profile or device. The guest identity lives in that profile. Enter a call sign under **Multiplayer** before the first connection. Subsequent sessions recover the server identity.
2. Select **Connect to server**. The host chooses a mode and arena and can enable private invitations, AI fill or friendly fire. Click **Create**. Other guests refresh public rooms or enter the eight-character invite code.
3. Each guest selects **Ready**. The host selects **Launch match**. Without AI fill, Duel requires two players, Team Deathmatch six, Battle Royale two to eight, and Haven defense one to four. AI fill applies only to PvP. A three-second countdown starts the match.
4. Use movement keys and aim with the mouse. Hold left click to shoot. In Haven defense, build a turret with B for 20 shared metal. Press and hold E near a downed player to revive them or near the central structure to repair it with personal metal. Use the left-side buttons to transfer or deposit five metal. Survive five waves and defeat the boss. Escape leaves a match, which forfeits a duel.
5. A lost connection reserves your seat for 30 seconds. Reconnection uses the server-issued guest token. Reopen the same address with the same profile and reconnect if necessary. A disconnected avatar remains vulnerable.

**LAN.** Start one online server. Other devices open `http://HOST-LAN-IP:3002` with the host's LAN address. Permit inbound traffic for that port on the trusted private network. The browser derives the WebSocket URL from the page address.

### Deploy the multiplayer branch

1. In Render, create a Blueprint from main using render.yaml. This provisions one free web service. Profiles and match history are temporary and can disappear on sleep, restart, or redeploy.
2. For the Vercel Production environment, set ARENA_URL to **wss://YOUR-RENDER-HOST.onrender.com/arena**, using the actual public hostname Render assigned. Use the repository root (.) and the Other framework preset. The build and output settings are in vercel.json.
3. Redeploy main after setting ARENA_URL. Open the deployment in two browser profiles, connect under Arena network, create a room in one and join from the other. If ARENA_URL is unset, the campaign and practice modes remain available.
4. Set the GitHub Actions repository variable ARENA_HEALTH_URL to https://YOUR-RENDER-HOST.onrender.com/healthz. The scheduled workflow sends a small GET every ten minutes. GitHub can delay scheduled jobs. Continuous uptime uses most of Render’s shared monthly free hours.

**Public hosting.** Deploy the project on a persistent Node host, install with `npm ci --omit=dev` when using the committed build, and start `npm run online`. Set `PORT` and point `NEON_DB` to a writable persistent SQLite path. Route HTTPS to that process and pass WebSocket upgrades on `/arena` through the reverse proxy. Use one process per server. Rooms are in memory and restart with the process. Back up the database including WAL data or stop the service before copying. Limit external traffic at the proxy. Test two different devices before inviting players. A static frontend can connect to a separately hosted arena server. Public deployment and capacity have not been verified here.

The host advances matches at 25 Hz and accepts bounded movement, aim, action flags and transfer requests. It calculates damage, inventory, collisions and results. Snapshots omit unchanged fields, cull distant shots and loot, and refresh fully once per second. Clients predict local movement, reconcile acknowledged inputs and interpolate remote players. SQLite stores hashed guest credentials, match history and XP. Deleting browser data loses the guest token. There is no password or account recovery service.

## First deployment

1. Follow the gold ring to three glowing deposits and press E near each. Shoot wrecks or collect enemy drops for extra metal. Steel Reserve counts metal actually collected in the field.
2. Press B to build a generator, extractor, turret and research lab on clear ground near Haven. Approach a structure and press E to manage it. Power is allocated in construction order and a damaged generator loses output.
3. Research with T. Follow the eastern road to rescue Mira at Vault 06. Activate the northern Spire and defeat ARCHON. Return to the command center, press E to begin the final defense if required, and transmit after repelling a raid.
4. Continue exploring after victory. In Survival, defend your position for ten minutes. Death costs 15% of each resource and restarts the Survival timer.

Visit Relay Market southwest of spawn or a faction settlement to exchange supplies and equipment. Use P to aid or sabotage factions, see their holdings and track expeditions. At +25 reputation friendly settlements support you with defensive fire. Walk north from Haven to activate the first train station. Activate another station in person before travelling between them.

Track Hull Nine, Deep Helix or Black Vault. Activate the beacon with E. Recover recorders, purge numbered relays in order or defeat nearby vault sentries to release the locks. Keep moving around hazard circles, avoid the marked impact zone, and defeat the guardian. Travelling beyond 700 units abandons the expedition. Check the journal for recovered logs.

## Keyboard and mouse

| Default | Action |
| --- | --- |
| WASD, Shift, Alt, Space | Move, sprint, walk, dodge |
| Mouse, left click, right click | Aim, attack, EMP |
| 1–5, R, hold and release G | Starter weapon shortcuts, reload, charged strike |
| N, Y, Q | Place a mine, execute a nearby machine below 28% health, orbital strike after research |
| E, H, F | Interact, medkit, power cell |
| Z, X, L, U | Three class skills and ultimate |
| I, K, O, V, P | Arsenal, operator progression, garage, board or exit, diplomacy |
| C, B, T, J, M | Craft, build, research, missions, map |
| Wheel, Esc, F3 | Zoom, pause or back, diagnostics |

Use **Arsenal** for all 20 weapons, comparisons, attachments, ammunition and repairs. The Vektor reloads from unlimited reserves. Use **Operator** to spend skill points, with another point every 100 class XP and a color reward at level 3. Order vehicles from clear ground. Nearby vehicles can be repaired, refueled, repainted and loaded with spare metal. Use **Settings** for keyboard swaps, graphics quality, resolution, motion, contrast and audio. Hints display the defaults.

## Saves and upgrades

**Characters** exports a selected slot as JSON and imports a valid file into a free slot. Each new deployment gets its own slot, up to 64 subject to browser quota. Autosaves run every 30 simulation seconds and on page exit, death and victory. Esc offers manual save. The game writes `neon.2189.v2` and numbered slots. The legacy `neon.2189.v1` key is read only. Selecting a legacy save copies it as a Titan, keeping the old character available in 1.0. Local saves and settings belong to the current origin, including port, and profile. File storage varies across browsers. To migrate a 1.0 save, serve 2.0 on the original origin in the same profile or import an exported JSON file. Keep backups before changing hosts. Online match XP is separate from campaign progression.

## Build and test

| Command | Purpose |
| --- | --- |
| `npm ci` | Install locked dependencies, including ws and Happy DOM |
| `npm run build` | Bundle src/main.js into game.js and regenerate NeonGenesis.html |
| `npm run offline` | Full standalone build |
| `npm run pack` | Repackage the existing JS with updated styles or assets |
| `npm run dev` | Static development server on 3001 |
| `npm run online` | Game and multiplayer service on 3002 |
| `npm test` | Regression, expansion, WebSocket stream, SQLite and packaged DOM tests |
| `npm run bench` | 100, 250 and 500 active enemies with no graphics |
| `npm run test:browser` | Optional Playwright suite with the online service running |

The build runs esbuild 0.27.7 through npm exec. The first build requires registry access or an existing binary. To build offline with a local executable use `ESBUILD_BINARY_PATH=/path/to/esbuild npm run build`. Rebuild after source edits and reload the browser. No paid services are required.

For optional graphical testing, run `npm install --no-save --package-lock=false playwright` and `npx playwright install chromium`. Start `NEON_DB=:memory: npm run online` in one terminal and run `npm run test:browser` in another. Set `HEADED=1` for a visible browser. The smoke test checks three desktop sizes, persistence, fullscreen and two browser contexts. See [SUMMARY.md](SUMMARY.md) for measured results and limitations and [V2_IMPLEMENTATION_STATUS.md](V2_IMPLEMENTATION_STATUS.md) for requirement coverage.

The original brief is preserved as prompt.md. The expansion brief is UPGRADE_V2.md. The title illustration was generated for this project. The embedded Geist font uses the SIL Open Font License in assets/geist-LICENSE.
