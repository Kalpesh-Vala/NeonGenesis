// Same deterministic rules for the authoritative host and offline practice.
import { clamp, dist, hash, random } from './world.js';
export const HZ = 25,
  STEP = 1 / HZ;
export const modes = {
  duel: ['Duel', 2, 'First to two rounds · 75s per round'],
  team: ['Team deathmatch', 6, '3 vs 3 · 20 eliminations or 4 minutes'],
  royale: ['Battle royale', 8, 'Salvage gear and survive the collapsing perimeter'],
  coop: ['Haven defense', 4, 'Share metal, build defenses and survive five waves']
};
export const arenas = ['Skybridge', 'Freight docks', 'Reactor'];
const sq = (x, y, w, h) => ({
  x,
  y,
  w,
  h
});
export function terrain(map) {
  const walls = [];
  for (const x of [-1, 1]) for (const y of [-1, 1]) {
    if (map === 0) walls.push(sq(x * 310, y * 210, 155, 52), sq(x * 560, y * 380, 52, 150));
    if (map === 1) walls.push(sq(x * 300, y * 280, 63, 190), sq(x * 570, y * 130, 145, 48));
    if (map === 2) walls.push(sq(x * 190, y * 280, 216, 45), sq(x * 470, y * 165, 50, 164));
  }
  return walls;
}
const intersects = (x, y, r, w) => Math.abs(x - w.x) < w.w / 2 + r && Math.abs(y - w.y) < w.h / 2 + r;
export function movePilot(p, i, walls, dt = STEP) {
  const d = 224 * dt / Math.max(1, Math.hypot(i.dx, i.dy));
  const x = clamp(p.x + i.dx * d, -774, 774),
    y = clamp(p.y + i.dy * d, -530, 530);
  if (!walls.some(w => intersects(x, p.y, 15, w))) p.x = x;
  if (!walls.some(w => intersects(p.x, y, 15, w))) p.y = y;
  p.angle = i.a;
}
export const neutral = () => ({
  dx: 0,
  dy: 0,
  a: 0,
  fire: false,
  action: false,
  build: false,
  seq: 0
});
export function validInput(i) {
  return !!i && Number.isSafeInteger(i.seq) && i.seq > 0 && [i.dx, i.dy].every(v => Number.isFinite(v) && Math.abs(v) <= 1) && Number.isFinite(i.a) && Math.abs(i.a) <= Math.PI + .001 && [i.fire, i.action, i.build].every(v => typeof v === 'boolean');
}
const direction = (p, q) => Math.atan2(q.y - p.y, q.x - p.x);
// A small visibility graph around inflated arena cover. Cache the corners
// per arena and use a direct path whenever a target is in line of sight.
function openSegment(p, q, walls, r = 16) {
  for (const w of walls) {
    let enter = 0,
      exit = 1;
    for (const [axis, size] of [['x', 'w'], ['y', 'h']]) {
      const offset = w[axis] - p[axis],
        half = w[size] / 2 + r,
        d = q[axis] - p[axis];
      if (!d) {
        if (Math.abs(offset) > half) {
          exit = -1;
          break;
        }
        continue;
      }
      const a = (offset - half) / d,
        b = (offset + half) / d;
      enter = Math.max(enter, Math.min(a, b));
      exit = Math.min(exit, Math.max(a, b));
    }
    if (enter <= exit) return false;
  }
  return true;
}
function navigation(walls) {
  const corners = [];
  for (const w of walls) for (const i of [-1, 1]) for (const j of [-1, 1]) {
    const x = w.x + i * (w.w / 2 + 23),
      y = w.y + j * (w.h / 2 + 23);
    if (!walls.some(o => intersects(x, y, 18, o))) corners.push({
      x,
      y
    });
  }
  const paths = corners.map(a => corners.map(b => openSegment(a, b, walls) ? dist(a, b) : Infinity));
  for (let k = 0; k < paths.length; k++) for (const row of paths) for (let j = 0; j < paths.length; j++) row[j] = Math.min(row[j], row[k] + paths[k][j]);
  return (p, q) => {
    if (openSegment(p, q, walls, 14)) return q;
    let best = Infinity,
      waypoint = q;
    const enter = corners.map(a => openSegment(p, a, walls, 14) ? dist(p, a) : Infinity);
    const exit = corners.map(a => openSegment(a, q, walls, 14) ? dist(q, a) : Infinity);
    for (let i = 0; i < paths.length; i++) for (let j = 0; j < paths.length; j++) {
      const cost = enter[i] + paths[i][j] + exit[j];
      if (cost < best) {
        best = cost;
        waypoint = corners[i];
      }
    }
    return waypoint;
  };
}
const round = v => Math.round(v * 10) / 10;
export class Arena {
  constructor({
    mode,
    map = 0,
    fill = false,
    friendly = false,
    seed = 'arena'
  }, roster) {
    if (!Object.hasOwn(modes, mode) || !Number.isInteger(map) || !arenas[map] || roster.length > modes[mode][1] || !roster.length) throw Error('Invalid match');
    this.mode = mode;
    this.map = map;
    this.walls = terrain(map);
    this.rng = random(hash(seed));
    this.friendly = friendly;
    this.route = navigation(this.walls);
    this.tick = 0;
    this.round = 1;
    this.score = [0, 0];
    this.result = '';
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
    this.players = roster.map(({
      id,
      name,
      look
    }) => ({
      id,
      name,
      look,
      ai: false
    }));
    if (fill && mode !== 'coop') while (this.players.length < modes[mode][1]) {
      const id = this.players.length;
      this.players.push({
        id: 'ai' + id,
        name: '[AI] Unit ' + (id + 1),
        ai: true
      });
    }
    this.players.forEach((p, j) => Object.assign(p, {
      team: mode === 'coop' ? 0 : mode === 'royale' ? j : j % 2,
      kills: 0,
      deaths: 0,
      metal: 15,
      seq: 0,
      input: neutral(),
      trade: 0,
      effects: 0
    }));
    this.reset();
  }
  point(r = 745) {
    for (let j = 0; j < 80; j++) {
      const x = (this.rng() * 2 - 1) * r,
        y = (this.rng() * 2 - 1) * Math.min(r, 515);
      if (!this.walls.some(w => intersects(x, y, 24, w)) && this.players.every(p => !Number.isFinite(p.x) || dist(p, {
        x,
        y
      }) > 105)) return {
        x,
        y
      };
    }
    return {
      x: 0,
      y: 100
    };
  }
  reset() {
    this.remaining = this.mode === 'duel' ? 75 : this.mode === 'team' ? 240 : this.mode === 'coop' ? 360 : 180;
    this.shots.length = 0;
    this.loot.length = 0;
    this.players.forEach((p, j) => {
      const side = p.team ? 1 : -1;
      const pos = this.mode === 'royale' ? this.point() : {
        x: this.mode === 'coop' ? j * 55 - 85 : side * 655,
        y: this.mode === 'team' ? (Math.floor(j / 2) - 1) * 238 : this.mode === 'coop' ? 70 : 0
      };
      Object.assign(p, pos, {
        spawn: pos,
        hp: 120,
        cd: 0,
        angle: side > 0 ? Math.PI : 0,
        respawn: 0,
        boost: 0,
        revive: 0,
        buildCd: 0,
        guard: 0
      });
    });
    if (this.mode === 'royale') for (let j = 0; j < 28; j++) this.loot.push({
      ...this.point(),
      id: ++this.uid,
      boost: j % 2
    });
  }
  accept(id, i) {
    const p = this.players.find(p => p.id === id);
    if (!p || p.ai || !validInput(i) || i.seq <= p.input.seq) return false;
    const {
      dx,
      dy,
      a,
      fire,
      action,
      build,
      seq
    } = i;
    p.input = {
      dx,
      dy,
      a,
      fire,
      action,
      build,
      seq
    };
    return true;
  }
  // The sender can transfer their own match metal or deposit into the shared treasury.
  transfer(id, to, amount, nonce) {
    const p = this.players.find(a => a.id === id),
      q = this.players.find(a => a.id === to);
    if (this.mode !== 'coop' || this.result || !p || p.left || q?.left || p === q || !q && to !== 'core' || !Number.isSafeInteger(nonce) || nonce <= p.trade || !Number.isInteger(amount) || amount < 1 || amount > p.metal) return false;
    p.trade = nonce;
    p.metal -= amount;
    if (q) q.metal += amount;else this.stock += amount;
    this.lastTrade = p.name + ' → ' + (q?.name || 'Haven') + '  +' + amount + ' metal';
    return true;
  }
  bot(p) {
    const enemies = this.players.filter(q => q.hp > 0 && q.team !== p.team).sort((a, b) => dist(a, p) - dist(b, p));
    const q = enemies[0] || {
        x: 0,
        y: 0
      },
      d = dist(p, q),
      a = direction(p, q);
    const goal = this.mode === 'royale' && Math.hypot(p.x, p.y) > this.zone * .65 ? {
      x: 0,
      y: 0
    } : q;
    const point = this.route(p, goal);
    if (point !== goal) {
      const dir = direction(p, point);
      return {
        dx: Math.cos(dir),
        dy: Math.sin(dir),
        a: dir,
        fire: false,
        seq: 0
      };
    }
    const chase = d > 260 ? 1 : d < 145 ? -.55 : .1,
      strafe = Math.sin(this.tick * .042 + p.team) * .84;
    const returning = this.mode === 'royale' && Math.hypot(p.x, p.y) > this.zone * .65;
    return {
      dx: returning ? -p.x / 300 : Math.cos(a) * chase - Math.sin(a) * strafe,
      dy: returning ? -p.y / 300 : Math.sin(a) * chase + Math.cos(a) * strafe,
      a: a + Math.sin(this.tick * .28 + p.team) * .063,
      fire: d < 730,
      seq: 0
    };
  }
  damage(p, n, source) {
    if (p.hp <= 0 || p.guard > 0) return;
    p.hp = Math.max(0, p.hp - n);
    if (p.hp) return;
    p.deaths++;
    p.respawn = 3;
    const killer = this.players.find(q => q.id === source);
    if (killer && killer.team !== p.team) {
      killer.kills++;
      if (this.mode === 'team') this.score[killer.team]++;
    }
  }
  shoot(p, a, n, hostile = false) {
    this.shots.push({
      x: p.x,
      y: p.y,
      id: ++this.uid,
      owner: p.id,
      team: p.team,
      vx: Math.cos(a) * (hostile ? 270 : 615),
      vy: Math.sin(a) * (hostile ? 270 : 615),
      damage: n,
      ttl: 2.5,
      hostile
    });
  }
  cooperation(p, i) {
    if (i.build && p.buildCd <= 0 && this.stock >= 20 && this.towers.length < 10) {
      const x = Math.round((p.x + Math.cos(i.a) * 64) / 48) * 48,
        y = Math.round((p.y + Math.sin(i.a) * 64) / 48) * 48;
      if (Math.hypot(x, y) < 460 && Math.hypot(x, y) > 52 && !this.walls.some(w => intersects(x, y, 20, w)) && !this.towers.some(t => dist(t, {
        x,
        y
      }) < 44)) {
        this.stock -= 20;
        p.buildCd = 1;
        this.towers.push({
          x,
          y,
          id: 'turret' + ++this.uid,
          hp: 155,
          team: 0,
          cd: 0
        });
      }
    }
    if (i.action) {
      const down = this.players.find(a => !a.left && a.hp <= 0 && dist(p, a) < 86);
      if (down) {
        down.revive += STEP;
        if (down.revive >= 1.2) Object.assign(down, {
          hp: 70,
          guard: 2,
          revive: 0
        });
      } else if (dist(p, {
        x: 0,
        y: 0
      }) < 100 && this.core < 500 && p.metal > 0 && this.tick % 5 === 0) {
        this.core = Math.min(500, this.core + 10);
        p.metal--;
      }
    }
  }
  invasion() {
    if (!this.foes.length && (this.nextWave -= STEP) <= 0) {
      if (this.wave === 5) {
        this.result = 'Haven secured';
        return;
      }
      this.wave++;
      this.nextWave = 5;
      this.stock += 15;
      for (const p of this.players) if (p.hp > 0) p.hp = Math.min(120, p.hp + 30);
      for (let k = 0; k < this.wave + this.players.length + 2; k++) {
        const boss = this.wave === 5 && k === 0,
          hp = boss ? 500 * this.players.length : 32 + this.wave * 6;
        let a = this.rng() * Math.PI * 2;
        for (let tries = 0; tries < 16 && this.walls.some(w => intersects(Math.cos(a) * 690, Math.sin(a) * 515, 48, w)); tries++) a += .29;
        this.foes.push({
          id: 'foe' + ++this.uid,
          x: Math.cos(a) * 690,
          y: Math.sin(a) * 515,
          hp,
          max: hp,
          cd: 1,
          boss
        });
      }
    }
    for (const t of this.towers) {
      const e = this.foes.find(f => dist(f, t) < 395 && openSegment(t, f, this.walls, 3));
      if ((t.cd -= STEP) <= 0 && e) {
        t.angle = direction(t, e);
        this.shoot(t, t.angle, 19);
        t.cd = .49;
      }
    }
    for (const f of this.foes) {
      const targets = [...this.towers, ...this.players].filter(p => p.hp > 0 && dist(f, p) < 235);
      const target = targets.sort((a, b) => dist(f, a) - dist(f, b))[0] || {
        x: 0,
        y: 0
      };
      const point = this.route(f, target),
        a = direction(f, point);
      if (dist(f, target) > 46 || point !== target) {
        const v = Math.min(dist(f, point), (f.boss ? 53 : 65 + this.wave * 6) * STEP);
        f.x += Math.cos(a) * v;
        f.y += Math.sin(a) * v;
      }
      if ((f.cd -= STEP) <= 0) {
        if (f.boss) {
          const phase = 1 + Math.floor(2.99 * (1 - f.hp / f.max));
          for (let j = -phase; j <= phase; j++) this.shoot(f, a + j * .34, 10, true);
          f.cd = 1.8 - phase * .21;
        }
        if (point === target && dist(f, target) < 50) {
          if (target.input) this.damage(target, 9);else if (target.id) target.hp -= 13;else this.core = Math.max(0, this.core - 11);
          f.cd = 1.15;
        }
      }
    }
    this.towers = this.towers.filter(t => t.hp > 0);
  }
  bullets() {
    for (const b of this.shots) {
      b.x += b.vx * STEP;
      b.y += b.vy * STEP;
      b.ttl -= STEP;
      if (Math.abs(b.x) > 800 || Math.abs(b.y) > 560 || this.walls.some(w => intersects(b.x, b.y, 3, w))) {
        b.ttl = 0;
        continue;
      }
      for (const p of this.players) if (p.hp > 0 && p.id !== b.owner && (this.friendly || b.team !== p.team) && dist(p, b) < 21) {
        this.damage(p, b.damage, b.owner);
        b.ttl = 0;
        break;
      }
      if (b.ttl > 0 && !b.hostile) for (const f of this.foes) if (f.hp > 0 && dist(b, f) < (f.boss ? 40 : 23)) {
        f.hp -= b.damage;
        b.ttl = 0;
        if (f.hp <= 0) {
          const p = this.players.find(q => q.id === b.owner);
          this.stock += 3;
          if (p) {
            p.kills++;
            p.metal += 3;
          }
        }
        break;
      }
    }
    this.shots = this.shots.filter(b => b.ttl > 0);
    this.foes = this.foes.filter(f => f.hp > 0);
  }
  step() {
    if (this.result) return;
    this.tick++;
    if (this.wait > 0) {
      if (--this.wait === 0) this.reset();
      return;
    }
    this.remaining -= STEP;
    if (this.mode === 'royale') this.zone = Math.max(20, 980 - (180 - this.remaining) * 6.6);
    for (const p of this.players) {
      if (p.left) continue;
      const i = p.ai ? this.bot(p) : p.input;
      p.seq = i.seq;
      if (p.hp <= 0) {
        if (this.mode === 'team' && (p.respawn -= STEP) <= 0) Object.assign(p, p.spawn, {
          hp: 120,
          guard: 1.6
        });
        continue;
      }
      p.guard -= STEP;
      p.cd -= STEP;
      p.buildCd -= STEP;
      movePilot(p, i, this.walls);
      if (i.fire && p.cd <= 0) {
        this.shoot(p, p.angle, 18 + p.boost * 4);
        p.cd = .18;
      }
      if (this.mode === 'coop') this.cooperation(p, i);
      if (this.mode === 'royale') {
        if (Math.hypot(p.x, p.y) > this.zone) this.damage(p, 18 * STEP);
        for (const x of [-380, 380]) if (Math.hypot(x - p.x, p.y) < 70) this.damage(p, 13 * STEP);
        const idx = this.loot.findIndex(o => dist(o, p) < 36);
        if (idx >= 0) {
          const [o] = this.loot.splice(idx, 1);
          if (o.boost) p.boost = Math.min(3, p.boost + 1);else p.hp = Math.min(150, p.hp + 40);
        }
      }
    }
    if (this.mode === 'coop') this.invasion();
    this.bullets();
    const alive = this.players.filter(p => p.hp > 0);
    if (this.mode === 'coop') {
      if (!alive.length || this.core <= 0 || this.remaining <= 0) this.result = 'Haven lost';
    } else if (this.mode === 'royale') {
      if (alive.length <= 1 || this.remaining <= 0) this.result = alive.sort((a, b) => b.hp - a.hp)[0]?.name + ' wins';
      if (!alive.length) this.result = 'Draw';
    } else {
      if (this.mode === 'duel' && (alive.length < 2 || this.remaining <= 0)) {
        const [a, b] = this.players;
        if (a.hp !== b.hp) this.score[a.hp > b.hp ? 0 : 1]++;
        if (this.round >= 3 && this.score[0] === this.score[1]) {
          this.result = 'Draw';
          return;
        }
        if (Math.max(...this.score) < 2 && this.round < 3) {
          this.wait = HZ * 3;
          this.round++;
          return;
        }
      }
      if (this.mode === 'duel' && this.round === 3 && alive.length < 2 || Math.max(...this.score) >= (this.mode === 'duel' ? 2 : 20) || this.remaining <= 0) {
        const winner = this.score[0] > this.score[1] ? 0 : 1;
        this.result = this.score[0] === this.score[1] ? 'Draw' : (this.mode === 'duel' ? this.players[winner].name : ['Cyan', 'Crimson'][winner]) + ' wins';
      }
    }
  }
  snapshot(viewer) {
    const origin = this.players.find(p => p.id === viewer);
    const nearby = o => !origin || !origin.hp || dist(origin, o) < 1100;
    const compact = o => ({
      ...o,
      x: round(o.x),
      y: round(o.y)
    });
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
      lastTrade: this.lastTrade || '',
      players: this.players.map(({
        id,
        name,
        ai,
        team,
        kills,
        deaths,
        metal,
        seq,
        trade,
        hp,
        respawn,
        x,
        y,
        angle,
        left,
        boost
      }) => compact({
        id,
        name,
        ai,
        team,
        kills,
        deaths,
        metal,
        seq,
        trade,
        hp: round(hp),
        respawn: round(respawn),
        x,
        y,
        angle: Math.round(angle * 100) / 100,
        left,
        boost
      })),
      foes: this.foes.map(compact),
      towers: this.towers.map(compact),
      shots: this.shots.filter(nearby).map(b => ({
        id: b.id,
        x: round(b.x),
        y: round(b.y),
        team: b.team ?? -1
      })),
      loot: this.loot.filter(nearby).map(compact)
    };
  }
}
