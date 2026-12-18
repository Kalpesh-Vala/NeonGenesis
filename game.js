(() => {
  // src/data.js
  var goods = ["Metal", "Energy", "Crystals", "Components", "Fuel", "Fragments"];
  var icons = ["metal", "bolt", "gem", "chip", "fuel", "cube"];
  var colors = ["#c3d6f5", "#25f8ff", "#dc86ff", "#ffab4e", "#91ed87", "#ff5f95"];
  var weapons = [
    ["Vektor rifle", 19, 0.145, 0, "Standard", "Unlimited rounds \xB7 sustained fire"],
    ["Arc blade", 65, 0.38, 0, "Standard", "Wide melee sweep \xB7 restores 6 energy"],
    ["Scattergun", 18, 0.59, 5, "Uncommon", "Seven kinetic pellets per shot"],
    ["Plasma lance", 86, 0.46, 12, "Rare", "Explosive rounds \xB7 slows machines"],
    ["Helix railgun", 170, 0.61, 17, "Legendary", "High velocity \xB7 triple critical chance"]
  ];
  var buildings = [
    // label, hp, power supply or demand, cost, description, icon
    ["Command center", 900, 2, [55, 10, 0, 10], "Respawn point and grid core. Rebuild if destroyed.", "home"],
    ["Power generator", 300, 10, [20, 0, 0, 3], "Powers structures and generates energy cells.", "bolt"],
    ["Extractor", 240, -2, [18, 4, 0, 3], "Mines metal and the closest deposit within 4 tiles.", "pick"],
    ["Storage depot", 310, 0, [22, 0, 0, 2], "Expands each stock limit by 100 and pack by 4.", "box"],
    ["Barricade", 620, 0, [6], "Armored wall. Stops movement and enemy fire.", "wall"],
    ["Auto turret", 270, -3, [24, 5, 1, 4], "Targets machines within 440 units.", "aim"],
    ["Research lab", 270, -3, [28, 6, 2, 5], "Connect to power to unlock research tiers 2\u20134.", "flask"],
    ["Medical bay", 240, -2, [24, 5, 2, 3], "Heals nearby commanders automatically.", "plus"],
    ["Robot factory", 340, -5, [44, 12, 4, 7, 4, 1], "Launches an escort drone and prints components.", "bot"],
    ["Shield tower", 250, -4, [30, 10, 5, 4], "Halves structure damage nearby and restores shield.", "shield"]
  ];
  var branches = ["Combat", "Defense", "Engineering", "Automation", "Energy", "Intelligence"];
  var tech = [
    ["Accelerator", "+20% weapon damage"],
    ["Plasma weapons", "Enables plasma lance"],
    ["Target lock", "+15% critical chance"],
    ["Orbital strike", "Q calls a strike for 60 energy"],
    ["Ceramic weave", "\u221218% incoming damage"],
    ["Adaptive armor", "+40 max shield"],
    ["Nanomedicine", "Regenerate 2 HP/s"],
    ["Phase shift", "Dodge costs half stamina"],
    ["Modular kits", "\u221220% metal for construction"],
    ["Exoskeleton", "+15% run speed"],
    ["Fortification", "\u221235% building damage"],
    ["Repair bots", "Buildings repair 3 HP/s"],
    ["Mining rigs", "+100% metal extraction"],
    ["Sentinels", "+40% turret damage"],
    ["Assembly line", "Extractors also produce components"],
    ["Drone swarm", "Two extra companions"],
    ["Capacitors", "+40 energy capacity"],
    ["Fusion cores", "+60% generator output"],
    ["Induction", "+60% energy recharge"],
    ["Overcharge", "EMP radius +80 and damage \xD72"],
    ["Long-range scan", "Wider fog reveal and cache detection"],
    ["Neural mesh", "+50% experience"],
    ["Defense drone", "One permanent escort"],
    ["Sabotage", "EMP freezes machines for 5s"]
  ];
  var researchCost = (i) => [[4, 6, 1], [8, 12, 3, 2], [14, 18, 5, 4, 0, 1], [20, 24, 6, 6, 2, 2]][i % 4];
  var recipes = [
    ["Medkit", "Restore 50 HP \xB7 H", [4, 4, 0, 1], "med"],
    ["Power cell", "Restore 65 energy \xB7 F", [0, 6, 1], "cell"],
    ["Alloy plates", "Refine fuel and components into 22 metal", [0, 0, 0, 3, 2], "alloy"],
    ["Scattergun", weapons[2][4], [25, 5, 0, 6, 2], 2],
    ["Plasma lance", weapons[3][4], [30, 15, 5, 6, 0, 1], 3],
    ["Helix railgun", weapons[4][4], [50, 20, 10, 10, 4, 4], 4],
    ["Weapon tuning", "+10% damage per rank \xB7 max 5", [20, 10, 2, 4], "tune"],
    ["Titan mesh", "+20 HP per rank \xB7 max 5", [20, 5, 1, 4, 2], "armor"],
    ["Aegis coil", "Rare \xB7 +30 shield per rank \xB7 max 3", [18, 12, 3, 3, 0, 1], "coil"]
  ];
  var enemies = [
    // name, health, speed, radius, vision, range, damage, delay, color
    ["Scout drone", 55, 106, 15, 395, 235, 9, 1.65, "#ff477e"],
    ["Siege mech", 206, 62, 24, 385, 178, 17, 2.15, "#ff853d"],
    ["Sniper", 72, 81, 16, 540, 450, 22, 3.1, "#f052ff"],
    ["Swarm", 30, 168, 11, 335, 33, 8, 0.93, "#ffcc46"],
    ["Specter", 98, 147, 16, 435, 45, 17, 1.38, "#aa79ff"],
    ["ARCHON", 1480, 78, 37, 790, 355, 15, 1.72, "#ff245c"],
    ["WARDEN", 850, 84, 31, 620, 300, 12, 1.8, "#faa23b"]
  ];
  var regions = [
    // name, ground, accent, enemies, resource
    ["Neon Ward", "#17293b", "#28dbff", [0, 0, 3, 2], 3],
    ["Iron Foundry", "#332630", "#ff9648", [1, 0, 1, 3], 0],
    ["Ash Expanse", "#303329", "#c2ef55", [3, 3, 4, 1], 4],
    ["Underground Labs", "#19263d", "#b38aff", [4, 2, 0, 4], 2],
    ["Verdant Ruins", "#112f32", "#53ef9b", [3, 0, 4, 3], 1],
    ["Citadel Zero", "#322136", "#ff437a", [1, 2, 4, 2], 5]
  ];
  var sites = [
    { x: 0, y: 0, name: "Haven", type: "base" },
    { x: -384, y: 192, name: "Relay Market", type: "trade" },
    { x: 2176, y: 0, name: "Vault 06", type: "rescue" },
    { x: 0, y: -2496, name: "Archon Spire", type: "boss" },
    { x: -2624, y: 128, name: "Iron Arena", type: "boss" },
    { x: -2560, y: -2624, name: "The lost archive", type: "secret" },
    { x: 2880, y: 2688, name: "Solar bunker", type: "secret" }
  ];
  var story = [
    ["Salvage run", "Recover three deposits with E."],
    ["First light", "Build a power generator with B."],
    ["Hold the line", "Build an extractor and an auto turret."],
    ["Neural link", "Power a research lab and unlock any technology with T."],
    ["Distress signal", "Reach Vault 06 in the eastern labs. Use E to free the engineer."],
    ["Sever the link", "Activate Archon Spire in the north with E. Defeat ARCHON."],
    ["Genesis", "Return to your command center and transmit the reboot with E."],
    ["The last frontier", "Humanity is online. Explore the frontier."]
  ];
  var quests = [
    ["Machine hunter", "Eliminate 12 machines", 12, "kills", [22, 10, 4, 6, 2, 1]],
    ["Survey team", "Discover four regions", 4, "regions", [28, 14, 3, 6, 2, 1]],
    ["Steel reserve", "Collect 60 metal from the field", 60, "metal", [0, 20, 6, 5, 4, 1]],
    ["Haven guard", "Repel one raid with your core intact", 1, "defenses", [40, 22, 6, 8, 6, 2]],
    ["Second signal", "Defeat WARDEN at the western Iron Arena", 1, "warden", [50, 30, 10, 12, 10, 5]],
    ["Data ghosts", "Find a hidden archive or bunker", 1, "secrets", [20, 10, 8, 10, 6, 4]]
  ];

  // src/world.js
  var TILE = 64;
  var SIZE = 512;
  var EDGE = 5088;
  var dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
  var clamp = (x, l, h) => Math.max(l, Math.min(h, x));
  var snap = (x) => Math.round(x / TILE) * TILE;
  var coordinate = (x) => Math.floor((x + 32) / SIZE);
  var key = (x, y) => x + "," + y;
  function hash(str) {
    let n = 2166136261;
    for (let i = 0; i < str.length; i++) n = Math.imul(n ^ str.charCodeAt(i), 16777619);
    return n >>> 0;
  }
  function random(seed) {
    return () => {
      seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
      return seed / 4294967296;
    };
  }
  function region(x, y) {
    const col = x < -1568 ? 0 : x >= 1504 ? 2 : 1, row = y < -1568 ? 0 : y >= 1504 ? 2 : 1;
    return [4, 5, 2, 1, 0, 3, 2, 4, 1][row * 3 + col];
  }
  var World = class {
    constructor(state) {
      this.s = state;
      this.chunks = /* @__PURE__ */ new Map();
      this.blocks = /* @__PURE__ */ new Map();
      this.near = [];
      this.index();
    }
    index() {
      this.blocks.clear();
      for (const c2 of this.chunks.values()) for (const b of c2.objects) if (b.solid && !this.s.broken[b.id]) this.blocks.set(b.id, b);
      for (const b of this.s.base) this.blocks.set(key(b.x, b.y), b);
    }
    generate(cx, cy) {
      const seed = hash(this.s.seed + ":" + key(cx, cy)), rand = random(seed), objects = [], spawn = [];
      for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
        let x = cx * SIZE + i * TILE, y = cy * SIZE + j * TILE, id = key(x, y), r = region(x, y), roll = rand(), variant = Math.floor(rand() * 9999);
        const obj = {
          x,
          y,
          id,
          r,
          variant
        };
        if (Math.abs(x) >= EDGE || Math.abs(y) >= EDGE) continue;
        if (sites.some((s, k) => dist(s, obj) < [328, 110, 176, 356, 310, 100, 100][k])) continue;
        if (i !== 0 && j !== 0 && i !== 7 && j !== 7 && roll < (r === 4 ? 0.31 : 0.22)) {
          objects.push({
            ...obj,
            kind: r === 4 && variant % 4 ? "tree" : variant % 5 ? "tower" : "wreck",
            solid: true
          });
        } else if (roll > 0.953) {
          const type = variant % 3 === 0 ? regions[r][4] : variant % 19 === 1 ? 5 : variant % 5;
          objects.push({
            ...obj,
            kind: "node",
            type,
            hidden: variant % 9 === 0
          });
        } else if (roll > 0.938 && r === 2) objects.push({
          ...obj,
          kind: "hazard"
        });
        else if (roll > 0.915 && spawn.length < 3 && dist(obj, sites[0]) > 800) spawn.push({
          ...obj,
          type: regions[r][3][variant % 4]
        });
      }
      if (!cx && !cy) for (const [x, y, type] of [[128, 0, 0], [0, 192, 1], [192, 128, 3], [192, -128, 2]]) objects.push({
        x,
        y,
        type,
        r: 0,
        variant: type,
        id: key(x, y),
        kind: "node"
      });
      if (cx === -1 && cy === -1) objects.push({
        x: -192,
        y: -128,
        type: 0,
        r: 0,
        variant: 4,
        id: key(-192, -128),
        kind: "node"
      });
      return {
        seed,
        cx,
        cy,
        objects,
        spawn
      };
    }
    load() {
      const s = this.s, cx = coordinate(s.p.x), cy = coordinate(s.p.y), center = key(cx, cy);
      if (this.center === center && this.count === s.base.length) return [];
      this.center = center;
      this.count = s.base.length;
      const needed = /* @__PURE__ */ new Set(), fresh = [];
      const add = (x, y, r) => {
        for (let j = y - r; j <= y + r; j++) for (let i = x - r; i <= x + r; i++) needed.add(key(i, j));
      };
      add(cx, cy, 3);
      add(0, 0, 2);
      for (const b of s.base) add(coordinate(b.x), coordinate(b.y), 1);
      for (const k of this.chunks.keys()) if (!needed.has(k)) this.chunks.delete(k);
      for (const k of needed) if (!this.chunks.has(k)) {
        const c2 = this.generate(...k.split(",").map(Number));
        this.chunks.set(k, c2);
        fresh.push(c2);
      }
      this.near = Array.from(this.chunks.values()).flatMap((c2) => c2.objects);
      this.index();
      return fresh;
    }
    collision(x, y, r, skip) {
      if (Math.abs(x) + r > EDGE || Math.abs(y) + r > EDGE) return true;
      for (let j = snap(y - r); j <= snap(y + r); j += 64) for (let i = snap(x - r); i <= snap(x + r); i += 64) {
        const b = this.blocks.get(key(i, j));
        if (!b || skip === b || b.hp <= 0) continue;
        const radius = b.kind === "tree" ? 18 : b.kind === "wreck" ? 25 : 30;
        if (Math.max(Math.abs(i - x) - radius, 0) ** 2 + Math.max(Math.abs(j - y) - radius, 0) ** 2 <= r * r) return b;
      }
      return false;
    }
    move(a, dx, dy, r) {
      if (!this.collision(a.x + dx, a.y, r)) a.x += dx;
      if (!this.collision(a.x, a.y + dy, r)) a.y += dy;
    }
    clear(a, b, r = 2, skip = b) {
      const n = Math.ceil(dist(a, b) / 24);
      for (let i = 1; i < n; i++) if (this.collision(a.x + (b.x - a.x) * i / n, a.y + (b.y - a.y) * i / n, r, skip)) return false;
      return true;
    }
    // Bounded A* over tile centers, with a fallback toward the best reachable tile.
    route(a, b, r) {
      const goal = {
        x: snap(b.x),
        y: snap(b.y)
      }, start2 = {
        x: snap(a.x),
        y: snap(a.y),
        g: 0,
        f: 0
      };
      let open = [start2], seen = /* @__PURE__ */ new Set(), best = start2;
      for (let n = 0; open.length && n < 165; n++) {
        let idx = 0;
        for (let i = 1; i < open.length; i++) if (open[i].f < open[idx].f) idx = i;
        const q = open.splice(idx, 1)[0];
        if (dist(q, goal) < dist(best, goal)) best = q;
        if (q.x === goal.x && q.y === goal.y) break;
        for (const [dx, dy] of [[64, 0], [-64, 0], [0, 64], [0, -64]]) {
          const x = q.x + dx, y = q.y + dy, k = key(x, y);
          if (seen.has(k) || this.collision(x, y, r, b)) continue;
          seen.add(k);
          open.push({
            x,
            y,
            prev: q,
            g: q.g + 64,
            f: q.g + 64 + Math.hypot(goal.x - x, goal.y - y)
          });
        }
      }
      const path2 = [];
      while (best.prev) {
        path2.push({
          x: best.x,
          y: best.y
        });
        best = best.prev;
      }
      if (!path2.length || !this.clear(a, path2.at(-1), r)) path2.push({
        x: start2.x,
        y: start2.y
      });
      return path2;
    }
  };

  // src/arena.js
  var HZ = 25;
  var STEP = 1 / HZ;
  var modes = {
    duel: ["Duel", 2, "First to two rounds \xB7 75s per round"],
    team: ["Team deathmatch", 6, "3 vs 3 \xB7 20 eliminations or 4 minutes"],
    royale: ["Battle royale", 8, "Salvage gear and survive the collapsing perimeter"],
    coop: ["Haven defense", 4, "Share metal, build defenses and survive five waves"]
  };
  var arenas = ["Skybridge", "Freight docks", "Reactor"];
  var sq = (x, y, w, h) => ({ x, y, w, h });
  function terrain(map) {
    const walls = [];
    for (const x of [-1, 1]) for (const y of [-1, 1]) {
      if (map === 0) walls.push(sq(x * 310, y * 210, 155, 52), sq(x * 560, y * 380, 52, 150));
      if (map === 1) walls.push(sq(x * 300, y * 280, 63, 190), sq(x * 570, y * 130, 145, 48));
      if (map === 2) walls.push(sq(x * 190, y * 280, 216, 45), sq(x * 470, y * 165, 50, 164));
    }
    return walls;
  }
  var intersects = (x, y, r, w) => Math.abs(x - w.x) < w.w / 2 + r && Math.abs(y - w.y) < w.h / 2 + r;
  function movePilot(p, i, walls, dt = STEP) {
    const d = 224 * dt / Math.max(1, Math.hypot(i.dx, i.dy));
    const x = clamp(p.x + i.dx * d, -774, 774), y = clamp(p.y + i.dy * d, -530, 530);
    if (!walls.some((w) => intersects(x, p.y, 15, w))) p.x = x;
    if (!walls.some((w) => intersects(p.x, y, 15, w))) p.y = y;
    p.angle = i.a;
  }
  var neutral = () => ({ dx: 0, dy: 0, a: 0, fire: false, action: false, build: false, seq: 0 });
  function validInput(i) {
    return !!i && Number.isSafeInteger(i.seq) && i.seq > 0 && [i.dx, i.dy].every((v) => Number.isFinite(v) && Math.abs(v) <= 1) && Number.isFinite(i.a) && Math.abs(i.a) <= Math.PI + 1e-3 && [i.fire, i.action, i.build].every((v) => typeof v === "boolean");
  }
  var direction = (p, q) => Math.atan2(q.y - p.y, q.x - p.x);
  var round = (v) => Math.round(v * 10) / 10;
  var Arena = class {
    constructor({ mode, map = 0, fill = false, friendly = false, seed = "arena" }, roster) {
      if (!Object.hasOwn(modes, mode) || !Number.isInteger(map) || !arenas[map] || roster.length > modes[mode][1] || !roster.length) throw Error("Invalid match");
      this.mode = mode;
      this.map = map;
      this.walls = terrain(map);
      this.rng = random(hash(seed));
      this.friendly = friendly;
      this.tick = 0;
      this.round = 1;
      this.score = [0, 0];
      this.result = "";
      this.wait = 0;
      this.zone = 980;
      this.wave = 0;
      this.nextWave = 3;
      this.shots = [];
      this.foes = [];
      this.loot = [];
      this.towers = [];
      this.uid = 0;
      this.core = 500;
      this.stock = 40;
      this.players = roster.map(({ id, name, look }) => ({ id, name, look, ai: false }));
      if (fill && mode !== "coop") while (this.players.length < modes[mode][1]) {
        const id = this.players.length;
        this.players.push({ id: "ai" + id, name: "[AI] Unit " + (id + 1), ai: true });
      }
      this.players.forEach((p, j) => Object.assign(p, { team: mode === "coop" ? 0 : mode === "royale" ? j : j % 2, kills: 0, deaths: 0, metal: 15, seq: 0, input: neutral(), trade: 0, effects: 0 }));
      this.reset();
    }
    point(r = 745) {
      for (let j = 0; j < 80; j++) {
        const x = (this.rng() * 2 - 1) * r, y = (this.rng() * 2 - 1) * Math.min(r, 515);
        if (!this.walls.some((w) => intersects(x, y, 24, w)) && this.players.every((p) => !Number.isFinite(p.x) || dist(p, { x, y }) > 105)) return { x, y };
      }
      return { x: 0, y: 100 };
    }
    reset() {
      this.remaining = this.mode === "duel" ? 75 : this.mode === "team" ? 240 : this.mode === "coop" ? 360 : 180;
      this.shots.length = 0;
      this.players.forEach((p, j) => {
        const side = p.team ? 1 : -1;
        const pos = this.mode === "royale" ? this.point() : { x: this.mode === "coop" ? j * 55 - 85 : side * 655, y: this.mode === "team" ? (Math.floor(j / 2) - 1) * 238 : this.mode === "coop" ? 70 : 0 };
        Object.assign(p, pos, { spawn: pos, hp: 120, cd: 0, angle: side > 0 ? Math.PI : 0, respawn: 0, boost: 0, revive: 0, buildCd: 0, guard: 0 });
      });
      if (this.mode === "royale") for (let j = 0; j < 28; j++) this.loot.push({ ...this.point(), id: ++this.uid, boost: j % 2 });
    }
    accept(id, i) {
      const p = this.players.find((p2) => p2.id === id);
      if (!p || p.ai || !validInput(i) || i.seq <= p.input.seq) return false;
      const { dx, dy, a, fire, action: action2, build, seq } = i;
      p.input = { dx, dy, a, fire, action: action2, build, seq };
      return true;
    }
    // The sender can transfer their own match metal or deposit into the shared treasury.
    transfer(id, to, amount, nonce) {
      const p = this.players.find((a) => a.id === id), q = this.players.find((a) => a.id === to);
      if (this.mode !== "coop" || this.result || !p || p === q || !q && to !== "core" || !Number.isSafeInteger(nonce) || nonce <= p.trade || !Number.isInteger(amount) || amount < 1 || amount > p.metal) return false;
      p.trade = nonce;
      p.metal -= amount;
      if (q) q.metal += amount;
      else this.stock += amount;
      this.lastTrade = p.name + " \u2192 " + (q?.name || "Haven") + "  +" + amount + " metal";
      return true;
    }
    bot(p) {
      const enemies2 = this.players.filter((q2) => q2.hp > 0 && q2.team !== p.team).sort((a2, b) => dist(a2, p) - dist(b, p));
      const q = enemies2[0] || { x: 0, y: 0 }, d = dist(p, q), a = direction(p, q);
      const chase = d > 260 ? 1 : d < 145 ? -0.55 : 0.1, strafe = Math.sin(this.tick * 0.042 + p.team) * 0.84;
      const returning = this.mode === "royale" && Math.hypot(p.x, p.y) > this.zone * 0.65;
      return { dx: returning ? -p.x / 300 : Math.cos(a) * chase - Math.sin(a) * strafe, dy: returning ? -p.y / 300 : Math.sin(a) * chase + Math.cos(a) * strafe, a: a + Math.sin(this.tick * 0.28 + p.team) * 0.063, fire: d < 730, seq: 0 };
    }
    damage(p, n, source) {
      if (p.hp <= 0 || p.guard > 0) return;
      p.hp = Math.max(0, p.hp - n);
      if (p.hp) return;
      p.deaths++;
      p.respawn = 3;
      const killer = this.players.find((q) => q.id === source);
      if (killer && killer.team !== p.team) {
        killer.kills++;
        if (this.mode === "team") this.score[killer.team]++;
      }
    }
    shoot(p, a, n, hostile = false) {
      this.shots.push({ x: p.x, y: p.y, id: ++this.uid, owner: p.id, team: p.team, vx: Math.cos(a) * (hostile ? 270 : 615), vy: Math.sin(a) * (hostile ? 270 : 615), damage: n, ttl: 2.5, hostile });
    }
    cooperation(p, i) {
      if (i.build && p.buildCd <= 0 && this.stock >= 20 && this.towers.length < 10) {
        const x = Math.round((p.x + Math.cos(i.a) * 64) / 48) * 48, y = Math.round((p.y + Math.sin(i.a) * 64) / 48) * 48;
        if (Math.hypot(x, y) < 460 && Math.hypot(x, y) > 52 && !this.walls.some((w) => intersects(x, y, 20, w)) && !this.towers.some((t) => dist(t, { x, y }) < 44)) {
          this.stock -= 20;
          p.buildCd = 1;
          this.towers.push({ x, y, id: "turret" + ++this.uid, hp: 155, team: 0, cd: 0 });
        }
      }
      if (i.action) {
        const down = this.players.find((a) => !a.left && a.hp <= 0 && dist(p, a) < 86);
        if (down) {
          down.revive += STEP;
          if (down.revive >= 1.2) Object.assign(down, { hp: 70, guard: 2, revive: 0 });
        } else if (dist(p, { x: 0, y: 0 }) < 100 && this.core < 500 && p.metal > 0 && this.tick % 5 === 0) {
          this.core = Math.min(500, this.core + 10);
          p.metal--;
        }
      }
    }
    invasion() {
      if (!this.foes.length && (this.nextWave -= STEP) <= 0) {
        if (this.wave === 5) {
          this.result = "Haven secured";
          return;
        }
        this.wave++;
        this.nextWave = 5;
        this.stock += 15;
        for (const p of this.players) if (p.hp > 0) p.hp = Math.min(120, p.hp + 30);
        for (let k = 0; k < this.wave + this.players.length + 2; k++) {
          const boss = this.wave === 5 && k === 0, hp = boss ? 500 * this.players.length : 32 + this.wave * 6;
          let a = this.rng() * Math.PI * 2;
          for (let tries = 0; tries < 16 && this.walls.some((w) => intersects(Math.cos(a) * 690, Math.sin(a) * 515, 48, w)); tries++) a += 0.29;
          this.foes.push({ id: "foe" + ++this.uid, x: Math.cos(a) * 690, y: Math.sin(a) * 515, hp, max: hp, cd: 1, boss });
        }
      }
      for (const t of this.towers) {
        const e = this.foes.find((f) => dist(f, t) < 395);
        if ((t.cd -= STEP) <= 0 && e) {
          this.shoot(t, direction(t, e), 19);
          t.cd = 0.49;
        }
      }
      for (const f of this.foes) {
        const targets = [...this.towers, ...this.players].filter((p) => p.hp > 0 && dist(f, p) < 235);
        const target = targets.sort((a2, b) => dist(f, a2) - dist(f, b))[0] || { x: 0, y: 0 };
        const a = direction(f, target);
        if (dist(f, target) > 46) {
          const v = (f.boss ? 53 : 65 + this.wave * 6) * STEP;
          f.x += Math.cos(a) * v;
          f.y += Math.sin(a) * v;
        }
        if ((f.cd -= STEP) <= 0) {
          if (f.boss) {
            const phase = 1 + Math.floor(2.99 * (1 - f.hp / f.max));
            for (let j = -phase; j <= phase; j++) this.shoot(f, a + j * 0.34, 10, true);
            f.cd = 1.8 - phase * 0.21;
          }
          if (dist(f, target) < 50) {
            if (target.input) this.damage(target, 9);
            else if (target.id) target.hp -= 13;
            else this.core = Math.max(0, this.core - 11);
            f.cd = 1.15;
          }
        }
      }
      this.towers = this.towers.filter((t) => t.hp > 0);
    }
    bullets() {
      for (const b of this.shots) {
        b.x += b.vx * STEP;
        b.y += b.vy * STEP;
        b.ttl -= STEP;
        if (Math.abs(b.x) > 800 || Math.abs(b.y) > 560 || this.walls.some((w) => intersects(b.x, b.y, 3, w))) {
          b.ttl = 0;
          continue;
        }
        for (const p of this.players) if (p.hp > 0 && p.id !== b.owner && (this.friendly || b.team !== p.team) && dist(p, b) < 21) {
          this.damage(p, b.damage, b.owner);
          b.ttl = 0;
          break;
        }
        if (b.ttl > 0 && !b.hostile) {
          for (const f of this.foes) if (f.hp > 0 && dist(b, f) < (f.boss ? 40 : 23)) {
            f.hp -= b.damage;
            b.ttl = 0;
            if (f.hp <= 0) {
              const p = this.players.find((q) => q.id === b.owner);
              this.stock += 3;
              if (p) {
                p.kills++;
                p.metal += 3;
              }
            }
            break;
          }
        }
      }
      this.shots = this.shots.filter((b) => b.ttl > 0);
      this.foes = this.foes.filter((f) => f.hp > 0);
    }
    step() {
      if (this.result) return;
      this.tick++;
      if (this.wait > 0) {
        if (--this.wait === 0) this.reset();
        return;
      }
      this.remaining -= STEP;
      if (this.mode === "royale") this.zone = Math.max(20, 980 - (180 - this.remaining) * 6.6);
      for (const p of this.players) {
        if (p.left) continue;
        const i = p.ai ? this.bot(p) : p.input;
        p.seq = i.seq;
        if (p.hp <= 0) {
          if (this.mode === "team" && (p.respawn -= STEP) <= 0) Object.assign(p, p.spawn, { hp: 120, guard: 1.6 });
          continue;
        }
        p.guard -= STEP;
        p.cd -= STEP;
        p.buildCd -= STEP;
        movePilot(p, i, this.walls);
        if (i.fire && p.cd <= 0) {
          this.shoot(p, p.angle, 18 + p.boost * 4);
          p.cd = 0.18;
        }
        if (this.mode === "coop") this.cooperation(p, i);
        if (this.mode === "royale") {
          if (Math.hypot(p.x, p.y) > this.zone) this.damage(p, 18 * STEP);
          for (const x of [-380, 380]) if (Math.hypot(x - p.x, p.y) < 70) this.damage(p, 13 * STEP);
          const idx = this.loot.findIndex((o) => dist(o, p) < 36);
          if (idx >= 0) {
            const [o] = this.loot.splice(idx, 1);
            if (o.boost) p.boost = Math.min(3, p.boost + 1);
            else p.hp = Math.min(150, p.hp + 40);
          }
        }
      }
      if (this.mode === "coop") this.invasion();
      this.bullets();
      const alive = this.players.filter((p) => p.hp > 0);
      if (this.mode === "coop") {
        if (!alive.length || this.core <= 0 || this.remaining <= 0) this.result = "Haven lost";
      } else if (this.mode === "royale") {
        if (alive.length <= 1 || this.remaining <= 0) this.result = alive.sort((a, b) => b.hp - a.hp)[0]?.name + " wins";
        if (!alive.length) this.result = "Draw";
      } else {
        if (this.mode === "duel" && (alive.length < 2 || this.remaining <= 0)) {
          const [a, b] = this.players;
          if (a.hp !== b.hp) this.score[a.hp > b.hp ? 0 : 1]++;
          if (Math.max(...this.score) < 2) {
            this.wait = HZ * 3;
            this.round++;
            return;
          }
        }
        if (Math.max(...this.score) >= (this.mode === "duel" ? 2 : 20) || this.remaining <= 0) {
          const winner = this.score[0] > this.score[1] ? 0 : 1;
          this.result = this.score[0] === this.score[1] ? "Draw" : (this.mode === "duel" ? this.players[winner].name : ["Cyan", "Crimson"][winner]) + " wins";
        }
      }
    }
    snapshot(viewer) {
      const origin = this.players.find((p) => p.id === viewer);
      const nearby = (o) => !origin || !origin.hp || dist(origin, o) < 1100;
      const compact = (o) => ({ ...o, x: round(o.x), y: round(o.y) });
      return {
        tick: this.tick,
        mode: this.mode,
        map: this.map,
        remaining: Math.ceil(this.remaining),
        wait: this.wait,
        score: [...this.score],
        round: this.round,
        zone: round(this.zone),
        result: this.result,
        wave: this.wave,
        core: this.core,
        stock: this.stock,
        lastTrade: this.lastTrade || "",
        players: this.players.map(({ input: input2, spawn, ...p }) => compact(p)),
        foes: this.foes.map(compact),
        towers: this.towers.map(compact),
        shots: this.shots.filter(nearby).map((b) => ({ id: b.id, x: round(b.x), y: round(b.y), team: b.team ?? -1 })),
        loot: this.loot.filter(nearby).map(compact)
      };
    }
  };

  // src/render.js
  var TAU = 2 * Math.PI;
  var C = "#36faff";
  var P = "#ff386e";
  var G = "#ffd15f";
  var ink = "#06101e";
  var c;
  var time;
  function rect(x, y, w, h, f) {
    c.fillStyle = f;
    c.fillRect(x, y, w, h);
  }
  function path(points, f, l, w = 1) {
    c.beginPath();
    c.moveTo(points[0], points[1]);
    for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
    if (f) {
      c.closePath();
      c.fillStyle = f;
      c.fill();
    }
    if (l) {
      c.strokeStyle = l;
      c.lineWidth = w;
      c.stroke();
    }
  }
  function ring(x, y, r, f, l, w = 1, from = 0, to = TAU) {
    c.beginPath();
    c.arc(x, y, r, from, to);
    if (f) {
      c.fillStyle = f;
      c.fill();
    }
    if (l) {
      c.strokeStyle = l;
      c.lineWidth = w;
      c.stroke();
    }
  }
  function plate(x, y, w, h, r, f, l, sw = 1) {
    const a = x - w / 2, b = y - h / 2, d = x + w / 2, e = y + h / 2;
    path([a + r, b, d - r, b, d, b + r, d, e - r, d - r, e, a + r, e, a, e - r, a, b + r], f, l, sw);
  }
  function text(str, x, y, col = "#fff", size = 12, align = "center") {
    c.font = "bold " + size + "px monospace";
    c.textAlign = align;
    c.textBaseline = "middle";
    c.fillStyle = col;
    c.fillText(str, x, y);
  }
  function surface(w, h = w) {
    const a = document.createElement("canvas");
    a.width = w;
    a.height = h;
    return a;
  }
  var lights = /* @__PURE__ */ new Map();
  function glow(x, y, r, color, brightness = 0.6) {
    let light = lights.get(color);
    if (!light) {
      light = surface(128);
      const q = light.getContext("2d"), g = q.createRadialGradient(64, 64, 0, 64, 64, 64);
      g.addColorStop(0, color);
      g.addColorStop(0.35, color + "66");
      g.addColorStop(1, color + "00");
      q.fillStyle = g;
      q.fillRect(0, 0, 128, 128);
      lights.set(color, light);
    }
    const a = c.globalAlpha, op = c.globalCompositeOperation;
    c.globalAlpha = a * brightness;
    c.globalCompositeOperation = "lighter";
    c.drawImage(light, x - r, y - r, r * 2, r * 2);
    c.globalCompositeOperation = op;
    c.globalAlpha = a;
  }
  function local(x, y, a = 0) {
    c.save();
    c.translate(x, y);
    if (a) c.rotate(a);
  }
  function floor(chunk) {
    const old = c, canvas = surface(512), rand = random(chunk.seed);
    c = canvas.getContext("2d");
    const X = chunk.cx * 512, Y = chunk.cy * 512;
    rect(0, 0, 512, 512, "#091421");
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
      const x = i * 64, y = j * 64, r = region(X + x, Y + y), [, base, col2] = regions[r];
      const street = i === 0 || j === 0 || i === 7 || j === 7;
      rect(x, y, 64, 64, base);
      if (r === 4 || r === 2) {
        for (let n = 0; n < 9; n++) ring(x + rand() * 64, y + rand() * 64, rand() * 16, n % 2 ? "#00000019" : col2 + "09");
      }
      if (!street) {
        plate(x + 32, y + 32, 62, 62, 5, rand() < 0.5 ? "#10203040" : "#61749814", "#000a1760");
        path([x + 5, y + 12, x + 5, y + 5, x + 12, y + 5], null, col2 + "37");
        rect(x + 43, y + 57, 12, 2, "#03071c6a");
        if (rand() < 0.16) for (let k = 0; k < 7; k++) rect(x + 16 + k * 5, y + 24, 3, 14, "#0409206b");
      } else {
        rect(x, y, 64, 64, "#02091455");
        if (i && i < 7) {
          rect(x + 9, j ? y + 62 : y, 34, 2, "#94b8c257");
          rect(x, j ? y + 4 : y + 58, 64, 2, col2 + "42");
          if (i === 1 || i === 6) for (let k = 0; k < 4; k++) rect(x + (i === 1 ? 3 : 32), y + 6 + k * 15, 26, 7, "#a7bdd237");
        }
        if (j && j < 7) {
          rect(i ? x + 62 : x, y + 9, 2, 34, "#94b8c257");
          rect(i ? x + 5 : x + 57, y, 2, 64, col2 + "44");
          if (j === 1 || j === 6) for (let k = 0; k < 4; k++) rect(x + 6 + k * 15, y + (j === 1 ? 3 : 32), 7, 26, "#a7bdd237");
        }
      }
      if (rand() < 0.22) {
        const ox = x + rand() * 32, oy = y + rand() * 25;
        path([ox, oy, ox + 11, oy + 14, ox + 24, oy + 16, ox + 17, oy + 23, ox + 27, oy + 38], null, "#030819a0", 1.5);
      }
      if (r === 3) {
        rect(x + 4, y + 58, 54, 1, col2 + "55");
        rect(x + 5, y + 53, 10, 2, col2 + "55");
      }
    }
    for (let i = 0; i < 680; i++) {
      const x = rand() * 512, y = rand() * 512;
      rect(x, y, rand() * 5, rand() * 3, i % 3 ? "#00071046" : "#b9fbff1a");
    }
    const district = region(X, Y), col = regions[district][2];
    if (district === 3) {
      for (let i = 0; i < 512; i += 64) {
        rect(i, 54, 6, 406, "#14142b80");
        for (const j of [53, 455]) {
          rect(i + 9, j, 44, 3, "#bc90ff");
          glow(i + 30, j, 49, "#996bff", 0.37);
        }
      }
      if (X === 1536) {
        rect(0, 0, 120, 512, "#06061889");
        for (let i = 0; i < 12; i++) rect(i * 10, 0, 4, 512, "#35324499");
        text("LAB  \u2193  06", 65, 138, "#dac8ff", 17);
      }
    }
    if (district !== 2 && district !== 4) {
      for (const a of [0, 1, 2, 3]) {
        local(256, 256, a * Math.PI / 2);
        const tint = district === 0 && a % 2 ? "#ff267f" : col;
        for (let j = 0; j < 5; j++) path([-189 + j * 9, -190, -183 + j * 9, -180], null, "#ffcc724f", 4);
        for (let j = 0; j < 55; j++) {
          const h = rand() * 85;
          rect(-118 + rand() * 16 - h * 0.14, -184 + h, rand() * 24, rand() * 2, tint + "26");
        }
        rect(-128, -193, 64, 3, "#060912");
        rect(-126, -193, 59, 2, tint);
        glow(-98, -193, 124, tint, 0.39);
        glow(-98, -192, 55, tint, 0.35);
        for (let j = 0; j < 3; j++) rect(-45 + 8 * j, -195, 4, 4, "#e0ecff88");
        plate(53, -190, 58, 10, 2, "#040c19", "#556575");
        for (let j = 0; j < 11; j++) rect(27 + j * 5, -193, 2, 6, "#365066");
        ring(130, -223, 14, "#0b1827", "#40556b");
        ring(130, -223, 10, null, "#263a49", 2);
        for (let j = 0; j < 4; j++) rect(124 + j * 3, -230, 1, 15, "#314657");
        c.restore();
      }
    }
    for (let j = 0; j < 14; j++) {
      const px = rand() * 352 + 80, py = rand() * 352 + 80;
      for (let k = 0; k < 12; k++) {
        const x = px + rand() * 42, y = py + rand() * 30;
        path([x - 2, y, x + rand() * 8, y - 3, x + rand() * 5, y + rand() * 7], k % 3 ? "#00091a66" : "#75849a3b");
      }
    }
    for (let i = 0; i < 4; i++) {
      const x = rand() * 512, y = rand() * 512;
      for (let j = 0; j < 32; j++) rect(x + rand() * 26, y + rand() * 122, rand() * 24, rand() * 3, col + "14");
    }
    text("0" + (Math.abs(chunk.cy + chunk.cx) % 9 + 1) + "  //", 146, 251, "#9dd5e537", 23);
    c = old;
    return canvas;
  }
  function tower(o) {
    const v = o.variant, r = o.r, col = r === 0 && v % 2 ? "#ff389d" : regions[r][2];
    if (o.kind === "tree") {
      ring(0, 5, 21, "#092026");
      for (let j = 0; j < 10; j++) {
        const a = j * 2.4 + v, d = j * 2.6;
        local(Math.cos(a) * d, Math.sin(a) * d, a);
        path([-5, -9, 9, -12, 17, -3, 11, 8, -5, 10, -12, 2], ["#126052", "#238060", "#164b51"][j % 3], "#073438");
        path([-8, -2, 6, -6, 12, -3, 2, -1], j % 2 ? "#57ae74" : "#279275");
        c.restore();
      }
      return;
    }
    if (o.kind === "wreck") {
      local(0, 0, v % 3 * 0.15 - 0.15);
      plate(0, 0, 47, 38, 6, "#121522", "#8a624b", 2);
      plate(-6, 0, 28, 34, 4, "#603844", "#b26f52");
      for (let y = -11; y <= 11; y += 11) rect(-15, y, 20, 3, "#2a2034");
      rect(13, -12, 5, 22, "#ff7445");
      glow(16, 0, 22, "#ff8245", 0.45);
      c.restore();
      return;
    }
    plate(0, 1, 65, 66, 8, "#040b19", "#0a121d", 3);
    plate(0, -4, 61, 63, 7, "#223246", "#3b526a");
    for (let k = -21; k <= 21; k += 7) rect(k, 21, 4, 6, k % 2 ? col : "#0c1b32");
    const floors = r === 0 ? 1 + v % 4 : r === 5 ? 3 : 1;
    for (let j = 1; j <= floors; j++) {
      local(0, 5 - j * 9);
      plate(0, 0, 59, 37, 4, "#111e34", "#35405f");
      for (let k = -24; k < 26; k += 6) rect(k, 12, 4, 4, (k + v + j) % 3 === 0 ? col : "#263959");
      rect(-27, 15, 2, 3, col);
      c.restore();
    }
    c.translate(0, 8 - floors * 9);
    plate(0, -11, 59, 58, 7, r === 5 ? "#42243e" : "#21364e", "#54788e", 1.5);
    plate(0, -12, 51, 48, 5, "#101d2f", "#080e1f");
    if (v % 3 === 0 || r === 1) {
      for (let j = -1; j <= 1; j += 2) {
        ring(j * 12, -10, 11, "#16283a", "#48647b", 2);
        ring(j * 12, -10, 7, ink);
        for (let k = 0; k < 6; k++) {
          local(j * 12, -10, k * TAU / 6 + time);
          path([0, 0, 2, -7, 5, -4], "#344a5d");
          c.restore();
        }
      }
      for (let k = 0; k < 5; k++) rect(-19 + k * 8, -32, 6, 5, "#416079");
    } else {
      plate(-7, -13, 30, 35, 4, "#263d54", "#476783");
      for (let k = 0; k < 6; k++) rect(-17, -26 + k * 5, 20, 3, "#122436");
      rect(13, -29, 7, 33, "#2d4861");
      if (v % 2 === 0) {
        path([16, -14, 16, -58], null, "#5f7a99", 2);
        ring(16, -58, 2, P);
        glow(16, -58, 12, P);
      }
    }
    rect(-16, 8, 34, 3, col);
    rect(-27, -29, 2, 27, col);
    glow(0, 22, 90, col, 0.32);
    if (v % 4 === 2 || v % 9 === 1) {
      plate(0, 10, 52, 22, 3, "#0b172c", col, 1.5);
      text(["NOVA", "AX-9", "KAI", "H\u039EX", "ION", "0X"][v % 5 || r], 0, 10, col, 13);
      glow(0, 11, 38, col, 0.24);
    }
  }
  function building(o) {
    const k = o.type, col = !o.powered ? "#ff7458" : k === 7 ? "#66ff9d" : C;
    plate(0, 1, 62, 61, 10, "#050e1b", "#426386", 2);
    plate(0, -5, 57, 54, 8, "#29415b", "#88b6c4", 2);
    for (let i of [-1, 1]) for (let j of [-1, 1]) plate(i * 23, -6 + j * 19, 9, 13, 2, "#142737", col);
    plate(0, -8, 42, 44, 7, "#112338", "#071226", 2);
    if (k === 0) {
      plate(0, -11, 45, 40, 7, "#264158", col);
      path([-14, 0, -3, -22, 3, -22, -8, 0, 0, 0, 9, -18, 15, -9, 10, 0], col);
      path([-17, -22, -17, -52], null, "#7493a8", 2);
      ring(-17, -52, 2, col);
      rect(-12, 22, 24, 3, col);
    } else if (k === 5) {
      ring(0, -6, 21, "#16344b", col, 2);
      local(0, -6, o.angle || 0);
      plate(12, 0, 46, 11, 2, "#577190", ink, 2);
      rect(16, -2, 18, 4, col);
      plate(-4, 0, 28, 28, 6, "#182b3f", "#4e8aab", 2);
      rect(-7, -8, 4, 16, col);
      c.restore();
    } else if (k === 4 || k === 3) {
      for (let i = -1; i <= 1; i++) plate(0, -9 + i * 11, 44, 10, 3, k === 4 ? "#577089" : "#406673", "#081224");
      rect(-13, -24, 4, 32, "#afc0d0");
      rect(9, -24, 4, 32, "#afc0d0");
    } else if (k === 7) {
      rect(-6, -24, 12, 32, col);
      rect(-16, -14, 32, 12, col);
    } else {
      const n = [0, 6, 4, 0, 0, 0, 3, 0, 5, 8][k];
      ring(0, -9, 20, "#041429", "#678297", 2);
      for (let j = 0; j < n; j++) {
        local(0, -9, j * TAU / n + (o.powered ? time : 0));
        path([0, -17, 6, -12, 5, -7, -3, -9], col);
        c.restore();
      }
      ring(0, -9, 6, col);
      text(["", "PWR", "ORE", "", "", "", "LAB", "", "AI", "DEF"][k], 0, 18, col, 10);
    }
    glow(0, -8, 45, col, 0.23);
    if (o.level > 1) text("\u2605".repeat(o.level), 0, -42, G);
    if (!o.powered) text("OFFLINE", 0, -47, "#ff875e");
  }
  function node(o) {
    const col = colors[o.type];
    glow(0, 3, 49, col, 0.28);
    ring(0, 3, 18, "#061526", col + "99");
    ring(0, 3, 22, null, col, 1.4, time, time + 3);
    if (o.type === 2 || o.type === 5) {
      for (let i = -1; i <= 1; i++) {
        local(i * 8, 1, i * 0.4);
        path([-6, -6, 0, i === 0 ? -27 : -17, 6, -9, 4, 8, -4, 9], col, "#fff4ff", 1);
        path([0, -15, 4, -8, 1, 6], "#813c99");
        c.restore();
      }
    } else {
      plate(0, -4, 29, 26, 4, "#132135", col, 1.7);
      rect(-10, -12, 20, 4, col);
      rect(-10, 2, 20, 3, col);
      if (!o.type) {
        rect(-8, -6, 5, 6, col);
        rect(3, -6, 5, 6, col);
      } else text(["", "\u03DF", "", "+", "F"][o.type], 0, -2, col, 12);
    }
    const y = -32 + Math.sin(time * 3 + o.x) * 3;
    path([-5, y - 4, 0, y, 5, y - 4], null, col, 2);
  }
  function character(p) {
    local(p.x, p.y, p.angle);
    const stride = Math.sin(p.walk) * 7;
    for (const j of [-1, 1]) plate(stride * j, 7 * j, 19, 10, 3, "#14233a", "#050a15", 2);
    path([-5, -11, -18, -8, -32 + stride, 1, -25, 3, -34, 9, -8, 10], "#c62254", "#fc466b");
    plate(0, 0, 25, 31, 6, "#324461", ink, 3);
    for (const j of [-1, 1]) {
      plate(4, 14 * j, 18, 10, 3, "#42617b", ink, 2);
      rect(0, j * 14 - 1, 8, 2, C);
    }
    plate(20, 7, 33, 9, 2, "#476179", ink, 2);
    rect(22, 6, 13, 2, C);
    if (p.weapon === 1) {
      path([12, 13, 28, -26, 32, -34, 31, -22, 18, 13], C);
      glow(25, -14, 22, C);
    }
    ring(0, 0, 12, "#091625", "#07101c", 2);
    plate(-1, 0, 19, 21, 6, "#3d5772", "#7993a5");
    path([3, -9, 10, -6, 11, 6, 3, 9], ink);
    rect(6, -7, 3, 14, C);
    rect(-9, -5, 2, 10, "#89aec1");
    glow(9, 0, 20, C, 0.54);
    c.restore();
    if (p.immune > 0) ring(p.x, p.y, 27, null, C, 2);
  }
  function enemy(e) {
    const t = e.type, col = enemies[t][8], r = e.r, a = e.angle || 0;
    local(e.x, e.y, a);
    if (t === 4 && e.state === "patrol") c.globalAlpha = 0.37;
    if (t === 2 && e.state !== "patrol" && e.cd < 0.8) path([0, 0, 475, 0], null, "#fa59ff99", 1.6);
    c.scale(r / 18, r / 18);
    const metal = e.hit > 0 ? "#fff" : "#4d4058";
    if (t === 3 || t === 4) {
      path([-19, -14, 4, -10, 22, 0, 4, 10, -19, 14, -11, 0], metal, ink, 2);
      for (let j of [-1, 1]) path([3, 6 * j, -7, 18 * j, 18, j * 12], null, col, 2);
    } else if (t === 0 || t === 2) {
      for (let j of [-1, 1]) {
        ring(0, 14 * j, 8, ink, col, 1.4);
        ring(0, 14 * j, 5, "#572d4e");
        rect(-8, j * 14 - 1, 16, 2, "#ba849d");
      }
      if (t === 2) plate(16, 0, 32, 6, 2, col, ink);
      plate(0, 0, 27, 22, 7, metal, ink, 2);
    } else {
      for (let j of [-1, 1]) {
        plate(Math.sin(time * 9) * j * 4, 14 * j, 32, 13, 3, metal, ink, 2);
        rect(-10, j * 14 - 2, 18, 4, col);
        plate(14, j * 10, 20, 6, 1, "#8b6771", ink);
      }
      if (t >= 5) {
        for (let j = 0; j < 6; j++) {
          local(0, 0, j * TAU / 6 - time * 0.5);
          path([-5, -21, 2, -28, 6, -20], col, ink);
          c.restore();
        }
      }
      plate(0, 0, 30, 27, 6, metal, ink, 2);
    }
    ring(1, 0, 9, ink);
    rect(2, -6, 5, 12, col);
    glow(4, 0, 24, col);
    c.restore();
    if (e.stun > 0) ring(e.x, e.y, r + 4, null, C, 2);
    if (e.hp < e.max || e.state !== "patrol") {
      rect(e.x - r - 1, e.y - r - 13, r * 2 + 2, 6, ink);
      rect(e.x - r, e.y - r - 12, r * 2 * Math.max(0, e.hp / e.max), 3, col);
    }
  }
  function beacon(o) {
    const col = o.type === "boss" || o.kind === "relay" ? P : o.type === "trade" ? C : G;
    ring(0, 0, 38, "#071124ba", col, 2);
    ring(0, 0, 32, null, col, 2, time, time + 3.6);
    glow(0, 0, 65, col, 0.34);
    const dy = Math.sin(time * 3) * 4;
    path([-15, dy, 0, dy - 21, 15, dy, 0, dy + 21], ink, col, 2);
    text(o.type === "trade" ? "$" : "!", 0, dy, col, 20);
    text(o.name.toUpperCase(), 0, -55, col, 14);
  }
  function drawMap(canvas, g, full = false) {
    const prev2 = c, {
      s
    } = g, p = s.p, size = canvas.width, h = canvas.height;
    c = canvas.getContext("2d");
    rect(0, 0, size, h, "#060d19");
    const scale = full ? size / (EDGE * 2) : size / 1500;
    local(size / 2, h / 2);
    c.scale(scale, scale);
    if (!full) c.translate(-p.x, -p.y);
    for (const k in s.seen) {
      const [i, j] = k.split(",").map(Number), x = i * 192, y = j * 192;
      if (!full && Math.hypot(x - p.x, y - p.y) > 1220) continue;
      rect(x - 96, y - 96, 193, 193, regions[region(x, y)][2] + "40");
    }
    if (full) {
      for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
        const x = i * 3250, y = j * 3250, r = region(x, y);
        text(s.found["r" + r] ? regions[r][0].toUpperCase() : "? ? ?", x, y - 1030, regions[r][2], 212);
      }
      for (const n of [-1568, 1504]) {
        rect(n, -EDGE, 15, EDGE * 2, "#27344a");
        rect(-EDGE, n, EDGE * 2, 15, "#27344a");
      }
    } else for (const o of g.world.near) {
      if (Math.abs(o.x - p.x) > 800 || Math.abs(o.y - p.y) > 800 || !s.seen[key(Math.round(o.x / 192), Math.round(o.y / 192))] || !g.visible(o)) continue;
      if (o.solid) rect(o.x - 30, o.y - 30, 60, 60, "#050b16");
      if (o.kind === "node") ring(o.x, o.y, 13, colors[o.type]);
    }
    const m = full ? 85 : 22;
    for (const b of s.base) {
      rect(b.x - m, b.y - m, m * 2, m * 2, C);
      if (full && !b.type) text("Haven", b.x, b.y - 265, C, 172);
    }
    for (const e of s.bots) if (dist(e, p) < (g.has(20) ? 820 : 520) || e.raid || e.type >= 5) ring(e.x, e.y, m, P);
    for (const o of sites.concat(s.event || [], s.relays)) {
      if (o.type === "secret" && !s.found[o.name] || !g.activeSite(o)) continue;
      const col = o.type === "boss" || o.kind === "relay" ? P : o.type === "trade" ? C : G;
      const r = m * 1.6;
      path([o.x - r, o.y, o.x, o.y - r, o.x + r, o.y, o.x, o.y + r], col);
      if (full) text(o.name, o.x, o.y + 260, col, 180);
    }
    if (s.mark) ring(s.mark.x, s.mark.y, m * 2, null, G, m * 0.55);
    local(p.x, p.y, p.angle);
    path([m * 2.5, 0, -m * 1.6, -m * 1.4, -m, 0, -m * 1.6, m * 1.4], "white", ink, m * 0.32);
    c.restore();
    c.restore();
    c = prev2;
  }
  var Renderer = class {
    constructor(canvas) {
      this.canvas = canvas;
      this.x = 0;
      this.y = 0;
      this.zoom = 1.12;
      this.weather = 0;
      this.resize();
    }
    resize() {
      this.w = window.innerWidth;
      this.h = window.innerHeight;
      this.dpr = Math.min(1.6, window.devicePixelRatio || 1);
      this.canvas.width = this.w * this.dpr;
      this.canvas.height = this.h * this.dpr;
    }
    get z() {
      return Math.max(this.w / 2750, this.h / 2250, this.zoom * clamp(Math.min(this.w / 1250, this.h / 760), 0.64, 1.35));
    }
    point(mouse2) {
      return {
        x: this.x + (mouse2.x - this.w / 2) / this.z,
        y: this.y + (mouse2.y - this.h / 2) / this.z
      };
    }
    draw(g, mouse2, build, settings2, dt) {
      const {
        s,
        world
      } = g, {
        p
      } = s, {
        w,
        h,
        z,
        dpr
      } = this;
      c = this.canvas.getContext("2d");
      time = s.time;
      const shake = settings2.motion ? g.shake : 0, smooth = settings2.motion ? 1 - Math.exp(-dt * 12) : 1;
      this.x += (p.x - this.x) * smooth;
      this.y += (p.y - this.y) * smooth;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
      rect(0, 0, w, h, "#030814");
      local(w / 2 + (Math.random() - 0.5) * shake, h / 2 + (Math.random() - 0.5) * shake);
      c.scale(z, z);
      c.translate(-this.x, -this.y);
      const visible = (o, r = 80) => Math.abs(o.x - this.x) < w / z / 2 + r && Math.abs(o.y - this.y) < h / z / 2 + r;
      for (const chunk of world.chunks.values()) {
        const x = chunk.cx * 512 - 32, y = chunk.cy * 512 - 32;
        if (Math.abs(x + 256 - this.x) > w / z / 2 + 257 || Math.abs(y + 256 - this.y) > h / z / 2 + 257) continue;
        chunk.canvas ??= floor(chunk);
        c.drawImage(chunk.canvas, x, y, 512.5, 512.5);
      }
      const shadow = Math.cos(g.hour / 24 * TAU) * 18;
      for (const o of world.near) if (o.solid && visible(o) && g.visible(o)) plate(o.x + shadow, o.y + 16, 66, 68, 9, "#01051984");
      for (const o of world.near) if (visible(o) && g.visible(o)) {
        local(o.x, o.y);
        if (o.solid) {
          if (p.y < o.y - 28 && o.y - p.y < 96 && Math.abs(o.x - p.x) < 44) c.globalAlpha = 0.4;
          tower(o);
        } else if (o.kind === "node") node(o);
        else {
          ring(0, 0, 53, "#bafa492c", "#cafa4977");
          glow(0, 0, 60, "#9efa49");
          text("\u2622", 0, 0, G, 22);
        }
        c.restore();
      }
      for (const o of sites.concat(s.event || [], s.relays)) if (visible(o) && g.activeSite(o)) {
        local(o.x, o.y);
        beacon(o);
        c.restore();
      }
      for (const b of s.base) if (visible(b)) {
        local(b.x, b.y);
        building(b);
        if (b.hp < b.max) {
          rect(-26, -44, 52, 5, ink);
          rect(-25, -43, 50 * b.hp / b.max, 3, C);
        }
        if (b.type === 9 && b.powered) ring(0, 0, 300, "#28d2fc09", "#28d2fc63");
        c.restore();
      }
      for (const o of s.loot) if (visible(o)) {
        glow(o.x, o.y, 25, G);
        local(o.x, o.y, time);
        rect(-5, -5, 10, 10, G);
        c.restore();
      }
      for (const e of s.bots) if (visible(e)) enemy(e);
      for (let j = 0; j < g.drones; j++) {
        const o = g.drone(j);
        local(o.x, o.y, time);
        plate(0, 0, 29, 14, 6, ink, C);
        ring(0, 0, 5, C);
        c.restore();
      }
      ring(p.x, p.y + 7, 21, "#0009219b");
      character(p);
      const dark = region(p.x, p.y) === 3 ? 0.86 : clamp((Math.cos(g.hour / 24 * TAU) + 0.44) * 1.05, 0, 1);
      if (dark > 0) {
        c.globalAlpha = dark;
        rect(this.x - w / z, this.y - h / z, w * 2 / z, h * 2 / z, "#03032370");
        glow(p.x, p.y, 342, "#88ceff", 0.24);
        c.globalAlpha = 1;
      }
      glow(p.x, p.y, 98, "#38afff", 0.12);
      for (const b of g.shots) if (visible(b)) {
        local(b.x, b.y, b.angle);
        rect(-21, -2, 24, 4, b.color);
        rect(-8, -1, 10, 2, "white");
        glow(0, 0, 15, b.color, 0.7);
        c.restore();
      }
      for (const f of g.fx) if (visible(f, 220)) {
        const a = clamp(f.life / f.max, 0, 1);
        c.globalAlpha = a;
        if (f.kind === "text") text(f.text, f.x, f.y, f.color, f.size);
        if (f.kind === "ring") {
          ring(f.x, f.y, f.size * (1 - a), null, f.color, 4);
          glow(f.x, f.y, f.size, f.color);
        }
        if (f.kind === "spark") rect(f.x, f.y, f.size, f.size, f.color);
        if (f.kind === "beam") rect(f.x - f.size / 2, f.y - 1600, f.size, 1600, f.color);
        if (f.kind === "slash") ring(f.x, f.y, f.size * 0.85, null, C, 6, f.text - 1.42, f.text + 1.42);
        c.globalAlpha = 1;
      }
      if (build != null) {
        const a = this.point(mouse2), x = snap(a.x), y = snap(a.y);
        for (let i = snap(p.x) - 384; i <= p.x + 410; i += 64) for (let j = snap(p.y) - 384; j <= p.y + 410; j += 64) if (Math.hypot(i - p.x, j - p.y) < 410) plate(i, j, 62, 62, 2, "#00e6ff05", "#00e6ff45");
        const col = g.valid(build, x, y) ? P : C;
        local(x, y);
        c.globalAlpha = 0.65;
        building({
          type: build,
          powered: true
        });
        c.globalAlpha = 1;
        plate(0, 0, 64, 64, 5, col + "39", col, 3);
        c.restore();
      }
      c.restore();
      const target = g.target;
      if (target) {
        let x = (target.x - this.x) * z, y = (target.y - this.y) * z;
        if (Math.hypot(x, y) > 70) {
          const scale = Math.min(1, w * 0.43 / Math.abs(x), h * 0.35 / Math.abs(y)), a = Math.atan2(y, x);
          local(w / 2 + x * scale, h / 2 + y * scale);
          if (scale < 1) {
            c.rotate(a);
            path([-8, -9, 9, 0, -8, 9, -4, 0], G, ink, 2);
            c.rotate(-a);
            text(Math.round(dist(p, target) / 10) + " m", 0, 21, G);
          } else ring(0, 0, 30 + Math.sin(time * 4) * 4, null, G, 1.5);
          c.restore();
        }
      }
      const vignette = c.createRadialGradient(w / 2, h / 2, h * 0.21, w / 2, h / 2, Math.hypot(w, h) * 0.51);
      vignette.addColorStop(0, "#00000000");
      vignette.addColorStop(1, g.flash > 0 ? "#ff174579" : "#010515a8");
      rect(0, 0, w, h, vignette);
      if (s.weather !== this.sky) {
        this.sky = s.weather;
        this.weather = 0;
      }
      this.weather += (1 - this.weather) * Math.min(1, dt);
      if (s.weather === 2) {
        c.globalAlpha = this.weather;
        rect(0, 0, w, h, "#92b6d227");
        for (let i = 0; i < 6; i++) glow((i * 346 + time * 36) % (w + 700) - 350, h * (0.5 + 0.4 * Math.cos(i * 4)), 440, "#b4caff", 0.16);
        c.globalAlpha = 1;
      }
      if (s.weather === 3) rect(0, 0, w, h, "#9900ff20");
      if (settings2.motion && s.weather && s.weather !== 2 && region(p.x, p.y) !== 3) {
        c.globalAlpha = this.weather;
        c.beginPath();
        for (let i = 0; i < 165; i++) {
          const y = (i * 103 + time * 710) % (h + 35) - 20, x = (i * 457 - y * 0.25 + w) % w;
          c.moveTo(x, y);
          c.lineTo(x - 4, y + 17);
        }
        c.strokeStyle = "#a6dfff45";
        c.lineWidth = 1;
        c.stroke();
        c.globalAlpha = 1;
      }
      if (build == null) {
        local(mouse2.x, mouse2.y);
        ring(0, 0, 10, null, "#031128", 3);
        ring(0, 0, 10, null, "#ddffff", 1.3);
        ring(0, 0, 2, C);
        for (let i = 0; i < 4; i++) {
          c.rotate(Math.PI / 2);
          rect(-1, 7, 2, 9, C);
        }
        c.restore();
      }
    }
  };
  var tiles = /* @__PURE__ */ new Map();
  function drawArena(view2, s, previous, predicted, focus, walls, mouse2, alpha) {
    const { w, h, dpr } = view2, scale = Math.max(0.68, Math.min(w / 1370, h / 900));
    const cx = clamp(focus.x, -Math.max(0, 810 - w / (2 * scale)), Math.max(0, 810 - w / (2 * scale)));
    const cy = clamp(focus.y, -Math.max(0, 570 - h / (2 * scale)), Math.max(0, 570 - h / (2 * scale)));
    const aim = Math.atan2(mouse2.y - h / 2 + (cy - predicted.y) * scale, mouse2.x - w / 2 + (cx - predicted.x) * scale);
    const accent = [C, G, "#b478ff"][s.map];
    c = view2.canvas.getContext("2d");
    time = s.tick / 25;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    rect(0, 0, w, h, "#030815");
    local(w / 2, h / 2);
    c.scale(scale, scale);
    c.translate(-cx, -cy);
    for (let j = -2; j <= 1; j++) for (let i = -2; i <= 1; i++) {
      const k = i * 10 + j;
      if (!tiles.has(k)) tiles.set(k, floor({ cx: i, cy: j, seed: hashArena(i, j) }));
      c.drawImage(tiles.get(k), i * 512 - 32, j * 512 - 32, 512.4, 512.4);
    }
    plate(0, 0, 1600, 1110, 15, "#05112945", accent, 4);
    for (const x of [-1, 1]) for (const y of [-1, 1]) {
      glow(x * 755, y * 490, 228, accent, 0.29);
      for (let n = 0; n < 5; n++) rect(x * (700 + n * 13), y * 510, 7, 16, accent);
    }
    for (const b of walls) {
      plate(b.x, b.y + 7, b.w + 4, b.h + 8, 9, ink);
      plate(b.x, b.y, b.w, b.h, 8, "#254057", accent, 2);
      plate(b.x, b.y, b.w - 13, b.h - 13, 4, "#10182a", "#547285");
      local(b.x, b.y, b.w > b.h ? 0 : Math.PI / 2);
      for (let j = -48; j <= 48; j += 12) path([j - 6, 8, j + 4, -8], null, accent + "88", 4);
      c.restore();
    }
    if (s.mode === "royale") {
      ring(0, 0, s.zone, null, C, 4);
      if (Math.hypot(focus.x, focus.y) > s.zone) rect(-860, -600, 1720, 1200, "#ff183637");
      for (const x of [-380, 380]) {
        ring(x, 0, 70, "#caff4138", "#eaff43");
        text("\u2622", x, 0, G, 32);
      }
      for (const q of s.loot) {
        local(q.x, q.y);
        node({ type: q.boost ? 2 : 4 });
        c.restore();
      }
    }
    if (s.mode === "coop") {
      local(0, 0);
      building({ type: 0, powered: true });
      c.restore();
      for (const t of s.towers) {
        local(t.x, t.y);
        building({ type: 5, powered: true });
        c.restore();
      }
      for (const f of s.foes) enemy({ ...f, type: f.boss ? 5 : 0, r: f.boss ? 37 : 17, angle: Math.atan2(-f.y, -f.x) });
    }
    for (const p of s.players) {
      let a = { ...p, walk: time * 9, weapon: 0 };
      const old = previous?.players.find((q) => q.id === p.id);
      if (p.id === predicted.id) Object.assign(a, { x: predicted.x, y: predicted.y, angle: aim });
      else if (old && dist(old, p) < 100) {
        a.x = old.x + (p.x - old.x) * alpha;
        a.y = old.y + (p.y - old.y) * alpha;
      }
      const col = p.team === predicted.team ? C : P;
      if (p.hp <= 0) {
        if (s.mode === "coop" && !p.left) text("\u271A " + p.name, p.x, p.y, G, 16);
        continue;
      }
      ring(a.x, a.y, 25, "#0006158a", col, 2);
      character(a);
      rect(a.x - 25, a.y - 35, 50, 4, ink);
      rect(a.x - 25, a.y - 35, 50 * p.hp / 150, 4, col);
      text((p.id === predicted.id ? "\u25B8 " : "") + p.name, a.x, a.y - 47, col, 15);
    }
    for (const b of s.shots) {
      const col = b.team === predicted.team ? C : P;
      ring(b.x, b.y, 5, "#fff", col, 2);
      glow(b.x, b.y, 19, col);
    }
    c.restore();
    ring(mouse2.x, mouse2.y, 10, null, "#fff", 1.5);
    ring(mouse2.x, mouse2.y, 2, C);
    return aim;
  }
  function hashArena(i, j) {
    return 8921 + i * 512 + j * 7427;
  }

  // src/multiplayer.js
  var $ = (id) => document.getElementById(id);
  var safe = (str) => String(str).replace(/[<>&"']/g, (s) => "&#" + s.charCodeAt(0) + ";");
  var button = (id, t, style = "") => `<button class="btn ${style}" data-act="net:${id}">${t}</button>`;
  var options = () => `<label class="row">Rules<select id="rules">${Object.entries(modes).map(([id, [name]]) => `<option value="${id}">${name}</option>`).join("")}</select></label>
<label class="row">Arena<select id="arenaMap">${arenas.map((n, k) => `<option value="${k}">${n}</option>`).join("")}</select></label>
<label class="row">Friendly fire<input id="friendly" type="checkbox"></label>`;
  var config = () => ({ mode: $("rules").value, map: Number($("arenaMap").value), friendly: $("friendly").checked });
  var get = (key2, def = "") => {
    try {
      return window.localStorage.getItem(key2) || def;
    } catch {
      return def;
    }
  };
  var set = (key2, val) => {
    try {
      window.localStorage.setItem(key2, val);
    } catch {
    }
  };
  var nameKey = "ng.guest.name";
  var recordKey = "ng.practice";
  function history(list) {
    return list.length ? list.map((o) => `<div class="row detail"><span>${modes[o.mode]?.[0] || ""}</span><b>${safe(o.result)}</b>${+o.kills} K / ${+o.deaths} D</div>`).join("") : "<p>Finish a match to record your first result.</p>";
  }
  var ArenaClient = class {
    constructor(view2, settings2, audio2, notify2, exit) {
      Object.assign(this, { view: view2, settings: settings2, audio: audio2, notify: notify2, exit });
      this.active = false;
    }
    show(title, body) {
      $("hud").hidden = true;
      $("home").hidden = false;
      $("home").inert = true;
      $("overlay").hidden = false;
      $("overlay").innerHTML = `<div class="panel" role="dialog"><div class="title"><h2>${title}</h2>${button("exit", "Exit")}</div><div class="content">${body}</div></div>`;
    }
    open() {
      this.active = true;
      this.retry = 0;
      this.received = 0;
      this.sent = 0;
      this.bytes = 0;
      this.traffic = performance.now();
      this.ping = 0;
      this.history = JSON.parse(get(recordKey, "[]"));
      this.show("Arena network", `<div class="arenaGrid"><section><span class="label">01 / Offline practice</span><p>Practice the same rules against labeled AI. Cooperative defense is a solo challenge here.</p>${options()}
    <div class="actions">${button("practice", "Launch practice", "primary")}</div></section>
    <section><span class="label">02 / Online</span><p>Launch the multiplayer server and open the game at its address. Use a separate browser profile for each guest.</p>
    <label class="row">Call sign<input id="call" maxlength="18" value="${safe(get(nameKey, "Pilot"))}"></label>
    <div class="actions">${button("connect", "Connect to server", "primary")}</div>
    <p id="connection">${window.location.protocol === "file:" ? "Offline file \xB7 open the server URL to connect." : "Uses this site\u2019s /arena WebSocket endpoint."}</p></section></div>
    <hr><h3>Practice history</h3>${history(this.history.slice(0, 6))}`);
    }
    stop() {
      this.active = false;
      clearTimeout(this.retryTimer);
      clearTimeout(this.openTimer);
      this.send({ type: "leave" });
      this.socket?.close();
      this.socket = null;
      this.state = this.local = this.room = this.previous = this.predicted = null;
      this.fire = false;
      this.keys = null;
      this.exit();
    }
    send(msg) {
      if (this.socket?.readyState === 1) {
        const data = JSON.stringify(msg);
        this.sent += data.length;
        this.socket.send(data);
      }
    }
    connect() {
      if (!/^https?:$/.test(window.location.protocol)) {
        this.notify("Start npm run online and open the server URL");
        return;
      }
      if (this.socket?.readyState < 2) return;
      if ($("call")) set(nameKey, $("call").value);
      const status = $("connection");
      if (status) status.textContent = "Connecting\u2026";
      const socket = this.socket = new WebSocket((window.location.protocol === "https:" ? "wss://" : "ws://") + window.location.host + "/arena");
      this.openTimer = setTimeout(() => {
        if (socket.readyState === 0) socket.close();
      }, 5e3);
      socket.onopen = () => this.send({ type: "hello", name: get(nameKey), token: get("ng.guest") });
      socket.onmessage = (e) => {
        if (this.socket !== socket) return;
        this.received += e.data.length;
        this.receive(JSON.parse(e.data));
      };
      socket.onclose = () => {
        if (!this.active || this.socket !== socket) return;
        clearTimeout(this.openTimer);
        if (this.online && this.retry++ < 8) {
          this.notify("Connection lost \xB7 Reconnecting " + this.retry + "/8");
          this.retryTimer = setTimeout(() => this.connect(), Math.min(3e3, this.retry * 500));
        } else {
          this.online = false;
          this.state = this.room = null;
          this.show("Connection unavailable", "<p>Check that you opened the multiplayer server URL. Static hosts and the offline file support practice only.</p>" + button("exit", "Return to title"));
        }
      };
    }
    receive(m) {
      if (m.type === "error") {
        this.notify(m.message);
        if (!this.online && $("connection")) $("connection").textContent = m.message;
        return;
      }
      if (m.type === "welcome") {
        this.id = m.id;
        this.name = m.name;
        this.stats = m;
        this.retry = 0;
        this.online = true;
        this.seq = 0;
        this.pending = [];
        set("ng.guest", m.token);
        return;
      }
      if (m.type === "pong") {
        this.ping = Math.round(performance.now() - m.stamp);
        return;
      }
      if (m.type === "list") {
        this.state = this.room = this.previous = null;
        const st = this.stats;
        this.show("Online / " + safe(this.name), `<div class="arenaGrid"><section><h3>Create room</h3>${options()}
    <label class="row">Invite only<input type="checkbox" id="private"></label>
    <label class="row">Fill empty PvP slots with AI<input type="checkbox" id="fill"></label>
    <div class="actions">${button("create", "Create", "primary")}</div></section><section>
    <div class="bar"><h3>Public rooms</h3>${button("list", "Refresh")}</div>
    ${m.rooms.map((r) => `<div class="row"><span>${modes[r.mode][0]} / ${r.members.length} waiting</span>${button("join:" + r.code, "Join " + r.code)}</div>`).join("") || "<p>No open public rooms.</p>"}
    <label class="row">Invite code<input id="invite" maxlength="8"></label><div class="actions">${button("join", "Join with code")}</div></section></div>
    <hr><h3>Server leaders \xB7 Your XP ${st.xp}</h3>
    ${st.leaders.map((p, j) => `<div class="row">${j + 1} \xB7 ${safe(p.name)} #${p.id.slice(0, 4)} <strong>${p.xp} XP</strong></div>`).join("") || "<p>Complete a match to earn server XP.</p>"}
    <h3>Match history</h3>${history(st.history)}`);
        return;
      }
      if (m.type === "room") {
        const r = this.room = m.room, me = r.members.find((a) => a.id === this.id);
        this.state = null;
        this.show(modes[r.mode][0] + " / " + r.code, `<span class="label">${arenas[r.map]} \xB7 ${r.private ? "Private" : "Public"} \xB7 ${r.fill ? "AI fill enabled" : "Humans only"} \xB7 Friendly fire ${r.friendly ? "on" : "off"}</span>
    <p>${modes[r.mode][2]}. Share invite code <b class="gold">${r.code}</b> with your squad. ${r.members.length}/${modes[r.mode][1]} slots occupied.</p>
    ${r.members.map((p) => `<div class="row"><b>${safe(p.name)} ${p.id === r.owner ? "\xB7 HOST" : ""} ${p.id === this.id ? "\xB7 YOU" : ""}</b><span class="label">${p.offline ? "Disconnected" : p.ready ? "Ready" : "Waiting"}</span></div>`).join("")}
    <div class="actions">${button("leave", "Leave")}${button("ready", me.ready ? "Unready" : "Ready", "primary")}${r.owner === this.id ? button("start", "Launch match") : ""}</div>`);
        return;
      }
      if (m.type === "frame") {
        if (!m.full && (!this.state || m.data.tick !== this.state.tick + 1)) {
          this.send({ type: "sync" });
          return;
        }
        if (m.stats) this.stats = m.stats;
        this.frame(m.full ? m.data : { ...this.state, ...m.data });
      }
    }
    action(act) {
      const [, k, arg] = act.split(":");
      if (k === "exit") {
        this.stop();
        return;
      }
      if (k === "connect") {
        this.connect();
        return;
      }
      if (k === "practice") {
        this.id = "local";
        this.local = new Arena({ ...config(), seed: String(Date.now()), fill: true }, [{ name: "You", id: this.id }]);
        this.local.wait = 50;
        this.pending = [];
        this.seq = 0;
        this.frame(this.local.snapshot());
        return;
      }
      if (k === "create") this.send({ type: k, ...config(), private: $("private").checked, fill: $("fill").checked });
      else if (k === "join") this.send({ type: k, code: arg || $("invite").value.trim() });
      else if (k === "ready") this.send({ type: k, ready: !this.room.members.find((p) => p.id === this.id).ready });
      else if (k === "transfer") {
        const me = this.me, team = this.state.players.filter((p) => p !== me);
        const to = arg === "core" ? "core" : team[Number(arg)]?.id;
        if (this.local) this.local.transfer(this.id, to, 5, me.trade + 1);
        else this.send({ type: k, amount: 5, to, nonce: me.trade + 1 });
      } else this.send({ type: k });
    }
    frame(state) {
      const first = !this.state;
      this.previous = this.state;
      this.state = state;
      this.lastFrame = performance.now();
      const me = this.me = state.players.find((p) => p.id === this.id);
      if (first) {
        this.walls = terrain(state.map);
        this.acc = 0;
        this.lastPing = 0;
        this.fire = false;
        $("home").hidden = $("overlay").hidden = true;
        $("hud").hidden = false;
        $("hud").inert = false;
        $("hud").innerHTML = `<div class="matchTop" id="matchTop"></div><div class="matchInfo" id="matchInfo"></div><div class="matchKeys" id="matchKeys"></div><div class="matchLeave">${button("exit", "Leave")}</div>
    <div class="matchTrade">${state.mode === "coop" ? button("transfer:core", "Deposit 5 metal") + state.players.filter((p) => p !== me).map((p, j) => button("transfer:" + j, "Give 5 \xB7 " + safe(p.name))).join("") : ""}</div>`;
      }
      if (state.result) {
        if (this.previous?.result) return;
        if (this.local) {
          this.history.unshift({ result: state.result, mode: state.mode, kills: me.kills, deaths: me.deaths });
          set(recordKey, JSON.stringify(this.history.slice(0, 25)));
        }
        this.show("Match report", `<h2 class="cyan">${safe(state.result)}</h2><p>${modes[state.mode][0]} \xB7 ${this.local ? "Practice" : "Online"} \xB7 ${state.mode === "coop" ? state.wave + " waves" : state.score.join(" / ")}</p>
    ${[...state.players].sort((a, b) => b.kills - a.kills).map((p) => `<div class="row"><b>${safe(p.name)}</b><span>${p.kills} K / ${p.deaths} D</span></div>`).join("")}<div class="actions">${button("exit", "Title")}${this.local ? "" : button("leave", "Room browser", "primary")}</div>`);
        return;
      }
      this.pending = this.pending.filter((i) => i.seq > me.seq);
      this.predicted = { ...me };
      if (me.hp > 0 && !state.wait) for (const i of this.pending) movePilot(this.predicted, i, this.walls);
      if (this.previous && this.previous.players.find((p) => p.id === me.id)?.hp > me.hp) this.audio.play("hurt");
      const coop = state.mode === "coop";
      $("matchTop").textContent = modes[state.mode][0] + "  /  " + (coop ? "Wave " + state.wave + "/5 \xB7 Core " + state.core + " \xB7 " + state.stock + " metal" : state.mode === "royale" ? state.players.filter((p) => p.hp > 0).length + " alive" : state.score.join(" : ")) + "   \xB7   " + Math.max(0, state.remaining) + "s";
      $("matchKeys").textContent = state.wait ? "Round " + state.round + " in " + Math.ceil(state.wait / 25) : !me.hp ? coop ? "Down \xB7 Ally must hold E nearby" : "Spectating \xB7 " + (state.mode === "team" ? "Respawn " + Math.ceil(me.respawn) : "Eliminated") : coop ? "B Place turret (20) \xB7 Hold E revive / repair \xB7 Pack " + me.metal + "   " + state.lastTrade : "WASD Move  \xB7  Hold fire to shoot  \xB7  " + me.kills + " eliminations";
    }
    update(dt, keys2, mouse2, fps2) {
      if (!this.state || this.state.result) return;
      const s = this.state, now = performance.now(), axis = (a, b) => +keys2.has(a) - keys2.has(b);
      const focus = this.me.hp ? this.predicted : s.players.find((p) => p.hp) || this.me;
      const camera = drawArena(this.view, s, this.previous, this.predicted, focus, this.walls, mouse2, clampFraction((now - this.lastFrame) / 40));
      this.acc += dt;
      while (this.acc >= STEP) {
        this.acc -= STEP;
        const msg = { type: "input", seq: ++this.seq, dx: axis("KeyD", "KeyA"), dy: axis("KeyS", "KeyW"), a: camera, fire: this.fire, action: keys2.has("KeyE"), build: keys2.has("KeyB") };
        if (this.local) {
          this.local.accept(this.id, msg);
          this.local.step();
          this.frame(this.local.snapshot());
          if (this.state.result) return;
        } else if (this.socket?.readyState === 1) {
          this.send(msg);
          this.pending.push(msg);
          if (this.pending.length > 15) this.pending.shift();
          if (this.me.hp && !s.wait) movePilot(this.predicted, msg, this.walls);
        }
        if (this.fire && this.me.hp && !s.wait && now - (this.lastShot || 0) > 180) {
          this.audio.play("gun");
          this.lastShot = now;
        }
      }
      if (!this.local && now - this.lastPing > 1400) {
        this.send({ type: "ping", stamp: now });
        this.lastPing = now;
      }
      if (now - this.traffic >= 1e3) {
        this.rate = (this.received + this.sent) / (now - this.traffic);
        this.traffic = now;
        this.received = this.sent = 0;
      }
      $("matchInfo").textContent = (this.local ? "PRACTICE" : this.socket?.readyState === 1 ? this.ping + " ms" : "Reconnecting") + "   /   " + Math.ceil(this.me.hp) + " HP" + (this.settings.debug ? " \xB7 " + Math.round(fps2) + " FPS \xB7 " + (dt * 1e3).toFixed(1) + " ms \xB7 25 Hz \xB7 " + (this.rate || 0).toFixed(1) + " KB/s \xB7 " + s.players.filter((p) => !p.ai).length + " humans \xB7 " + (s.foes.length + s.players.length + s.shots.length) + " entities" : "");
    }
  };
  var clampFraction = (n) => Math.max(0, Math.min(1, n));

  // src/economy.js
  var structure = (type, x, y) => ({
    kind: "building",
    x,
    y,
    type,
    hp: buildings[type][1],
    max: buildings[type][1],
    level: 1,
    powered: false,
    cd: 0
  });
  var economy = {
    has(i) {
      return this.s.tech.includes(i);
    },
    can(cost2) {
      return !!cost2 && cost2.length <= 6 && cost2.every((n, i) => Number.isSafeInteger(n) && n >= 0 && this.s.stock[i] >= n);
    },
    pay(cost2) {
      if (!this.can(cost2)) {
        this.notify("Insufficient resources");
        return false;
      }
      cost2.forEach((v, i) => this.s.stock[i] -= v);
      return true;
    },
    give(items, quiet = false) {
      const gain = [];
      items.forEach((v, i) => {
        const n = Math.max(0, Math.min(this.cap - this.s.stock[i], v));
        if (n) {
          this.s.stock[i] += n;
          gain.push("+" + n + " " + goods[i]);
        }
      });
      if (!quiet) this.notify(gain.join("   \xB7   ") || "Storage full");
      return gain.length > 0;
    },
    collect(items, quiet = false) {
      const before = this.s.stock[0];
      const accepted = this.give(items, quiet);
      this.s.metrics.metal += this.s.stock[0] - before;
      return accepted;
    },
    grid() {
      const {
        s
      } = this, p = s.p;
      let power = 0, demand = 0, storage2 = 0, drones = +this.has(22) + 2 * this.has(15);
      for (const b of s.base) {
        const net = buildings[b.type][2];
        b.powered = net >= 0;
        if (net > 0) power += Math.floor(net * b.level * b.hp / b.max * (b.type === 1 && this.has(17) ? 1.6 : 1) + 1e-4);
        if (net < 0) demand -= net;
        if (b.type === 3) storage2 += b.level;
      }
      let free = power;
      for (const b of s.base) {
        const cost2 = -buildings[b.type][2];
        if (cost2 > 0 && cost2 <= free) {
          free -= cost2;
          b.powered = true;
        }
        if (b.type === 8 && b.powered) drones += b.level;
      }
      this.power = power;
      this.demand = demand;
      this.drones = Math.min(drones, 6);
      this.cap = 120 + storage2 * 100;
      this.pack = 10 + storage2 * 4;
      p.maxHp = 110 + 10 * (p.level - 1) + 20 * p.armor;
      p.maxShield = 50 + 40 * this.has(5) + 30 * p.coil;
      p.maxEnergy = 100 + 40 * this.has(16);
    },
    produce() {
      const {
        s
      } = this;
      for (const b of s.base) {
        if (this.has(11)) b.hp = Math.min(b.max, b.hp + 3);
        if (!b.powered) continue;
        const n = b.level;
        if (b.type === 7 && dist(b, s.p) < 265) s.p.hp = Math.min(s.p.maxHp, s.p.hp + 5 * n);
        if (b.type === 9 && dist(b, s.p) < 300) s.p.shield = Math.min(s.p.maxShield, s.p.shield + 6 * n);
        if (s.tick % 5) continue;
        if (b.type === 1) this.give([0, n], true);
        if (b.type === 2) {
          this.give([n * (1 + this.has(12)), 0, 0, n * this.has(14)], true);
          if (b.ore != null && (b.ore !== 5 || s.tick % 30 === 0)) this.give(goods.map((_, i) => i === b.ore ? n : 0), true);
        }
        if (b.type === 8) this.give([0, 0, 0, n], true);
      }
    },
    cost(i, rank = 1) {
      return buildings[i][3].map((v, j) => Math.ceil(v * rank * (j === 0 && this.has(8) ? 0.8 : 1)));
    },
    valid(i, x, y) {
      const {
        s,
        world
      } = this, loc = {
        x,
        y
      };
      if (!buildings[i] || !Number.isFinite(x + y) || snap(x) !== x || snap(y) !== y || dist(loc, s.p) > 410) return "Build within 410 units";
      if (!i && s.base.some((b) => !b.type)) return "Only one command center";
      if (Math.max(Math.abs(x - s.p.x), Math.abs(y - s.p.y)) < 46 || s.bots.some((e) => dist(loc, e) < 36 + e.r) || world.collision(x, y, 30)) return "Site occupied";
      if (s.relays.some((o) => dist(o, loc) < 80) || sites.some((b, k) => k && dist(loc, b) < 85) || world.near.some((o) => !o.solid && dist(o, loc) < 48)) return "Protected site";
      if (s.base.length >= 100) return "Settlement at capacity";
      if (!this.can(this.cost(i))) return "Insufficient resources";
      return "";
    },
    build(i, x, y) {
      const err = this.valid(i, x, y);
      if (err) {
        this.notify(err);
        return false;
      }
      if (!this.pay(this.cost(i))) return false;
      const b = structure(i, x, y);
      const node2 = this.world.near.filter((o) => o.kind === "node" && dist(o, b) <= 256).sort((a, c2) => dist(a, b) - dist(c2, b))[0];
      if (node2) b.ore = node2.type;
      this.s.base.push(b);
      this.load();
      this.grid();
      this.xp(16);
      this.check();
      this.sound("build");
      this.notify(buildings[i][0] + (b.powered ? " online" : " \xB7 needs power"));
      return true;
    },
    manage(b, action2) {
      if (!this.s.base.includes(b)) return;
      if (action2 === "upgrade" && b.level < 3 && this.pay(this.cost(b.type, b.level))) {
        b.level++;
        b.max += Math.floor(buildings[b.type][1] * 0.55);
        b.hp = b.max;
      }
      if (action2 === "repair" && b.hp < b.max && this.pay([Math.ceil((b.max - b.hp) / 35)])) b.hp = b.max;
      if (action2 === "dismantle" && b.type) {
        this.s.base.splice(this.s.base.indexOf(b), 1);
        this.give(this.cost(b.type).map((v) => Math.floor(v * 0.6)));
        this.load();
      }
      this.grid();
      this.check();
    },
    researchReason(i) {
      if (this.has(i)) return "Online";
      if (i % 4 && !this.has(i - 1)) return "Previous tier required";
      if (i % 4 && !this.s.base.some((b) => b.type === 6 && b.powered)) return "Power a research lab";
      if (!this.can(researchCost(i))) return "Insufficient resources";
      return "";
    },
    research(i) {
      if (!tech[i] || this.researchReason(i) || !this.pay(researchCost(i))) return false;
      this.s.tech.push(i);
      this.grid();
      this.xp(24);
      this.check();
      this.notify(tech[i][0] + " online");
      this.sound("build");
      return true;
    },
    recipeReason(i) {
      const [, , cost2, id] = recipes[i], p = this.s.p;
      if (p.weapons.includes(id)) return "Equipped in arsenal";
      if (id === 3 && !this.has(1)) return "Research plasma weapons";
      if ((id === "tune" || id === "armor") && p[id] >= 5 || id === "coil" && p.coil >= 3) return "Max rank";
      if (["med", "cell"].includes(id) && p.med + p.cell >= this.pack || id === "alloy" && this.s.stock[0] + 22 > this.cap) return "Capacity reached";
      if (!this.can(cost2)) return "Insufficient resources";
      return "";
    },
    craft(i) {
      if (!recipes[i] || this.recipeReason(i) || !this.pay(recipes[i][2])) return false;
      const id = recipes[i][3], p = this.s.p;
      if (typeof id === "number") {
        p.weapons.push(id);
        p.weapon = id;
      } else if (id === "alloy") this.give([22], true);
      else p[id]++;
      this.grid();
      this.sound("build");
      this.notify(recipes[i][0] + " fabricated");
      return true;
    },
    use(id) {
      const p = this.s.p, med = id === "med", stat = med ? "hp" : "energy", max = med ? p.maxHp : p.maxEnergy;
      if (!p[id] || p[stat] >= max) {
        this.notify(!p[id] ? "Pack empty" : "Already full");
        return;
      }
      p[id]--;
      p[stat] = Math.min(max, p[stat] + (med ? 50 : 65));
      this.sound("pickup");
    },
    equip(id) {
      if (this.s.p.weapons.includes(id)) {
        this.s.p.weapon = id;
        this.notify(weapons[id][0]);
      }
    },
    trade(i, buy) {
      const price = [0, 2, 3, 2, 2, 10][i] + Math.floor(this.s.time / 100) % 2;
      if (!i || !goods[i]) return;
      const from = buy ? 0 : i, to = buy ? i : 0, n = buy ? 1 : Math.max(1, price - 1), cost2 = buy ? price : 1;
      if (this.s.stock[from] < cost2 || this.s.stock[to] + n > this.cap) {
        this.notify("Check storage and balance");
        return;
      }
      this.s.stock[from] -= cost2;
      this.s.stock[to] += n;
      this.sound("pickup");
    }
  };

  // src/combat.js
  var tau = Math.PI * 2;
  var angle = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
  var nearest = (list, p, limit, allowed) => {
    let found;
    for (const a of list) {
      const d = dist(a, p);
      if (d < limit && (!allowed || allowed(a))) {
        limit = d;
        found = a;
      }
    }
    return found;
  };
  function release(list, pool, i) {
    const item = list[i];
    list[i] = list.at(-1);
    list.pop();
    pool.push(item);
  }
  var combat = {
    free(center, r) {
      for (let i = 0; i < 48; i++) {
        const a = this.rand() * tau, x = center.x + Math.cos(a) * r, y = center.y + Math.sin(a) * r;
        if (!this.world.collision(x, y, 26)) return {
          x,
          y
        };
        if (i % 8 === 7) r += 48;
      }
      for (let i = 0; i < 16; i++) {
        const x = Math.round(center.x / 512) * 512, y = clamp(Math.round(center.y / 64 + i % 16 - 8) * 64, -4992, 4992);
        if (!this.world.collision(x, y, 24)) return {
          x,
          y
        };
      }
      return {
        x: this.s.p.x,
        y: this.s.p.y
      };
    },
    spawn(type, x, y, extra) {
      if (this.s.bots.length >= 330 && type < 5 && !extra?.raid) return;
      const stats = enemies[type], hp = Math.round(stats[1] * (0.62 + 0.38 * this.difficulty));
      this.s.bots.push({
        x,
        y,
        type,
        hp,
        max: hp,
        r: stats[3],
        home: {
          x,
          y
        },
        angle: 0,
        state: "patrol",
        alert: 0,
        cd: 1,
        phase: 1,
        repath: 0,
        scan: 0,
        slow: 0,
        stun: 0,
        hit: 0,
        seed: this.rand() * tau,
        ...extra
      });
    },
    effect(x, y, color, kind, life, size, vx = 0, vy = 0, text2 = "") {
      if (this.fx.length >= 600) return;
      const f = this.fxPool.pop() || {};
      Object.assign(f, {
        x,
        y,
        color,
        kind,
        life,
        max: life,
        size,
        vx,
        vy,
        text: text2
      });
      this.fx.push(f);
    },
    burst(x, y, color, n) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * tau, v = 30 + Math.random() * 160;
        this.effect(x, y, color, "spark", 0.18 + 0.35 * Math.random(), 1 + Math.random() * 3, Math.cos(a) * v, Math.sin(a) * v);
      }
    },
    explode(o, r, color) {
      this.burst(o.x, o.y, color, 20);
      this.effect(o.x, o.y, color, "ring", 0.38, r);
      if (dist(o, this.s.p) < 620) {
        this.sound("boom");
        this.shake = Math.max(this.shake, 5);
      }
    },
    hurt(n, a = this.s.p) {
      const {
        s
      } = this, p = s.p;
      if (a !== p) {
        if (a.hp <= 0) return;
        const field = s.base.some((b) => b.type === 9 && b.powered && dist(b, a) < 300);
        a.hp -= n * (this.has(10) ? 0.65 : 1) * (field ? 0.5 : 1);
        if (a.hp <= 0) {
          if (!a.type) s.coreLost = true;
          s.base.splice(s.base.indexOf(a), 1);
          this.world.index();
          this.grid();
          this.notify(buildings[a.type][0] + " destroyed");
          this.explode(a, 65, "#ff6844");
        } else if (a.type <= 1) this.grid();
        return;
      }
      if (p.immune > 0) return;
      p.lastHit = s.time;
      n *= this.has(4) ? 0.82 : 1;
      const absorb = Math.min(p.shield, n);
      p.shield -= absorb;
      p.hp = Math.max(0, p.hp - n + absorb);
      this.flash = 0.32;
      this.shake = 4;
      this.sound("hurt");
    },
    hit(e, n, critical = false) {
      if (e.hp <= 0) return;
      const {
        s
      } = this;
      e.hp -= Math.round(n);
      e.hit = 0.095;
      e.alert = 6;
      this.effect(e.x, e.y - e.r, critical ? "#ffcb51" : "#fff", "text", 0.63, critical ? 19 : 14, 0, -44, Math.round(n) + (critical ? "!" : ""));
      this.burst(e.x, e.y, enemies[e.type][8], 3);
      if (e.hp > 0) return;
      this.explode(e, e.r * 2, "#ff793e");
      this.xp(e.type >= 5 ? 280 : e.type === 1 ? 24 : 13);
      s.metrics.kills++;
      if (e.origin) s.spawns[e.origin] = s.time + 150;
      if (e.type >= 5) {
        if (e.type === 5) s.archon = true;
        else s.metrics.warden++;
        s.found["done" + sites[e.type === 5 ? 3 : 4].name] = true;
        this.give([45, 20, 8, 14, 7, 5]);
        this.check();
      }
      s.loot.push({
        x: e.x,
        y: e.y,
        end: s.time + 62,
        items: [3 + Math.floor(this.rand() * 5), 2, +(this.rand() < 0.32), 1, +(this.rand() < 0.4), +(this.rand() < 0.1)]
      });
    },
    area(point, r, damage, emp = false) {
      for (const e of this.s.bots) if (dist(point, e) < r + e.r) {
        if (emp) e.stun = this.has(23) ? 5 : 1.5;
        else e.slow = 2;
        this.hit(e, damage);
      }
    },
    ability(action2) {
      const {
        p
      } = this.s;
      if (action2 === "emp" && p.energy >= 32 && p.emp <= 0) {
        const radius = this.has(19) ? 280 : 200;
        p.energy -= 32;
        p.emp = 5;
        this.explode(p, radius, "#22efff");
        this.area(p, radius, this.has(19) ? 100 : 50, true);
      } else if (action2 === "orb" && this.has(3) && p.energy >= 60 && p.orb <= 0) {
        const target = this.aim || p;
        p.energy -= 60;
        p.orb = 12;
        this.explode(target, 185, "#ffd451");
        this.area(target, 185, 380);
        this.effect(target.x, target.y, "#fff5be", "beam", 0.55, 34);
      } else this.notify(action2 === "orb" && !this.has(3) ? "Research orbital strike" : "Ability recharging \xB7 check energy");
    },
    fire(a, dir, v, n, color, hostile = false, blast = false, origin = null) {
      if (this.shots.length >= 420) return;
      const b = this.shotPool.pop() || {};
      Object.assign(b, {
        x: a.x,
        y: a.y,
        vx: Math.cos(dir) * v,
        vy: Math.sin(dir) * v,
        n,
        color,
        hostile,
        blast,
        crit: false,
        life: hostile ? 3 : 1.22,
        origin,
        angle: dir
      });
      this.shots.push(b);
    },
    attack() {
      const {
        s
      } = this, p = s.p, w = p.weapon, [, n, cd, cost2] = weapons[w];
      if (p.cd > 0 || p.energy < cost2) return;
      p.cd = cd;
      p.energy -= cost2;
      const crit = this.rand() < 0.08 + (w === 4 ? 0.16 : 0) + 0.15 * this.has(2);
      const damage = n * (1 + p.tune * 0.1 + (p.level - 1) * 0.04 + 0.2 * this.has(0)) * (crit ? 2 : 1);
      this.sound(w === 1 ? "slash" : "gun");
      if (w === 1) {
        this.effect(p.x, p.y, "#39ffef", "slash", 0.2, 100, 0, 0, p.angle);
        for (const e of s.bots) if (dist(e, p) < 100 + e.r && Math.cos(angle(p, e) - p.angle) > 0.08 && this.world.clear(p, e)) {
          this.hit(e, damage, crit);
          p.energy = Math.min(p.maxEnergy, p.energy + 6);
        }
      } else {
        for (let i = 0; i < (w === 2 ? 7 : 1); i++) {
          this.fire(p, p.angle + (w === 2 ? (i - 3) * 0.078 : 0), [830, 0, 670, 640, 1180][w], damage, w === 3 ? "#db64ff" : crit ? "#ffc558" : "#38fafa", false, w === 3);
          this.shots.at(-1).crit = crit;
        }
        this.shake = Math.max(this.shake, w === 0 ? 1.5 : 3);
        this.burst(p.x + Math.cos(p.angle) * 30, p.y + Math.sin(p.angle) * 30, "#67fffb", 4);
      }
      for (const e of s.bots) if (dist(p, e) < (w === 1 ? 150 : 465)) e.alert = Math.max(e.alert, 3);
    },
    player(dt, input2) {
      const {
        s
      } = this, p = s.p;
      for (const k of ["cd", "immune", "emp", "orb", "dodge"]) p[k] = Math.max(0, p[k] - dt);
      if (input2.aim) {
        this.aim = input2.aim;
        p.angle = angle(p, input2.aim);
      }
      let dx = input2.dx || 0, dy = input2.dy || 0, m = Math.hypot(dx, dy), sprint = input2.sprint && m && p.stamina > 1;
      if (m) {
        dx /= m;
        dy /= m;
      }
      if (input2.dodge && p.dodge <= 0 && p.stamina >= (this.has(7) ? 12 : 24)) {
        p.stamina -= this.has(7) ? 12 : 24;
        p.immune = 0.32;
        p.dodge = 0.2;
        p.dx = m ? dx : Math.cos(p.angle);
        p.dy = m ? dy : Math.sin(p.angle);
        this.sound("slash");
      }
      input2.dodge = false;
      let speed = (input2.walk ? 85 : sprint ? 293 : 184) * (this.has(9) ? 1.15 : 1);
      if (p.dodge > 0) {
        dx = p.dx;
        dy = p.dy;
        speed = 620;
        this.burst(p.x, p.y, "#79ffff", 1);
      }
      if (m || p.dodge > 0) {
        this.world.move(p, dx * speed * dt, dy * speed * dt, 14);
        const step = Math.floor(p.walk / Math.PI);
        p.walk += dt * speed * 0.057;
        if (Math.floor(p.walk / Math.PI) > step) this.sound("step");
      }
      p.stamina = clamp(p.stamina + (sprint ? -21 : 15) * dt, 0, 100);
      p.energy = Math.min(p.maxEnergy, p.energy + (this.has(18) ? 12 : 7.5) * dt);
      if (s.time - p.lastHit > 4) p.shield = Math.min(p.maxShield, p.shield + dt * (s.weather === 3 ? 3 : 9));
      if (this.has(6)) p.hp = Math.min(p.maxHp, p.hp + dt * 2);
      if (input2.attack) this.attack();
      if (region(p.x, p.y) === 2 && this.world.near.some((o) => o.kind === "hazard" && dist(p, o) < 55)) this.hurt(16 * dt);
      for (let i = s.loot.length - 1; i >= 0; i--) {
        const o = s.loot[i], d = dist(o, p);
        if (d < 60) {
          this.collect(o.items, true);
          this.sound("pickup");
          s.loot.splice(i, 1);
        } else if (s.time > o.end) s.loot.splice(i, 1);
        else if (d < 145) {
          o.x += (p.x - o.x) * dt * 6;
          o.y += (p.y - o.y) * dt * 6;
        }
      }
    },
    think(e, dt) {
      const {
        s,
        world
      } = this, p = s.p, t = e.type, stats = enemies[t], d = dist(p, e), boss = t >= 5;
      if (d > 950 && !e.raid && !boss && !s.base.some((b) => dist(b, e) < 550)) return;
      e.hit -= dt;
      e.stun -= dt;
      e.slow -= dt;
      e.cd -= dt;
      e.repath -= dt;
      e.alert -= dt;
      e.scan -= dt;
      if (e.stun > 0) return;
      if (boss) {
        const phase = e.hp < e.max * 0.32 ? 3 : e.hp < e.max * 0.68 ? 2 : 1;
        if (e.phase < phase) {
          e.phase = phase;
          this.notify(stats[0] + " \xB7 Phase " + phase);
          this.sound("alert");
          for (let i = 0; i < phase; i++) {
            const a = this.free(e, 140);
            this.spawn(phase === 3 ? 4 : 3, a.x, a.y, {
              alert: 8
            });
          }
        }
      }
      if (e.scan <= 0) {
        e.scan = 0.18;
        const range2 = stats[4] * (this.night ? 1.26 : 1) * (s.weather === 2 ? 0.67 : 1);
        if (d < range2 && world.clear(e, p)) {
          if (e.alert <= 0) {
            if (d < 425) this.sound("alert");
            for (const ally of s.bots) if (dist(e, ally) < 240) ally.alert = 4;
            if (t === 0 && !e.called && s.threat > 0) {
              e.called = true;
              const a = this.free(e, 130);
              this.spawn(3, a.x, a.y, {
                alert: 5
              });
            }
          }
          e.alert = 5;
        }
      }
      let target = e.alert > 0 && d < (e.raid ? 220 : 820) ? p : null;
      if (!target && !boss) target = nearest(s.base, e, e.raid ? Infinity : 330);
      if (!target && e.raid && s.mode === "survival") target = p;
      if (!target) {
        if (e.raid && !s.base.length) e.raid = false;
        e.state = "patrol";
        const a = s.time * 0.48 + e.seed;
        if (dist(e, e.home) > 230) {
          e.angle = angle(e, e.home);
        } else e.angle = a;
        world.move(e, Math.cos(e.angle) * dt * 38, Math.sin(e.angle) * dt * 38, e.r);
        return;
      }
      let range = stats[5] + (target === p ? 0 : 34), len = dist(e, target), dir = angle(e, target);
      const clear2 = world.clear(e, target);
      e.angle = dir;
      let move = stats[2] * dt * (e.slow > 0 ? 0.48 : 1) * (this.night ? 1.12 : 1);
      if (clear2 && len < range) {
        const melee = t === 3 || t === 4;
        if (!melee && len < range * 0.63 && !e.raid && !boss) {
          e.state = "retreat";
          dir += Math.PI;
        } else {
          e.state = "guard";
          move = melee || e.raid ? 0 : move * 0.44;
          dir += Math.sign(Math.sin(e.seed + s.time)) * Math.PI / 2;
        }
        if (e.cd <= 0) {
          const n = stats[6] * this.difficulty;
          if (melee) this.hurt(n, target);
          else {
            const spread = boss ? e.phase * 2 - 1 : t === 1 ? 1 : 0;
            for (let j = -spread; j <= spread; j++) this.fire(e, e.angle + j * 0.16, t === 2 ? 535 : 245 + e.phase * 26, n, stats[8], true);
            if (boss && e.phase === 3) for (let j = 0; j < 14; j++) this.fire(e, s.time + j * tau / 14, 188, n * 0.68, "#fa4a88", true);
          }
          e.cd = stats[7] * (boss ? 1.15 - e.phase * 0.15 : 1) * (this.night ? 0.9 : 1);
        }
      } else {
        e.state = "pursue";
        if (!clear2 || !world.clear(e, target, e.r)) {
          if (e.repath <= 0) {
            e.path = world.route(e, target, e.r);
            e.repath = 0.6 + e.seed * 0.04;
          }
          while (e.path?.length && dist(e, e.path.at(-1)) < 7) e.path.pop();
          if (e.path?.length) dir = angle(e, e.path.at(-1));
        }
      }
      const oldX = e.x, oldY = e.y;
      world.move(e, Math.cos(dir) * move, Math.sin(dir) * move, e.r);
      if (move && oldX === e.x && oldY === e.y) {
        const wall = world.collision(e.x + Math.cos(e.angle) * 6, e.y + Math.sin(e.angle) * 6, e.r);
        if (wall?.kind === "building" && e.cd <= 0) {
          this.hurt(stats[6] * 1.5, wall);
          e.cd = 1;
        }
        e.repath = Math.min(e.repath, 0.15);
      }
      for (const other of this.active) if (e !== other && Math.abs(other.x - e.x) < e.r + other.r) {
        const gap = dist(e, other);
        if (gap < e.r + other.r) {
          const a = gap ? angle(other, e) : e.seed;
          world.move(e, Math.cos(a) * dt * 50, Math.sin(a) * dt * 50, e.r);
        }
      }
    },
    resolve(dt) {
      const {
        s,
        world
      } = this;
      for (let i = this.shots.length - 1; i >= 0; i--) {
        const b = this.shots[i];
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.life -= dt;
        const block = world.collision(b.x, b.y, 4, b.origin);
        let stop = !!block;
        if (block?.kind === "building" && b.hostile) this.hurt(b.n, block);
        if (block?.kind === "wreck" && !b.hostile) {
          s.broken[block.id] = true;
          world.blocks.delete(block.id);
          this.explode(block, 45, "#ff9537");
          this.collect([6, 0, 0, 2, 2], true);
        }
        if (!stop && b.hostile && dist(s.p, b) < 19) {
          this.hurt(b.n);
          stop = true;
        }
        if (!stop && !b.hostile) {
          for (const e of this.active) if (e.hp > 0 && dist(e, b) < e.r + 6) {
            if (!b.blast) this.hit(e, b.n, b.crit);
            stop = true;
            break;
          }
        }
        if (stop || b.life <= 0) {
          if (b.blast) {
            this.explode(b, 112, b.color);
            this.area(b, 112, b.n);
          } else if (stop) this.burst(b.x, b.y, b.color, 4);
          release(this.shots, this.shotPool, i);
        }
      }
    },
    drone(i) {
      const {
        p,
        time: time2
      } = this.s, a = time2 * 1.35 + i * tau / this.drones;
      return {
        x: p.x + Math.cos(a) * 60,
        y: p.y + Math.sin(a) * 60
      };
    },
    fight(dt) {
      const {
        s
      } = this;
      this.shake = Math.max(0, this.shake - dt * 27);
      this.flash = Math.max(0, this.flash - dt * 1.3);
      for (let i = this.fx.length - 1; i >= 0; i--) {
        const f = this.fx[i];
        f.x += f.vx * dt;
        f.y += f.vy * dt;
        f.life -= dt;
        if (f.life <= 0) release(this.fx, this.fxPool, i);
      }
      this.active ??= [];
      this.active.length = 0;
      for (const e of s.bots) if (e.hp > 0 && (e.raid || e.type >= 5 || dist(e, s.p) < 1050 || s.base.some((b) => dist(b, e) < 600))) this.active.push(e);
      for (const e of this.active) this.think(e, dt);
      for (const b of s.base) if (b.type === 5 && b.powered && (b.cd -= dt) <= 0) {
        const e = nearest(this.active, b, 440, (a) => this.world.clear(a, b));
        if (e) {
          b.angle = angle(b, e);
          this.fire(b, b.angle, 680, (18 + b.level * 9) * (this.has(13) ? 1.4 : 1), "#6afaff", false, false, b);
          b.cd = 0.42;
        } else b.cd = 0.15;
      }
      if (this.drones && (this.droneCd -= dt) <= 0) {
        this.droneCd = 0.6;
        for (let i = 0; i < this.drones; i++) {
          const o = this.drone(i), e = nearest(this.active, o, 355);
          if (e) this.fire(o, angle(o, e), 620, 17, "#97fd82");
        }
      }
      this.resolve(dt);
      for (let i = s.bots.length - 1; i >= 0; i--) if (s.bots[i].hp <= 0) s.bots.splice(i, 1);
    }
  };

  // src/game.js
  var SAVE = "neon.2189.v1";
  function initial(seed, difficulty = 1, mode = "campaign") {
    return {
      version: 1,
      seed,
      difficulty,
      mode,
      time: 0,
      tick: 0,
      p: {
        x: 0,
        y: 0,
        angle: 0,
        hp: 110,
        stamina: 100,
        energy: 100,
        shield: 50,
        med: 3,
        cell: 2,
        armor: 0,
        coil: 0,
        tune: 0,
        level: 1,
        xp: 0,
        weapon: 0,
        weapons: [0, 1],
        cd: 0,
        immune: 0,
        emp: 0,
        orb: 0,
        lastHit: -10,
        dodge: 0,
        walk: 0
      },
      base: [structure(0, -128, 0)],
      tech: [],
      stock: [40, 18, 6, 10, 4, 1],
      broken: {},
      mined: {},
      seen: {},
      found: {},
      spawns: {},
      bots: [],
      loot: [],
      metrics: {
        kills: 0,
        regions: 0,
        metal: 0,
        defenses: 0,
        secrets: 0,
        warden: 0,
        nodes: 0
      },
      stage: 0,
      accepted: [],
      done: [],
      badges: [],
      saved: false,
      archon: false,
      won: false,
      weather: 0,
      event: null,
      nextEvent: 62,
      nextRaid: 175,
      raids: 0,
      raid: false,
      threat: 0,
      mark: null,
      survivalStart: 0,
      relays: []
    };
  }
  function readSave(storage2) {
    try {
      const s = JSON.parse(storage2.getItem(SAVE));
      if (!s || s.version !== 1 || typeof s.seed !== "string" || s.seed.length > 40 || !["campaign", "survival"].includes(s.mode) || ![0, 1, 2].includes(s.difficulty)) return null;
      if (s.time < 0 || s.p?.level < 1 || s.p?.level > 1e4 || s.p?.xp < 0 || s.p?.xp > 1e7 || !Number.isFinite(s.time) || !Number.isSafeInteger(s.tick)) return null;
      if (!Number.isInteger(s.weather) || s.weather < 0 || s.weather > 3) return null;
      if (s.event && (!Number.isFinite(s.event.end + s.event.x + s.event.y) || s.event.kind !== "drop")) return null;
      if (s.mark && !Number.isFinite(s.mark.x + s.mark.y)) return null;
      const template = initial("x");
      for (const [k, v] of Object.entries(template)) if (v !== null && (typeof v === "number" && !Number.isFinite(s[k]) || !Object.hasOwn(s, k) || s[k] === null || typeof s[k] !== typeof v || Array.isArray(s[k]) !== Array.isArray(v))) return null;
      for (const obj of ["p", "metrics"]) for (const [k, v] of Object.entries(template[obj])) if (typeof v === "number" && !Number.isFinite(s[obj][k])) return null;
      if (!Number.isInteger(s.stage) || !story[s.stage] || !Array.isArray(s.p.weapons) || !s.p.weapons.includes(s.p.weapon) || s.p.weapons.some((i) => !Number.isInteger(i) || i < 0 || i > 4) || s.stock.length !== 6 || s.stock.some((n) => !Number.isSafeInteger(n) || n < 0)) return null;
      if (s.base.length > 100 || s.bots.length > 500 || s.tech.some((i) => !Number.isInteger(i) || i < 0 || i >= 24) || s.accepted.some((i) => !quests[i])) return null;
      for (const o of [s.p, ...s.base, ...s.bots, ...s.loot, ...s.relays]) if (!Number.isFinite(o.x + o.y) || Math.max(Math.abs(o.x), Math.abs(o.y)) > 5200) return null;
      if (s.bots.some((e) => e.path && (!Array.isArray(e.path) || e.path.some((pt) => !Number.isFinite(pt.x + pt.y)))) || s.loot.some((o) => !Array.isArray(o.items) || o.items.length !== 6 || o.items.some((n) => !Number.isSafeInteger(n) || n < 0))) return null;
      if (s.bots.some((e) => ![e.hp, e.max, e.angle, e.cd, e.scan, e.repath, e.phase, e.slow, e.stun, e.seed, e.alert].every(Number.isFinite))) return null;
      if (s.p.dodge > 0 && !Number.isFinite(s.p.dx + s.p.dy)) return null;
      if (s.base.some((b) => !buildings[b.type] || !Number.isFinite(b.hp + b.max + b.level)) || s.bots.some((e) => !Number.isFinite(e.hp + e.max + e.r + e.home?.x + e.home?.y) || !Number.isInteger(e.type) || e.type < 0 || e.type > 6)) return null;
      return s;
    } catch {
      return null;
    }
  }
  var Game = class {
    constructor(s, events = {}) {
      this.s = s;
      this.world = new World(s);
      this.events = events;
      this.notify = events.notify || (() => {
      });
      this.sound = events.sound || (() => {
      });
      this.rand = random(hash(s.seed + "@" + s.tick));
      this.fx = [];
      this.shots = [];
      this.fxPool = [];
      this.shotPool = [];
      this.shake = 0;
      this.flash = 0;
      this.droneCd = 0;
      this.dead = s.p.hp <= 0;
      this.grid();
      this.load();
      this.scan();
    }
    load() {
      const {
        s
      } = this;
      const fresh = this.world.load();
      if (!fresh.length) return;
      s.bots = s.bots.filter((e) => {
        if (e.raid || e.type >= 5 || dist(e, s.p) < 1840 || s.base.some((b) => dist(e, b) < 1240)) return true;
        if (e.origin) delete s.spawns[e.origin];
        return false;
      });
      for (const c2 of fresh) for (const p of c2.spawn) {
        if (s.spawns[p.id] > s.time || s.bots.some((e) => e.origin === p.id)) continue;
        if (!this.world.collision(p.x, p.y, 24)) this.spawn(p.type, p.x, p.y, {
          origin: p.id
        });
      }
    }
    save(storage2) {
      try {
        storage2.setItem(SAVE, JSON.stringify(this.s));
        return true;
      } catch {
        return false;
      }
    }
    get night() {
      return this.hour >= 19 || this.hour < 6;
    }
    get hour() {
      return (9 + this.s.time / 16) % 24;
    }
    get difficulty() {
      const s = this.s;
      return [0.7, 1, 1.37][s.difficulty] * (1 + Math.min(0.8, s.time / 1800 + (s.p.level - 1) * 0.026));
    }
    xp(n) {
      const p = this.s.p;
      p.xp += Math.round(n * (this.has(21) ? 1.5 : 1));
      while (p.xp >= p.level * 80) {
        p.xp -= p.level * 80;
        p.level++;
        this.grid();
        p.hp = p.maxHp;
        this.notify("Level " + p.level + " \xB7 Health restored");
        this.sound("level");
      }
    }
    scan() {
      const {
        s
      } = this, {
        p
      } = s, r = region(p.x, p.y);
      if (!s.found["r" + r]) {
        s.found["r" + r] = true;
        s.metrics.regions++;
        if (s.metrics.regions > 1) {
          this.notify("Discovered \xB7 " + regions[r][0]);
          this.xp(26);
        }
      }
      const range = this.has(20) ? 6 : 3;
      for (let j = -range; j <= range; j++) for (let i = -range; i <= range; i++) if (i * i + j * j <= range * range) s.seen[key(Math.round(p.x / 192) + i, Math.round(p.y / 192) + j)] = 1;
      for (const site of sites) if (dist(p, site) < (this.has(20) ? 660 : 300) && !s.found[site.name]) {
        s.found[site.name] = true;
        if (site.type !== "base") this.notify("Signal \xB7 " + site.name);
      }
      if (s.mark && dist(p, s.mark) < 70) s.mark = null;
    }
    visible(o) {
      const {
        s
      } = this;
      return !s.broken[o.id] && !(s.mined[o.id] > s.time) && (!o.hidden || this.has(20) || dist(o, s.p) < 125);
    }
    activeSite(site) {
      if (site.type === "base" || this.s.found["done" + site.name]) return false;
      if (site.type === "boss" && this.s.bots.some((e) => e.type === (site === sites[3] ? 5 : 6))) return false;
      return true;
    }
    nearby() {
      const {
        s
      } = this, p = s.p;
      let d = 96, closest = null;
      const test = (o) => {
        const n = dist(p, o);
        if (n < d) {
          closest = o;
          d = n;
        }
      };
      for (const o of this.world.near) if (o.kind === "node" && this.visible(o)) test(o);
      for (const b of s.base) test(b);
      for (const site of sites) if (this.activeSite(site)) test(site);
      for (const relay of s.relays) test(relay);
      if (s.event && s.event.kind === "drop") test(s.event);
      return closest;
    }
    interact() {
      const {
        s
      } = this, o = this.nearby();
      if (!o) {
        this.notify("Move closer to a deposit, signal or structure");
        return;
      }
      if (o.kind === "building") {
        if (!o.type && s.stage === 6) {
          if (s.raid) {
            this.notify("Eliminate the raiders before transmission");
            return;
          }
          if (!s.metrics.defenses) {
            this.raid();
            return;
          }
          s.stage++;
          if (s.mode === "campaign") this.win();
          else this.notify("Network restored \xB7 Keep the signal alive");
          return;
        }
        this.events.open?.("manage", o);
        return;
      }
      if (o.kind === "node") {
        const list = [[17, 0, 0, 3], [4, 14, 1, 1], [5, 0, 7, 1], [8, 3, 0, 8], [5, 0, 0, 1, 9], [3, 0, 2, 2, 0, 2]][o.type];
        if (!this.collect(list)) return;
        s.mined[o.id] = s.time + 92;
        s.metrics.nodes++;
        this.xp(12);
      } else if (o.type === "trade") {
        this.events.open?.("trade", o);
        return;
      } else if (o.type === "boss") {
        const type = o === sites[3] ? 5 : 6;
        if (type === 5 && s.stage < 5) {
          this.notify("Spire locked \xB7 Rescue the engineer first");
          return;
        }
        if (!s.bots.some((e) => e.type === type)) {
          this.spawn(type, o.x, o.y - 128);
          this.notify("Hostile core awakened");
          this.sound("alert");
        }
        return;
      } else if (o.type === "rescue") {
        s.saved = true;
        s.found["done" + o.name] = true;
        this.give([42, 18, 6, 10, 8, 3]);
        this.xp(100);
        this.events.open?.("rescue");
      } else if (o.type === "secret") {
        s.found["done" + o.name] = true;
        s.metrics.secrets++;
        this.collect([30, 20, 10, 12, 8, 5]);
        this.xp(90);
      } else if (o.kind === "relay") {
        if (s.bots.some((e) => dist(o, e) < 240)) {
          this.notify("Eliminate nearby guards to disable the relay");
          return;
        }
        s.relays.splice(s.relays.indexOf(o), 1);
        s.threat = Math.max(0, s.threat - 1);
        this.give([20, 16, 6, 7, 4, 2]);
        this.xp(62);
        this.notify("Sector reclaimed");
      } else if (o.kind === "drop") {
        s.event = null;
        this.collect([26, 18, 5, 6, 5, 2]);
        this.xp(24);
      }
      this.burst(o.x, o.y, "#47edff", 14);
      this.sound("pickup");
      this.check();
    }
    accept(i) {
      if (quests[i] && !this.s.accepted.includes(i)) {
        this.s.accepted.push(i);
        this.check();
      }
    }
    check() {
      const {
        s
      } = this, m = s.metrics, built = (i) => s.base.some((b) => b.type === i && b.powered);
      const goals = [m.nodes >= 3, built(1), built(2) && built(5), built(6) && s.tech.length > 0, s.saved, s.archon];
      while (goals[s.stage]) {
        s.stage++;
        this.xp(40);
        this.give([20, 8, 2, 4, 1, 0], true);
        this.notify("Mission complete \xB7 " + story[s.stage - 1][0]);
        this.sound("level");
      }
      for (const i of s.accepted) {
        const [label2, , n, metric, reward] = quests[i];
        if (!s.done.includes(i) && m[metric] >= n) {
          s.done.push(i);
          this.xp(50);
          this.give(reward);
          this.notify("Contract complete \xB7 " + label2);
        }
      }
      for (const [condition, name] of [[m.kills >= 1, "First spark"], [s.tech.length >= 6, "Futurist"], [m.regions === 6, "Cartographer"], [m.defenses >= 3, "Fortress"], [s.archon, "Liberator"]]) if (condition && !s.badges.includes(name)) {
        s.badges.push(name);
        this.notify("Achievement \xB7 " + name);
      }
    }
    get target() {
      const {
        s
      } = this;
      if (s.mark) return s.mark;
      if (s.raid) {
        const hostiles = s.bots.filter((e) => e.raid);
        if (hostiles.length) return hostiles.reduce((x, y) => dist(x, s.p) < dist(y, s.p) ? x : y);
      }
      if (!s.stage) {
        let min = Infinity, closest = null;
        for (const o of this.world.near) if (o.kind === "node" && this.visible(o) && dist(s.p, o) < min) {
          min = dist(s.p, o);
          closest = o;
        }
        return closest;
      }
      if (s.stage === 4) return sites[2];
      if (s.stage === 5) return s.bots.find((e) => e.type === 5) || sites[3];
      if (s.stage === 6) return s.base.find((b) => !b.type);
      return s.event?.kind === "drop" ? s.event : null;
    }
    win() {
      if (!this.s.won) {
        this.s.won = true;
        this.sound("level");
        this.events.open?.("victory");
      }
    }
    respawn() {
      const {
        s
      } = this, p = s.p;
      const core = s.base.find((b) => !b.type) || sites[0], spot = this.free(core, 96);
      Object.assign(p, {
        x: spot.x,
        y: spot.y,
        hp: p.maxHp,
        shield: p.maxShield,
        energy: p.maxEnergy,
        immune: 4,
        dodge: 0
      });
      s.stock = s.stock.map((n) => n - Math.floor(n * 0.15));
      s.survivalStart = s.time;
      this.dead = false;
      this.shots.length = 0;
      this.load();
    }
    raid() {
      const {
        s
      } = this, core = s.base.find((b) => !b.type) || (s.mode === "survival" ? s.p : null);
      if (s.raid || !core) return;
      s.raid = true;
      s.coreLost = core === s.p;
      s.raidStart = s.time;
      s.raids++;
      s.nextRaid = s.time + (s.mode === "survival" ? 67 : 156);
      const start2 = this.free(core, 740);
      for (let i = 0; i < Math.min(14, 4 + s.raids + s.difficulty); i++) {
        const point = this.free(start2, 100);
        this.spawn(i === 0 ? 1 : i % 3 ? 0 : 3, point.x, point.y, {
          raid: true,
          alert: 60
        });
      }
      this.notify("Raid incoming \xB7 Defend your grid");
      this.sound("alert");
    }
    director() {
      const {
        s
      } = this;
      if (s.tick % 54 === 0) {
        s.weather = (s.weather + 1 + Math.floor(this.rand() * 2)) % 4;
        this.notify(["Clear skies", "Rainfall", "Dense fog", "Ion storm"][s.weather]);
      }
      if (s.tick % 90 === 0 && s.relays.length < 6) {
        const point = this.free(s.p, 940);
        if (s.relays.every((o) => dist(o, point) > 420) && s.base.every((o) => dist(o, point) > 340)) {
          s.relays.push({
            ...point,
            kind: "relay",
            name: "Machine relay"
          });
          s.threat++;
          this.notify("Machines claimed a sector \xB7 Relay marked on map");
        }
      }
      if (s.tick % 26 === 0) for (const o of s.relays) {
        if (dist(s.p, o) < 1150 && s.bots.filter((e) => dist(e, o) < 320).length < 3) {
          const point = this.free(o, 86);
          this.spawn(s.threat > 2 ? 1 : 0, point.x, point.y);
        }
      }
      if (s.event && s.event.end <= s.time) s.event = null;
      if (s.nextEvent <= s.time) {
        s.nextEvent = s.time + 58 + this.rand() * 35;
        const point = this.free(s.p, 474);
        if (this.rand() < 0.53) {
          s.event = {
            ...point,
            kind: "drop",
            name: "Supply pod",
            end: s.time + 48
          };
          this.notify("Supply pod detected \xB7 48s");
        } else {
          this.notify("Ambush \xB7 Movement detected");
          for (let i = 0; i < 3 + s.threat; i++) {
            const a = this.free(point, 95);
            this.spawn(i % 2 ? 3 : 0, a.x, a.y, {
              alert: 8
            });
          }
        }
      }
      if (s.tick >= 72 && s.tick % 18 === 0 && s.bots.filter((e) => dist(e, s.p) < 680).length < 3 + s.threat) {
        const a = this.free(s.p, 605);
        this.spawn(this.night ? 4 : s.threat > 3 ? 1 : 0, a.x, a.y, {
          alert: this.night ? 6 : 0
        });
      }
      if (s.nextRaid <= s.time) this.raid();
      if (s.raid && s.time - s.raidStart > 100) {
        for (const e of s.bots) if (e.raid) {
          const a = this.free(s.base.find((b) => !b.type) || s.p, 220);
          Object.assign(e, a, {
            repath: 0,
            path: []
          });
        }
        s.raidStart = s.time;
      }
      if (s.raid && !s.bots.some((e) => e.raid)) {
        s.raid = false;
        if (!s.coreLost && s.base.some((b) => !b.type)) {
          s.metrics.defenses++;
          this.notify("Raid repelled");
          this.give([18, 10, 3, 6, 2, 1]);
        }
      }
      if (s.mode === "survival" && s.time - s.survivalStart >= 600 && s.p.hp > 0) this.win();
    }
    step(dt, input2) {
      if (this.dead) return;
      const {
        s
      } = this;
      s.time += dt;
      this.player(dt, input2);
      this.load();
      this.fight(dt);
      if (s.p.hp <= 0) {
        this.dead = true;
        this.events.open?.("death");
        return;
      }
      if (s.time >= s.tick + 1) {
        s.tick++;
        this.grid();
        this.produce();
        this.scan();
        this.director();
        this.check();
      }
    }
  };
  Object.assign(Game.prototype, economy, combat);

  // src/audio.js
  var AudioEngine = class {
    constructor(settings2) {
      this.settings = settings2;
      this.beat = 0;
    }
    start() {
      if (!window.AudioContext) return;
      if (!this.ctx) {
        this.ctx = new AudioContext();
        const ctx = this.ctx;
        this.music = ctx.createGain();
        this.sfx = ctx.createGain();
        this.music.connect(ctx.destination);
        this.sfx.connect(ctx.destination);
        this.volume();
        const pad = ctx.createOscillator(), gain = ctx.createGain();
        pad.type = "sine";
        pad.frequency.value = 55;
        gain.gain.value = 0.034;
        pad.connect(gain);
        gain.connect(this.music);
        pad.start();
        this.next = ctx.currentTime;
      }
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {
      });
    }
    volume() {
      const s = this.settings;
      if (this.ctx) {
        this.music.gain.value = s.mute ? 0 : s.music / 100;
        this.sfx.gain.value = s.mute ? 0 : s.sfx / 100;
      }
    }
    tone(hz, end, duration, volume, wave = "sine", bus = this.sfx, at = this.ctx.currentTime) {
      const ctx = this.ctx, osc = ctx.createOscillator(), gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(hz, at);
      osc.frequency.exponentialRampToValueAtTime(end, at + duration);
      gain.gain.setValueAtTime(1e-4, at);
      gain.gain.linearRampToValueAtTime(volume, at + 8e-3);
      gain.gain.exponentialRampToValueAtTime(1e-4, at + duration);
      osc.connect(gain);
      gain.connect(bus);
      osc.start(at);
      osc.stop(at + duration + 0.02);
    }
    tick(active) {
      if (!this.ctx || this.ctx.state !== "running") return;
      const now = this.ctx.currentTime;
      if (now + 0.08 < this.next) return;
      this.next = Math.max(now, this.next);
      const i = this.beat++, root = [55, 41.203, 49, 36.71][(i >> 4) % 4], freq = root * [4, 6, 8, 12, 9, 8, 6, 8][i % 8];
      if (i % 4 === 0) this.tone(root * 2, root * 2, 1.8, 0.102, "triangle", this.music, this.next);
      if (i % 2 === 0 || active) this.tone(freq, freq * 0.998, 0.62, i % 2 ? 0.024 : 0.061, "sine", this.music, this.next);
      if (i % 4 === 0 && active) this.tone(130, 38, 0.26, 0.12, "sine", this.music, this.next);
      this.next += active ? 0.177 : 0.245;
    }
    play(name) {
      if (!this.ctx || this.settings.mute) return;
      const bank = {
        ui: [750, 1320, 0.082, 0.07],
        gun: [240, 45, 0.14, 0.12, "sawtooth"],
        boom: [138, 23, 0.46, 0.23, "triangle"],
        slash: [600, 38, 0.19, 0.13, "triangle"],
        hurt: [175, 50, 0.16, 0.09, "square"],
        step: [90, 40, 0.07, 0.04, "triangle"],
        pickup: [760, 1790, 0.19, 0.09],
        build: [260, 1020, 0.33, 0.1, "triangle"],
        alert: [470, 245, 0.34, 0.065, "square"],
        level: [380, 1430, 0.6, 0.125]
      };
      if (bank[name]) this.tone(...bank[name]);
    }
  };

  // src/icons.js
  var paths = {
    play: "M6 3L21 12L6 21Z",
    arrow: "M5 6l6 6-6 6M13 6l6 6-6 6",
    resume: "M3 11a9 9 0 119 10M3 5v6h6M12 7v5l3 2",
    lock: "M5 10h14v11H5zM8 10V7a4 4 0 018 0v3M12 14v3",
    settings: "M9 3l1-2h4l1 3 2 1 3-1 2 4-2 2v4l2 2-2 4-3-1-2 1-1 3h-4l-1-3-2-1-3 1-2-4 2-2v-4L2 8l2-4 3 1zM16 12a4 4 0 11-8 0 4 4 0 018 0",
    book: "M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1v15",
    sound: "M3 9h4l5-5v16l-5-5H3zM16 8q4 4 0 8M19 5q7 7 0 14",
    mute: "M3 9h4l5-5v16l-5-5H3zM16 10l6 6m0-6-6 6",
    full: "M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",
    close: "M5 5l14 14M19 5L5 19",
    metal: "M3 13l5-8h12l2 7-5 7H3zM3 13h13l4-8M16 13l1 6",
    bolt: "M14 2L3 14h8l-1 8 11-13h-9z",
    gem: "M2 9l5-6h10l5 6-10 13zM2 9h20M7 3l5 19 5-19",
    chip: "M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3M19 9h3m-3 6h3",
    fuel: "M12 2L5 12a8 8 0 1014 0ZM8 14q0 4 4 4",
    cube: "M12 2L2 7v10l10 5 10-5V7ZM2 7l10 5 10-5M12 12v10",
    home: "M2 11L12 2l10 9M5 9v12h14V9M10 21v-7h4v7",
    pick: "M3 21L17 7M6 3Q21 3 21 18L6 3Z",
    box: "M3 3h18v5H3zM5 8v13h14V8M9 12h6",
    wall: "M2 4h20v16H2zM2 12h20M8 4v8m8 0v8",
    aim: "M20 12a8 8 0 11-16 0 8 8 0 0116 0M12 1v6m0 10v6M1 12h6m10 0h6",
    flask: "M8 3h8M10 3v7L4 20q-1 2 2 2h12q3 0 2-2l-6-10V3M7 15h10",
    plus: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
    bot: "M3 7h18v13H3zM12 2v5M8 12v3m8-3v3M1 11v5m22-5v5",
    shield: "M12 2L3 6q0 13 9 16 9-3 9-16z",
    run: "M14 6a2 2 0 110-4 2 2 0 010 4M4 12l3-4h6l4 5h4M12 8l-3 7 6 2 2 5M9 15l-3 5H2",
    map: "M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17",
    missions: "M5 5h14v17H5zM9 2h6v5H9zM9 12h6m-6 5h4",
    tool: "M3 18L14 7l-3-3 5-2 6 6-2 5-3-3L6 21z",
    pause: "M6 4h4v16H6zM14 4h4v16h-4z"
  };
  var icon = (name, cls = "") => '<svg aria-hidden="true" viewBox="0 0 24 24" class="' + cls + '"><path ' + (name === "play" ? 'fill="currentColor" ' : "") + 'd="' + paths[name] + '"/></svg>';

  // src/ui.js
  var $2 = (id) => document.getElementById(id);
  var tabs = {
    inventory: ["Arsenal", "I", "box"],
    craft: ["Crafting", "C", "tool"],
    build: ["Build", "B", "home"],
    tech: ["Research", "T", "chip"],
    missions: ["Missions", "J", "missions"],
    map: ["Map", "M", "map"]
  };
  var label = {
    new: "New game",
    settings: "Settings",
    manual: "Field manual",
    pause: "Paused",
    manage: "Structure",
    trade: "Relay Market",
    rescue: "Vault 06",
    victory: "Frontier secured",
    death: "Signal lost"
  };
  var btn = (action2, text2, cls = "", disabled = false) => `<button data-act="${action2}" class="btn ${cls}" ${disabled ? "disabled" : ""}>${text2}</button>`;
  var square = (act, title, img) => `<button class="square" data-act="${act}" aria-label="${title}" title="${title}">${icon(img)}</button>`;
  var cost = (s, res) => `<div class="cost">${res.map((n, i) => n ? `<span class="${n > s.stock[i] ? "bad" : ""}">${n} ${goods[i]}</span>` : "").filter(Boolean).join(" \xB7 ")}</div>`;
  var escapes = {
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "&": "&amp;"
  };
  var escape = (s) => s.replace(/[<>&"]/g, (x) => escapes[x]);
  var clock = (n) => Math.floor(Math.max(0, n) / 60) + ":" + String(Math.floor(Math.max(0, n) % 60)).padStart(2, "0");
  var controls = [["W A S D", "Move"], ["Shift / Alt", "Sprint / Walk"], ["Space", "Dodge in movement direction"], ["Mouse / Left click", "Aim / Fire or swing"], ["Right click", "EMP burst \xB7 32 energy"], ["1 \u2013 5", "Equip weapon"], ["H / F", "Medkit / Power cell"], ["Q", "Orbital strike after research"], ["E", "Mine, talk, activate, manage"], ["B / Left click", "Choose structure / Place"], ["Right click / Esc", "Cancel placement"], ["I / C / T", "Arsenal / Craft / Research"], ["J / M", "Missions / World map"], ["Wheel", "Camera zoom"], ["Esc", "Back / Pause"], ["F3", "Performance monitor"]];
  function manual() {
    return `<div class="grid"><div><h3 class="cyan">Commander briefing</h3>
 <p>2189. The machine uprising silenced every city. Your command center is the last working uplink. Rebuild the grid and reclaim the frontier.</p>
 <h3>Survive the first night</h3><p>Move to a glowing cache. Use E to mine it, then follow the gold ring to the next one. Loot from fallen machines collects automatically. Shoot rusted wrecks for scrap. Your rifle never runs dry.</p>
 <h3>Establish Haven</h3><p>Build within 410 units of your position. Generators and consumers share one grid. A damaged generator may disable defenses. Approach a structure and press E to repair, upgrade or dismantle it. Replace a lost command center with B.</p>
 <h3>Beyond the ward</h3><p>Read the mission log for contracts. Follow gold markers or click the world map to plot a course. Clear your waypoint to restore guidance. Underground labs lie through the eastern tunnel. A trader sells rare fragments southwest of spawn.</p>
 <p>Red indicators mark machines. Clear guards and use E on red relays to take back territory. Fight at range and dodge sniper fire. Use EMP to stun groups. The night shift starts at 19:00. Raids can hit while you are away.</p></div>
 <div><h3 class="cyan">Controls</h3>${controls.map(([k, v]) => `<div class="row detail"><kbd>${k}</kbd>${v}</div>`).join("")}</div></div>`;
  }
  function utility(settings2) {
    $2("utility").innerHTML = square("mute", settings2.mute ? "Unmute" : "Mute", settings2.mute ? "mute" : "sound") + square("full", "Toggle fullscreen", "full");
  }
  function home(saved2, settings2) {
    $2("home").hidden = false;
    $2("hud").hidden = true;
    $2("overlay").hidden = true;
    $2("menu").innerHTML = [["new", "New game", "play"], ["continue", "Continue", "resume"], ["arena", "Multiplayer", "aim"], ["settings", "Settings", "settings"], ["manual", "Field manual", "book"]].map(([k, t, img]) => {
      const lock = k === "continue" && !saved2;
      return `<button data-act="${k}" ${lock ? 'disabled title="No saved campaign"' : ""} class="${k === (saved2 ? "continue" : "new") ? "chosen" : ""}">${icon(img)}${t}${lock ? icon("lock", "lock") : icon("arrow", "arrows")}</button>`;
    }).join("");
    utility(settings2);
  }
  function notify(msg) {
    const line = document.createElement("div");
    line.textContent = msg;
    const box = $2("toast");
    if (box.children.length >= 3) box.firstChild.remove();
    box.append(line);
    setTimeout(() => line.remove(), 3400);
  }
  function settingsMenu(settings2) {
    return [["music", "Music volume"], ["sfx", "Effects volume"], ["mute", "Mute all audio"], ["motion", "Camera shake and motion"], ["contrast", "High contrast HUD"], ["tutorial", "Contextual hints"], ["debug", "Performance monitor"]].map(([id, name], i) => `<label class="row">${name}<input data-option="${id}" ${i < 2 ? 'type="range" min="0" max="100" value="' + settings2[id] + '"' : 'type="checkbox" ' + (settings2[id] ? "checked" : "")}></label>`).join("") + '<div class="actions">' + btn("full", "Fullscreen") + btn("close", "Done", "primary") + "</div>";
  }
  function newMenu(saved2) {
    return `<span class="label">Earth &nbsp; // &nbsp; 2189</span><p>Machines have taken the cities. Salvage the ruins, fortify your settlement and reclaim the network.</p>
 <label class="row">Operation<select id="mode"><option value="campaign">Campaign</option><option value="survival">Survival \xB7 10 min</option></select></label>
 <label class="row">Difficulty<select id="difficulty"><option value="0">Explorer</option><option selected value="1">Commander</option><option value="2">Veteran</option></select></label>
 <label class="row">World seed<input type="text" id="seed" spellcheck="false" maxlength="32" value="NG-${Math.floor(1e4 + Math.random() * 9e4)}"></label>
 <p>Campaign ends with a network reboot. Survival ends after ten minutes of escalating raids. Free play follows either victory.</p>
 ${saved2 ? '<p class="pink">Deployment replaces the current save.</p>' : ""}
 <div class="actions">${btn("close", "Back")}${btn("start", "Deploy " + icon("arrow"), "primary")}</div>`;
  }
  var counts = (s) => s.stock.map((n, i) => `<span title="${goods[i]}" style="--t:${colors[i]}">${icon(icons[i])}${n}</span>`).join("");
  function missionText(s) {
    if (s.stage === 6 && !s.base.some((b) => !b.type)) return "Rebuild your command center with B.";
    if (s.stage === 6) return s.raid ? "Defend Haven, then transmit at the core." : s.metrics.defenses ? story[6][1] : "Press E at your command center to start the final defense.";
    return story[s.stage][1] + (s.stage === 0 ? "  " + Math.min(3, s.metrics.nodes) + " / 3" : "");
  }
  function localMenu(id, g, b) {
    const {
      s
    } = g, {
      p
    } = s;
    switch (id) {
      case "death":
        return `<h3 class="pink">Commander down</h3><p>The uplink can print a new body. Recovery costs 15% of stored resources. Buildings, research and mission progress are retained. ${s.mode === "survival" && !s.won ? "Your survival timer will restart." : ""}</p>${btn("respawn", "Respawn at Haven", "wide primary")}${btn("quit", "Return to title", "wide")}`;
      case "victory":
        return `<span class="label">Operation complete</span><p>${s.mode === "campaign" ? "The Spire falls silent. Your engineer reroutes the Genesis signal through Haven. One by one, lights come back on across the frontier." : "Ten minutes under siege. Your signal has reached the evacuation fleet and the survivors are safe."}</p>
 <p>${clock(s.time)} elapsed \xB7 ${s.metrics.kills} machines defeated \xB7 ${s.metrics.defenses} raids repelled</p>${btn("close", "Continue exploring", "wide primary")}${btn("quit", "Save and return", "wide")}`;
      case "pause":
        return `<div class="label">Seed &nbsp; ${escape(s.seed)} \xB7 ${clock(s.time)}</div><p>${["Explorer", "Commander", "Veteran"][s.difficulty]} &nbsp; / &nbsp; ${s.mode} \xB7 Autosave every 30 seconds</p>` + [["close", "Resume"], ["save", "Save game"], ["settings", "Settings"], ["manual", "Field manual"], ["quit", "Save and return to title"]].map(([a, t], i) => btn(a, t, "wide " + (!i ? "primary" : ""))).join("");
      case "rescue":
        return `<span class="label">Mira \xB7 Systems engineer</span><p>\u201CI thought I was the last one. Take my override key. Once your research uplink is live, you can wake ARCHON at the northern Spire. Dodge between its volleys and save your EMP for the reinforcements.\u201D</p>${btn("close", "Return to field", "wide primary")}`;
      case "trade":
        return `<span class="label">Rook \xB7 Salvage broker</span><p>\u201CMetal buys anything down here. I reset my prices every hundred seconds.\u201D</p>` + goods.slice(1).map((name, j) => {
          const i = j + 1, price = [0, 2, 3, 2, 2, 10][i] + Math.floor(s.time / 100) % 2;
          return `<div class="row"><span>${icon(icons[i])} ${name} \xD7${s.stock[i]}</span>${btn("buy:" + i, "Buy \u2212" + price, "", s.stock[0] < price || s.stock[i] >= g.cap)}${btn("sell:" + i, "Sell +" + Math.max(1, price - 1), "", !s.stock[i] || s.stock[0] + Math.max(1, price - 1) > g.cap)}</div>`;
        }).join("") + `<p>Metal available &nbsp; ${s.stock[0]} / ${g.cap}</p>`;
      case "manage":
        return `<h3>${buildings[b.type][0]} \xB7 Level ${b.level}</h3><p>${buildings[b.type][4]}</p>
 <div class="row">Integrity <strong>${Math.ceil(b.hp)} / ${b.max}</strong></div>
 <div class="row">Power <strong>${b.powered ? "Online" : "Offline"} \xB7 ${g.power} generated / ${g.demand} used</strong></div>
 ${b.type === 2 ? "<p>Mining metal" + (b.ore == null ? "" : " + " + goods[b.ore]) + " " + (b.ore === 5 ? " every 30 seconds (metal every 5)" : " every 5 seconds") + ".</p>" : ""}
 <p>Upgrade cost</p>${b.level < 3 ? cost(s, g.cost(b.type, b.level)) : "Max rank"}
 <div class="actions">${btn("upgrade", "Upgrade", "primary", b.level >= 3 || !g.can(g.cost(b.type, b.level)))}${btn("repair", "Repair \xB7 " + Math.ceil((b.max - b.hp) / 35) + " metal", "", b.hp >= b.max || !g.can([Math.ceil((b.max - b.hp) / 35)]))}</div>
 ${b.type ? btn("dismantle", "Dismantle \xB7 recover 60%", "wide") : btn("raid", "Call raid early", "wide", s.raid)}`;
      case "inventory":
        return `<h3>Level ${p.level} \xB7 ${p.xp} / ${p.level * 80} XP</h3>
 <p>Armor Mk ${p.armor} &nbsp; / &nbsp; Tuning Mk ${p.tune} &nbsp; / &nbsp; Shield Mk ${p.coil} &nbsp; / &nbsp; ${g.drones} escort drones</p>
 <div class="grid">${p.weapons.map((i) => {
          const [name, dmg, delay, n, rarity, desc] = weapons[i];
          return `<button class="card ${i === p.weapon ? "online" : ""}" data-act="equip:${i}"><div class="bar"><span class="label">${rarity}</span><kbd>${i + 1}</kbd></div><strong>${name}</strong><small>${desc}</small><small>${dmg} base DMG \xB7 ${(1 / delay).toFixed(1)}/s \xB7 ${n} energy</small><span class="label">${i === p.weapon ? "Equipped" : "Equip"}</span></button>`;
        }).join("")}</div>
 <p>Pack &nbsp; ${p.med + p.cell} / ${g.pack} &nbsp; \xB7 &nbsp; Storage limit ${g.cap} per resource</p>
 <div class="actions">${btn("med", "H \xB7 Medkit \xD7" + p.med, "", !p.med || p.hp === p.maxHp)}${btn("cell", "F \xB7 Cell \xD7" + p.cell, "", !p.cell || p.energy === p.maxEnergy)}</div>
 <p>${goods.map((n, i) => n + " " + s.stock[i]).join(" &nbsp; / &nbsp; ")}</p>`;
      case "craft":
        return `<div class="grid">${recipes.map(([name, desc, res], i) => `<div class="card"><strong>${name}</strong><small>${desc}</small>${cost(s, res)}${btn("make:" + i, g.recipeReason(i) || "Fabricate", "", !!g.recipeReason(i))}</div>`).join("")}</div>`;
      case "build":
        return `<div class="bar"><h3>Power ${g.power} MW &nbsp; / &nbsp; Demand ${g.demand} MW</h3><span class="label">${s.base.length} structures</span></div>
 <p>Select a blueprint, then click a clear tile near you. Press E at an existing structure to manage it.</p>
 <div class="grid">${buildings.map(([name, hp, watts, , desc, img], i) => !i && s.base.some((b2) => !b2.type) ? "" : `<button data-act="plan:${i}" class="card"><div class="bar">${icon(img)}<strong>${name}</strong><small>${watts > 0 ? "+" : ""}${watts} MW</small></div><small>${desc}</small>${cost(s, g.cost(i))}</button>`).join("")}</div>`;
      case "tech":
        return `<p>Follow each branch from left to right. Tiers 2\u20134 require a powered lab. Select an available technology to research it.</p>` + branches.map((name, j) => `<div class="branch"><h3>${name}</h3>${tech.slice(j * 4, j * 4 + 4).map(([title, desc], k) => {
          const i = j * 4 + k, why = g.researchReason(i);
          return `<button data-act="research:${i}" title="${why || "Research now"}" class="card ${g.has(i) ? "online" : ""}"><b>${title}</b><small>${desc}</small>${g.has(i) ? '<span class="label">\u2713 Online</span>' : cost(s, researchCost(i))}${why && !g.has(i) ? '<small class="bad">' + why + "</small>" : ""}</button>`;
        }).join("")}</div>`).join("");
      case "missions":
        return `<span class="label">Campaign \xB7 ${story[s.stage][0]}</span><p>${missionText(s)} &nbsp; ${s.raid ? "Raid in progress" : "Next raid in " + clock(s.nextRaid - s.time)}</p>
 <div class="grid">${quests.map(([name, desc, n, metric, reward], i) => `<div class="card"><strong>${name}</strong><small>${desc} \xB7 ${Math.min(s.metrics[metric], n)} / ${n}</small><span class="label">Reward</span>${cost({
          ...s,
          stock: reward
        }, reward)}${btn("accept:" + i, s.done.includes(i) ? "Complete" : s.accepted.includes(i) ? "In progress" : "Accept contract", "", s.accepted.includes(i))}</div>`).join("")}</div>
 <p>Achievements \xB7 ${s.badges.join(" / ") || "None unlocked"}</p>`;
      case "map":
        return `<div class="bar"><span class="label">Seed ${escape(s.seed)} &nbsp; / &nbsp; ${s.metrics.regions} regions</span>${btn("unmark", "Clear waypoint", "", !s.mark)}</div>
 <p>Click to plot a waypoint. Cyan marks allies and trade. Red marks threats. Gold marks signals.</p><canvas id="atlas" width="1024" height="1024"></canvas>`;
    }
  }
  function panel(id, g, b, settings2, saved2, refresh2 = false) {
    const modal = $2("overlay"), scroll = refresh2 ? modal.querySelector(".content")?.scrollTop : 0;
    const title = tabs[id]?.[0] || label[id];
    const inner = id === "settings" ? settingsMenu(settings2) : id === "new" ? newMenu(saved2) : id === "manual" ? manual() : localMenu(id, g, b);
    modal.innerHTML = `<div class="panel ${tabs[id] || id === "manual" ? "" : "narrow"}" role="dialog" aria-label="${title}">
 <div class="title"><h2>${title}</h2>${id === "death" ? "" : square("close", "Close", "close")}</div>
 ${tabs[id] ? '<div class="tabs">' + Object.entries(tabs).map(([k, [name, letter]]) => btn(k, letter + " \xB7 " + name, k === id ? "active" : "")).join("") + '</div><div class="stock" style="position:static;transform:none;padding:10px">' + counts(g.s) + "</div>" : ""}
 <div class="content">${inner}</div></div>`;
    modal.hidden = false;
    if (scroll) modal.querySelector(".content").scrollTop = scroll;
    if (id === "map") drawMap($2("atlas"), g, true);
  }
  function createHud() {
    $2("home").hidden = true;
    $2("hud").hidden = false;
    $2("overlay").hidden = true;
    $2("hud").innerHTML = `
 <div class="vitals"><div class="bar"><span class="label" id="level"></span><span class="detail" id="xp"></span></div>
 ${["Health", "Shield", "Stamina", "Energy"].map((name, i) => `<div class="stat" title="${name}" style="--t:${["#ff487d", "#32dcff", "#94ef86", "#c295ff"][i]}">${icon(["plus", "shield", "run", "bolt"][i])}<i><b id="stat${i}"></b></i><span id="value${i}"></span></div>`).join("")}</div>
 <div class="stock" id="counts"></div>
 <button data-act="map" title="Open world map [M]" class="radar"><span class="label" id="district"></span><canvas id="mini" width="340" height="316"></canvas><span class="detail" id="time"></span></button>
 <button class="objective" data-act="missions"><span id="goal" class="gold"></span><span class="detail" id="task"></span><span class="detail" id="raid"></span></button>
 <div class="hot">${Object.entries({
      ...tabs,
      pause: ["Pause", "Esc", "pause"]
    }).map(([k, [text2, l, img]]) => `<button title="${text2} [${l}]" aria-label="${text2}" data-act="${k}">${icon(img)}<small>${l}</small></button>`).join("")}</div>
 <div class="gun"><span class="label" id="weapon"></span><div class="detail" id="abilities"></div></div>
 <div class="tip" id="tip" hidden></div><div class="boss" id="boss" hidden></div><div class="debug" id="debug" hidden></div>`;
  }
  function updateHud(g, settings2, plan2, aim, fps2) {
    const {
      s
    } = g, p = s.p;
    const write = (id, v) => {
      if ($2(id).textContent !== v) $2(id).textContent = v;
    };
    write("level", "LV " + p.level + "  //  Cmdr");
    write("xp", p.xp + " / " + p.level * 80 + " XP");
    [p.hp, p.shield, p.stamina, p.energy].forEach((v, i) => {
      $2("stat" + i).style.width = clamp(v / [p.maxHp, p.maxShield, 100, p.maxEnergy][i] * 100, 0, 100) + "%";
      write("value" + i, "" + Math.ceil(v));
    });
    const hash2 = s.stock.join(",");
    if ($2("counts").dataset.hash !== hash2) {
      $2("counts").innerHTML = counts(s);
      $2("counts").dataset.hash = hash2;
    }
    write("district", regions[region(p.x, p.y)][0]);
    write("time", clock(g.hour * 60) + " \xB7 " + ["Clear", "Rain", "Fog", "Storm"][s.weather]);
    drawMap($2("mini"), g);
    write("goal", "J  /  " + (s.mode === "survival" && !s.won ? "Survive " + clock(600 - s.time + s.survivalStart) : story[s.stage][0]));
    write("task", missionText(s));
    write("raid", s.raid ? "\u26A0 Raid in progress" : !s.base.some((b) => !b.type) ? "Core lost \xB7 Rebuild with B" : "Raid " + clock(s.nextRaid - s.time) + "  \xB7  Grid " + g.demand + "/" + g.power + " MW");
    write("weapon", p.weapon + 1 + "  /  " + weapons[p.weapon][0]);
    write("abilities", "H \xD7" + p.med + "   \xB7   EMP " + (p.emp > 0 ? Math.ceil(p.emp) + "s" : p.energy < 32 ? "low" : "ready") + (g.has(3) ? " \xB7 Q " + Math.ceil(p.orb) + "s" : ""));
    const o = g.nearby();
    let msg = "";
    if (plan2 != null) msg = buildings[plan2][0] + " \xB7 " + (g.valid(plan2, snap(aim.x), snap(aim.y)) || "Click to place") + " \xB7 Esc to cancel";
    else if (o) msg = "[E] " + (o.kind === "node" ? "Mine " + goods[o.type] : o.kind === "building" ? !o.type && s.stage === 6 ? s.metrics.defenses ? "Reboot network" : "Defend Haven" : "Manage " + buildings[o.type][0] : o.name);
    else if (settings2.tutorial && s.time < 16 && s.stage === 0) msg = "WASD Move  \xB7  E Salvage  \xB7  Left click Fire  \xB7  Space Dodge";
    else if (settings2.tutorial && s.stage > 0 && s.stage < 4 && s.time < 50) msg = "B Build  \xB7  E Manage  \xB7  T Research  \xB7  J Contracts";
    else if (s.event) msg = "Supply pod \xB7 " + clock(s.event.end - s.time) + " remaining";
    $2("tip").hidden = !msg;
    write("tip", msg);
    const boss = s.bots.find((e) => e.type >= 5 && dist(e, p) < 960);
    $2("boss").hidden = !boss;
    if (boss) $2("boss").innerHTML = `${enemies[boss.type][0]} &nbsp; // &nbsp; PHASE 0${boss.phase}<div class="health"><b style="width:${100 * boss.hp / boss.max}%"></b></div>`;
    $2("debug").hidden = !settings2.debug;
    if (settings2.debug) write("debug", Math.round(fps2) + " FPS \xB7 " + s.bots.length + " bots \xB7 " + g.shots.length + " shots\n" + g.world.chunks.size + " chunks \xB7 " + clock(s.time) + "\nX " + Math.round(p.x) + "  Y " + Math.round(p.y));
  }

  // src/main.js
  var storage;
  try {
    storage = window.localStorage;
  } catch {
  }
  var configKey = "neon.settings";
  var settings = {
    mute: false,
    music: 34,
    sfx: 62,
    contrast: false,
    motion: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    tutorial: true,
    debug: false
  };
  try {
    const previous = JSON.parse(storage.getItem(configKey));
    for (const k in settings) if (typeof previous?.[k] === typeof settings[k]) settings[k] = typeof settings[k] === "number" ? clamp(previous[k], 0, 100) : previous[k];
  } catch {
  }
  var audio = new AudioEngine(settings);
  var view = new Renderer($2("world"));
  var game;
  var screen = "";
  var building2;
  var plan = null;
  var saved = readSave(storage);
  var lastSave = 0;
  var keys = /* @__PURE__ */ new Set();
  var mouse = {
    x: view.w * 0.61,
    y: view.h * 0.46
  };
  var input = {
    attack: false,
    dodge: false
  };
  var arena = new ArenaClient(view, settings, audio, notify, () => {
    arena.online = false;
    clear();
    show();
    home(saved, settings);
  });
  function configure() {
    document.body.classList.toggle("no-motion", !settings.motion);
    document.body.classList.toggle("contrast", settings.contrast);
    audio.volume();
    utility(settings);
    try {
      storage.setItem(configKey, JSON.stringify(settings));
    } catch {
    }
  }
  function clear() {
    keys.clear();
    input.attack = input.dodge = false;
  }
  function save(silent = false) {
    if (!game) return false;
    lastSave = game.s.time;
    if (!game.save(storage)) {
      if (!silent) notify("Storage unavailable \xB7 save failed");
      return false;
    }
    if (!silent) notify("Progress saved");
    return true;
  }
  function show(id = "", b) {
    clear();
    plan = null;
    screen = id;
    building2 = b;
    if (id) {
      $2("home").inert = $2("hud").inert = true;
      panel(id, game, building2, settings, saved);
      if (id === "death" || id === "victory") save(true);
    } else {
      $2("overlay").hidden = true;
      $2("home").inert = $2("hud").inert = false;
    }
  }
  function refresh() {
    panel(screen, game, building2, settings, saved, true);
  }
  function start(state) {
    $2("toast").replaceChildren();
    if (!state) {
      notify("Unable to read save");
      return;
    }
    game = new Game(state, {
      notify,
      sound: (n) => audio.play(n),
      open: show
    });
    createHud();
    show();
    view.x = state.p.x;
    view.y = state.p.y;
    lastSave = state.time;
    if (game.dead) show("death");
    else if (!save(true)) notify("Local saving unavailable");
    render(1);
  }
  function back() {
    if (screen === "death") return;
    if (game && ["manual", "settings"].includes(screen)) {
      show("pause");
      return;
    }
    if (screen || plan != null) show();
    else if (game) show("pause");
  }
  function choose(el) {
    if (!el || el.disabled) return;
    $2("menu").querySelector(".chosen")?.classList.remove("chosen");
    el.classList.add("chosen");
  }
  function action(act) {
    const [id, val] = act.split(":"), i = Number(val);
    audio.start();
    audio.play("ui");
    if (id === "arena") {
      clear();
      arena.open();
      return;
    }
    if (id === "net") {
      arena.action(act);
      return;
    }
    if (id === "close") {
      back();
      return;
    }
    if (id === "mute") {
      settings.mute = !settings.mute;
      configure();
      return;
    }
    if (id === "full") {
      try {
        const result = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen();
        result?.catch(() => notify("Fullscreen unavailable"));
      } catch {
        notify("Fullscreen unavailable");
      }
      return;
    }
    if (id === "start") {
      const state = initial($2("seed").value.trim() || "2189", Number($2("difficulty").value), $2("mode").value);
      if (state.mode === "survival") state.nextRaid = 64;
      start(state);
      return;
    }
    if (id === "continue") {
      start(readSave(storage));
      return;
    }
    if (tabs[id] || ["new", "settings", "manual", "pause"].includes(id)) {
      show(id);
      return;
    }
    if (!game) return;
    switch (id) {
      case "save":
        save();
        return;
      case "quit":
        if (!save(true) && screen !== "death" && !window.confirm("Saving failed. Return to the title and lose unsaved progress?")) return;
        game = null;
        saved = readSave(storage);
        show();
        home(saved, settings);
        return;
      case "respawn":
        game.respawn();
        show();
        view.x = game.s.p.x;
        view.y = game.s.p.y;
        save(true);
        return;
      case "make":
        game.craft(i);
        break;
      case "med":
      case "cell":
        game.use(id);
        break;
      case "equip":
        game.equip(i);
        break;
      case "accept":
        game.accept(i);
        break;
      case "plan":
        show();
        plan = i;
        return;
      case "research": {
        const why = game.researchReason(i);
        if (why) {
          notify(why);
          return;
        }
        game.research(i);
        break;
      }
      case "repair":
      case "upgrade":
        game.manage(building2, id);
        break;
      case "dismantle":
        game.manage(building2, id);
        show();
        return;
      case "buy":
      case "sell":
        game.trade(i, id === "buy");
        break;
      case "unmark":
        game.s.mark = null;
        break;
      case "raid":
        game.raid();
        show();
        return;
      default:
        return;
    }
    refresh();
  }
  document.addEventListener("click", (ev) => {
    const button2 = ev.target.closest("button[data-act]");
    if (button2 && !button2.disabled) {
      action(button2.dataset.act);
      return;
    }
    if (ev.target.id === "atlas") {
      const r = ev.target.getBoundingClientRect();
      game.s.mark = {
        x: ((ev.clientX - r.left) / r.width * 2 - 1) * EDGE,
        y: ((ev.clientY - r.top) / r.height * 2 - 1) * EDGE
      };
      show();
      notify("Waypoint set");
    }
  });
  document.addEventListener("input", (ev) => {
    const k = ev.target.dataset.option;
    if (!k) return;
    settings[k] = ev.target.type === "range" ? Number(ev.target.value) : ev.target.checked;
    configure();
  });
  $2("menu").addEventListener("pointerover", (ev) => choose(ev.target.closest("button")));
  $2("menu").addEventListener("focusin", (ev) => choose(ev.target.closest("button")));
  window.addEventListener("keydown", (ev) => {
    const k = ev.code;
    if (arena.active) {
      if (k === "Escape") {
        ev.preventDefault();
        arena.stop();
      } else if (k === "F3") {
        ev.preventDefault();
        settings.debug = !settings.debug;
        configure();
      } else if (arena.state) keys.add(k);
      return;
    }
    if (k === "Escape") {
      ev.preventDefault();
      if (!ev.repeat) back();
      return;
    }
    if (ev.target.matches?.("input,select")) return;
    if (!game && !screen) {
      if (k === "ArrowDown" || k === "ArrowUp") {
        const buttons = [...$2("menu").querySelectorAll("button:not(:disabled)")], index = buttons.findIndex((el) => el.classList.contains("chosen"));
        ev.preventDefault();
        choose(buttons[(buttons.length + index + (k === "ArrowDown" ? 1 : -1)) % buttons.length]);
        audio.play("ui");
      }
      if (k === "Enter" && !ev.repeat && !ev.target.closest?.(".utility")) {
        ev.preventDefault();
        $2("menu").querySelector(".chosen").click();
      }
      return;
    }
    if (!game || ev.repeat) return;
    if (screen && !tabs[screen]) return;
    if (k === "F3") {
      ev.preventDefault();
      settings.debug = !settings.debug;
      configure();
      return;
    }
    const tab = Object.keys(tabs).find((id) => "Key" + tabs[id][1] === k);
    if (tab) {
      show(screen === tab || tab === "build" && plan != null ? "" : tab);
      return;
    }
    if (screen) return;
    if (k === "Space") {
      ev.preventDefault();
      input.dodge = true;
    }
    if (k === "KeyE" && plan == null) game.interact();
    if (k === "KeyH") game.use("med");
    if (k === "KeyF") game.use("cell");
    if (k === "KeyQ") game.ability("orb");
    if (/^Digit[1-5]$/.test(k)) game.equip(Number(k.slice(-1)) - 1);
    if (!screen) keys.add(k);
  });
  window.addEventListener("keyup", (e) => keys.delete(e.code));
  window.addEventListener("pointermove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });
  window.addEventListener("pointerup", () => {
    input.attack = false;
    arena.fire = false;
  });
  window.addEventListener("pointercancel", clear);
  $2("world").addEventListener("contextmenu", (e) => e.preventDefault());
  $2("world").addEventListener("pointerdown", (e) => {
    if (arena.active && arena.state) {
      arena.fire = e.button === 0;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      return;
    }
    if (!game || screen) return;
    e.preventDefault();
    audio.start();
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    const a = view.point(mouse);
    if (plan != null) {
      if (e.button === 2 || e.button === 0 && game.build(plan, snap(a.x), snap(a.y))) plan = null;
    } else if (e.button === 0) {
      input.attack = true;
      const p = game.s.p;
      p.angle = Math.atan2(a.y - p.y, a.x - p.x);
      game.attack();
    } else if (e.button === 2) game.ability("emp");
  });
  $2("world").addEventListener("wheel", (ev) => {
    if (game && !screen) view.zoom = clamp(view.zoom - Math.sign(ev.deltaY) * 0.12, 0.65, 1.8);
  });
  window.addEventListener("resize", () => {
    view.resize();
    if (game) render(1);
  });
  window.addEventListener("blur", () => {
    arena.fire = false;
    clear();
    if (game && !screen) show("pause");
  });
  window.addEventListener("pagehide", () => save(true));
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && game) {
      if (!screen) show("pause");
      save(true);
    }
  });
  function render(dt) {
    view.draw(game, mouse, plan, settings, dt);
    if (hudWait <= 0 || dt >= 1) {
      updateHud(game, settings, plan, view.point(mouse), fps);
      hudWait = 0.095;
    }
  }
  var prev = 0;
  var acc = 0;
  var hudWait = 0;
  var fps = 60;
  function frame(t) {
    const dt = clamp((t - prev) / 1e3, 0, 0.1);
    prev = t;
    audio.tick(!!arena.state || !!game && !screen);
    if (arena.active) {
      fps += (1 / Math.max(1e-3, dt) - fps) * 0.06;
      arena.update(dt, keys, mouse, fps);
    } else if (game && !screen) {
      fps += (1 / Math.max(1e-3, dt) - fps) * 0.06;
      acc += dt;
      hudWait -= dt;
      input.dx = +keys.has("KeyD") - keys.has("KeyA");
      input.dy = +keys.has("KeyS") - keys.has("KeyW");
      input.sprint = keys.has("ShiftLeft") || keys.has("ShiftRight");
      input.walk = keys.has("AltLeft") || keys.has("AltRight");
      input.aim = view.point(mouse);
      while (acc >= 1 / 60 && !screen) {
        game.step(1 / 60, input);
        acc -= 1 / 60;
      }
      render(dt);
      if (game.s.time - lastSave >= 30 && !save(true)) notify("Autosave failed \xB7 Check browser storage");
    } else acc = 0;
    requestAnimationFrame(frame);
  }
  home(saved, settings);
  configure();
  document.querySelector(".rain").innerHTML = Array.from({
    length: 82
  }, (_, i) => `<i class="${i % 3 ? "" : "ash"}" style="left:${Math.random() * 100}%;animation-duration:${i % 3 ? 0.7 + Math.random() : 4 + Math.random() * 7}s;animation-delay:-${Math.random() * 10}s"></i>`).join("");
  requestAnimationFrame(frame);
})();
