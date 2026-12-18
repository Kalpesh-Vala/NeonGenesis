import { World, region, key, dist, random, hash } from './world.js';
import { regions, quests, story, sites, buildings } from './data.js';
import { economy, structure } from './economy.js';
import { combat } from './combat.js';
import { initialize, markers, encounter, frontierStep } from './frontier.js';
export const SAVE = 'neon.2189.v2';
export const legacy = 'neon.2189.v1';
export function initial(seed, difficulty = 1, mode = 'campaign') {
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
export function readSave(storage, key = SAVE) {
  try {
    const s = JSON.parse(storage.getItem(key));
    if (!s || ![1, 2].includes(s.version) || typeof s.seed !== 'string' || s.seed.length > 40 || !['campaign', 'survival'].includes(s.mode) || ![0, 1, 2].includes(s.difficulty)) return null;
    if (s.time < 0 || s.p?.level < 1 || s.p?.level > 10000 || s.p?.xp < 0 || s.p?.xp > 1e7 || !Number.isFinite(s.time) || !Number.isSafeInteger(s.tick)) return null;
    if (!Number.isInteger(s.weather) || s.weather < 0 || s.weather > 3) return null;
    if (s.event && (!Number.isFinite(s.event.end + s.event.x + s.event.y) || s.event.kind !== 'drop')) return null;
    if (s.mark && !Number.isFinite(s.mark.x + s.mark.y)) return null;
    const template = initial('x');
    for (const [k, v] of Object.entries(template)) if (v !== null && (typeof v === 'number' && !Number.isFinite(s[k]) || !Object.hasOwn(s, k) || s[k] === null || typeof s[k] !== typeof v || Array.isArray(s[k]) !== Array.isArray(v))) return null;
    for (const obj of ['p', 'metrics']) for (const [k, v] of Object.entries(template[obj])) if (typeof v === 'number' && !Number.isFinite(s[obj][k])) return null;
    if (!Number.isInteger(s.stage) || !story[s.stage] || !Array.isArray(s.p.weapons) || !s.p.weapons.includes(s.p.weapon) || s.p.weapons.some(i => !Number.isInteger(i) || i < 0 || i > (s.version === 1 ? 4 : 19)) || s.stock.length !== 6 || s.stock.some(n => !Number.isSafeInteger(n) || n < 0)) return null;
    if (s.base.length > 100 || s.bots.length > 800 || s.tech.some(i => !Number.isInteger(i) || i < 0 || i >= 24) || s.accepted.some(i => !quests[i])) return null;
    for (const o of [s.p, ...s.base, ...s.bots, ...s.loot, ...s.relays]) if (!Number.isFinite(o.x + o.y) || Math.max(Math.abs(o.x), Math.abs(o.y)) > 5200) return null;
    if (s.bots.some(e => e.path && (!Array.isArray(e.path) || e.path.some(pt => !Number.isFinite(pt.x + pt.y)))) || s.loot.some(o => !Array.isArray(o.items) || o.items.length !== 6 || o.items.some(n => !Number.isSafeInteger(n) || n < 0))) return null;
    if (s.bots.some(e => ![e.hp, e.max, e.angle, e.cd, e.scan, e.repath, e.phase, e.slow, e.stun, e.seed, e.alert].every(Number.isFinite))) return null;
    if (s.p.dodge > 0 && !Number.isFinite(s.p.dx + s.p.dy)) return null;
    if (s.base.some(b => !buildings[b.type] || !Number.isFinite(b.hp + b.max + b.level)) || s.bots.some(e => !Number.isFinite(e.hp + e.max + e.r + e.home?.x + e.home?.y) || !Number.isInteger(e.type) || e.type < 0 || e.type > 9)) return null;
    return s;
  } catch {
    return null;
  }
}
export class Game {
  constructor(s, events = {}) {
    this.s = s;
    initialize(s);
    this.world = new World(s);
    this.events = events;
    this.notify = events.notify || (() => {});
    this.sound = events.sound || (() => {});
    this.rand = random(hash(s.seed + '@' + s.tick));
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
    s.bots = s.bots.filter(e => {
      if (e.raid || e.type >= 5 || dist(e, s.p) < 1840 || s.base.some(b => dist(e, b) < 1240)) return true;
      if (e.origin) delete s.spawns[e.origin];
      return false;
    });
    for (const c of fresh) for (const p of c.spawn) {
      if (s.spawns[p.id] > s.time || s.bots.some(e => e.origin === p.id)) continue;
      if (!this.world.collision(p.x, p.y, 24)) this.spawn(p.type, p.x, p.y, {
        origin: p.id
      });
    }
  }
  save(storage, key = SAVE) {
    try {
      storage.setItem(key, JSON.stringify(this.s));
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
    return [.7, 1, 1.37][s.difficulty] * (1 + Math.min(.8, s.time / 1800 + (s.p.level - 1) * .026));
  }
  xp(n) {
    const p = this.s.p;
    p.xp += Math.round(n * (this.has(21) ? 1.5 : 1));
    while (p.xp >= p.level * 80) {
      p.xp -= p.level * 80;
      p.level++;
      this.grid();
      p.hp = p.maxHp;
      this.notify('Level ' + p.level + ' · Health restored');
      this.sound('level');
    }
  }
  scan() {
    const {
        s
      } = this,
      {
        p
      } = s,
      r = region(p.x, p.y);
    if (!s.found['r' + r]) {
      s.found['r' + r] = true;
      s.metrics.regions++;
      if (s.metrics.regions > 1) {
        this.notify('Discovered · ' + regions[r][0]);
        this.xp(26);
      }
    }
    const range = this.has(20) ? 6 : s.v2?.look.cls === 3 ? 5 : 3;
    for (let j = -range; j <= range; j++) for (let i = -range; i <= range; i++) if (i * i + j * j <= range * range) s.seen[key(Math.round(p.x / 192) + i, Math.round(p.y / 192) + j)] = 1;
    for (const site of sites) if (dist(p, site) < (this.has(20) ? 660 : 300) && !s.found[site.name]) {
      s.found[site.name] = true;
      if (site.type !== 'base') this.notify('Signal · ' + site.name);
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
    if (site.type === 'base' || this.s.found['done' + site.name]) return false;
    if (site.type === 'boss' && this.s.bots.some(e => e.type === (site === sites[3] ? 5 : 6))) return false;
    return true;
  }
  nearby() {
    const {
        s
      } = this,
      p = s.p;
    let d = 96,
      closest = null;
    const test = o => {
      const n = dist(p, o);
      if (n < d) {
        closest = o;
        d = n;
      }
    };
    for (const o of this.world.near) if (o.kind === 'node' && this.visible(o)) test(o);
    for (const b of s.base) test(b);
    for (const site of sites) if (this.activeSite(site)) test(site);
    for (const relay of s.relays) test(relay);
    for (const o of markers(s.v2)) test(o);
    if (s.event && s.event.kind === 'drop') test(s.event);
    return closest;
  }
  interact() {
    const {
        s
      } = this,
      o = this.nearby();
    if (!o) {
      this.notify('Move closer to a deposit, signal or structure');
      return;
    }
    if (o.kind === 'town' || o.type === 'trade' || o.type === 'rescue') this.sound('talk');
    if (s.v2 && encounter(this, o)) return;
    if (o.kind === 'building') {
      if (!o.type && s.stage === 6) {
        if (s.raid) {
          this.notify('Eliminate the raiders before transmission');
          return;
        }
        if (!s.metrics.defenses) {
          this.raid();
          return;
        }
        s.stage++;
        if (s.mode === 'campaign') this.win();else this.notify('Network restored · Keep the signal alive');
        return;
      }
      this.events.open?.('manage', o);
      return;
    }
    if (o.kind === 'node') {
      const list = [[17, 0, 0, 3], [4, 14, 1, 1], [5, 0, 7, 1], [8, 3, 0, 8], [5, 0, 0, 1, 9], [3, 0, 2, 2, 0, 2]][o.type];
      if (!this.collect(list)) return;
      s.mined[o.id] = s.time + 92;
      s.metrics.nodes++;
      this.xp(12);
    } else if (o.type === 'trade') {
      this.events.open?.('trade', o);
      return;
    } else if (o.type === 'boss') {
      const type = o === sites[3] ? 5 : 6;
      if (type === 5 && s.stage < 5) {
        this.notify('Spire locked · Rescue the engineer first');
        return;
      }
      if (!s.bots.some(e => e.type === type)) {
        this.spawn(type, o.x, o.y - 128);
        this.notify('Hostile core awakened');
        this.sound('alert');
      }
      return;
    } else if (o.type === 'rescue') {
      s.saved = true;
      s.found['done' + o.name] = true;
      this.give([42, 18, 6, 10, 8, 3]);
      this.xp(100);
      this.events.open?.('rescue');
    } else if (o.type === 'secret') {
      s.found['done' + o.name] = true;
      s.metrics.secrets++;
      this.collect([30, 20, 10, 12, 8, 5]);
      this.xp(90);
    } else if (o.kind === 'relay') {
      if (s.bots.some(e => dist(o, e) < 240)) {
        this.notify('Eliminate nearby guards to disable the relay');
        return;
      }
      s.relays.splice(s.relays.indexOf(o), 1);
      s.threat = Math.max(0, s.threat - 1);
      this.give([20, 16, 6, 7, 4, 2]);
      this.xp(62);
      this.notify('Sector reclaimed');
    } else if (o.kind === 'drop') {
      s.event = null;
      this.collect([26, 18, 5, 6, 5, 2]);
      this.xp(24);
    }
    this.burst(o.x, o.y, '#47edff', 14);
    this.sound('pickup');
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
      } = this,
      m = s.metrics,
      built = i => s.base.some(b => b.type === i && b.powered);
    const goals = [m.nodes >= 3, built(1), built(2) && built(5), built(6) && s.tech.length > 0, s.saved, s.archon];
    while (goals[s.stage]) {
      s.stage++;
      this.xp(40);
      this.give([20, 8, 2, 4, 1, 0], true);
      this.notify('Mission complete · ' + story[s.stage - 1][0]);
      this.sound('level');
    }
    for (const i of s.accepted) {
      const [label,, n, metric, reward] = quests[i];
      if (!s.done.includes(i) && m[metric] >= n) {
        s.done.push(i);
        this.xp(50);
        this.give(reward);
        this.notify('Contract complete · ' + label);
      }
    }
    for (const [condition, name] of [[m.kills >= 1, 'First spark'], [s.tech.length >= 6, 'Futurist'], [m.regions === 6, 'Cartographer'], [m.defenses >= 3, 'Fortress'], [s.archon, 'Liberator']]) if (condition && !s.badges.includes(name)) {
      s.badges.push(name);
      this.notify('Achievement · ' + name);
    }
  }
  get target() {
    const {
      s
    } = this;
    if (s.mark) return s.mark;
    if (s.v2?.route) {
      const {
        keys,
        id
      } = s.v2.route;
      return keys[0] || s.bots.find(e => e.type === 7 + id);
    }
    if (s.raid) {
      const hostiles = s.bots.filter(e => e.raid);
      if (hostiles.length) return hostiles.reduce((x, y) => dist(x, s.p) < dist(y, s.p) ? x : y);
    }
    if (!s.stage) {
      let min = Infinity,
        closest = null;
      for (const o of this.world.near) if (o.kind === 'node' && this.visible(o) && dist(s.p, o) < min) {
        min = dist(s.p, o);
        closest = o;
      }
      return closest;
    }
    if (s.stage === 4) return sites[2];
    if (s.stage === 5) return s.bots.find(e => e.type === 5) || sites[3];
    if (s.stage === 6) return s.base.find(b => !b.type);
    return s.event?.kind === 'drop' ? s.event : null;
  }
  win() {
    if (!this.s.won) {
      this.s.won = true;
      this.sound('level');
      this.events.open?.('victory');
    }
  }
  respawn() {
    const {
        s
      } = this,
      p = s.p;
    const core = s.base.find(b => !b.type) || sites[0],
      spot = this.free(core, 96);
    Object.assign(p, {
      x: spot.x,
      y: spot.y,
      hp: p.maxHp,
      shield: p.maxShield,
      energy: p.maxEnergy,
      immune: 4,
      dodge: 0
    });
    s.stock = s.stock.map(n => n - Math.floor(n * .15));
    if (s.v2) {
      s.v2.ride = -1;
      s.v2.buff = {};
      s.v2.charge = 0;
    }
    this.fade = 0;
    s.survivalStart = s.time;
    this.dead = false;
    this.shots.length = 0;
    this.load();
  }
  raid() {
    const {
        s
      } = this,
      core = s.base.find(b => !b.type) || (s.mode === 'survival' ? s.p : null);
    if (s.raid || !core) return;
    s.raid = true;
    s.coreLost = core === s.p;
    s.raidStart = s.time;
    s.raids++;
    s.nextRaid = s.time + (s.mode === 'survival' ? 67 : 156);
    const start = this.free(core, 740);
    for (let i = 0; i < Math.min(14, 4 + s.raids + s.difficulty); i++) {
      const point = this.free(start, 100);
      this.spawn(i === 0 ? 1 : i % 3 ? 0 : 3, point.x, point.y, {
        raid: true,
        ...(s.v2 ? {
          squad: 'raid-' + s.raids + '-' + Math.floor(i / 3),
          wing: i % 3 - 1
        } : {}),
        alert: 60
      });
    }
    this.notify('Raid incoming · Defend your grid');
    this.sound('alert');
  }
  director() {
    const {
      s
    } = this;
    if (s.tick % 54 === 0) {
      s.weather = (s.weather + 1 + Math.floor(this.rand() * 2)) % 4;
      this.notify(['Clear skies', 'Rainfall', 'Dense fog', 'Ion storm'][s.weather]);
    }
    if (s.tick % 90 === 0 && s.relays.length < 6) {
      const point = this.free(s.p, 940);
      if (s.relays.every(o => dist(o, point) > 420) && s.base.every(o => dist(o, point) > 340)) {
        s.relays.push({
          ...point,
          kind: 'relay',
          name: 'Machine relay'
        });
        s.threat++;
        this.notify('Machines claimed a sector · Relay marked on map');
      }
    }
    if (s.tick % 26 === 0) for (const o of s.relays) {
      if (dist(s.p, o) < 1150 && s.bots.filter(e => dist(e, o) < 320).length < 3) {
        const point = this.free(o, 86);
        this.spawn(s.threat > 2 ? 1 : 0, point.x, point.y);
      }
    }
    if (s.event && s.event.end <= s.time) s.event = null;
    if (s.nextEvent <= s.time) {
      s.nextEvent = s.time + 58 + this.rand() * 35;
      const point = this.free(s.p, 474);
      if (this.rand() < .53) {
        s.event = {
          ...point,
          kind: 'drop',
          name: 'Supply pod',
          end: s.time + 48
        };
        this.notify('Supply pod detected · 48s');
      } else {
        this.notify('Ambush · Movement detected');
        for (let i = 0; i < 3 + s.threat; i++) {
          const a = this.free(point, 95);
          this.spawn(i % 2 ? 3 : 0, a.x, a.y, {
            alert: 8
          });
        }
      }
    }
    if (s.tick >= 72 && s.tick % 18 === 0 && s.bots.filter(e => dist(e, s.p) < 680).length < 3 + s.threat) {
      const a = this.free(s.p, 605);
      this.spawn(this.night ? 4 : s.threat > 3 ? 1 : 0, a.x, a.y, {
        alert: this.night ? 6 : 0
      });
    }
    if (s.nextRaid <= s.time) this.raid();
    if (s.raid && s.time - s.raidStart > 100) {
      for (const e of s.bots) if (e.raid) {
        const a = this.free(s.base.find(b => !b.type) || s.p, 220);
        Object.assign(e, a, {
          repath: 0,
          path: []
        });
      }
      s.raidStart = s.time;
    }
    if (s.raid && !s.bots.some(e => e.raid)) {
      s.raid = false;
      if (!s.coreLost && s.base.some(b => !b.type)) {
        s.metrics.defenses++;
        this.notify('Raid repelled');
        this.give([18, 10, 3, 6, 2, 1]);
      }
    }
    if (s.mode === 'survival' && s.time - s.survivalStart >= 600 && s.p.hp > 0) this.win();
  }
  step(dt, input) {
    if (this.dead) return;
    const {
      s
    } = this;
    s.time += dt;
    this.player(dt, input);
    this.load();
    frontierStep(this, dt);
    this.fight(dt);
    if (s.p.hp <= 0) {
      this.dead = true;
      this.events.open?.('death');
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
}
Object.assign(Game.prototype, economy, combat);
