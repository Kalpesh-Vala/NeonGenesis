import { regions, sites } from './data.js';
export const TILE = 64,
  SIZE = 512,
  EDGE = 5088;
export const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
export const clamp = (x, l, h) => Math.max(l, Math.min(h, x));
export const snap = x => Math.round(x / TILE) * TILE;
export const coordinate = x => Math.floor((x + 32) / SIZE);
export const key = (x, y) => x + ',' + y;
export function hash(str) {
  let n = 2166136261;
  for (let i = 0; i < str.length; i++) n = Math.imul(n ^ str.charCodeAt(i), 16777619);
  return n >>> 0;
}
export function random(seed) {
  return () => {
    seed = Math.imul(seed, 1664525) + 1013904223 >>> 0;
    return seed / 4294967296;
  };
}
export function region(x, y) {
  const col = x < -1568 ? 0 : x >= 1504 ? 2 : 1,
    row = y < -1568 ? 0 : y >= 1504 ? 2 : 1;
  return [4, 5, 2, 1, 0, 3, 2, 4, 1][row * 3 + col];
}
export class World {
  constructor(state) {
    this.s = state;
    this.chunks = new Map();
    this.blocks = new Map();
    this.near = [];
    this.index();
  }
  index() {
    this.blocks.clear();
    for (const c of this.chunks.values()) for (const b of c.objects) if (b.solid && !this.s.broken[b.id]) this.blocks.set(b.id, b);
    for (const b of this.s.base) this.blocks.set(key(b.x, b.y), b);
  }
  generate(cx, cy) {
    const v = this.s.v2;
    const protectedSites = v ? [...v.towns, ...v.stations, ...v.caches] : [];
    const seed = hash(this.s.seed + ':' + key(cx, cy)),
      rand = random(seed),
      objects = [],
      spawn = [];
    for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
      let x = cx * SIZE + i * TILE,
        y = cy * SIZE + j * TILE,
        id = key(x, y),
        r = region(x, y),
        roll = rand(),
        variant = Math.floor(rand() * 9999);
      const obj = {
        x,
        y,
        id,
        r,
        variant
      };
      if (Math.abs(x) >= EDGE || Math.abs(y) >= EDGE) continue;
      if (sites.some((s, k) => dist(s, obj) < [328, 110, 176, 356, 310, 100, 100][k])) continue;
      if (v) {
        const gate = v.gates.find(o => Math.abs(o.x - x) <= 384 && Math.abs(o.y - y) <= 384);
        if (gate) {
          const dx = Math.abs(gate.x - x) / 64,
            dy = Math.abs(gate.y - y) / 64;
          const wall = gate.id === 0 ? dy === 2 && dx > 2 : gate.id === 1 ? dx === 2 && dy === 2 : dx === 3 && dy > 1 && dy < 5;
          if (wall || Math.max(dx, dy) === 6 && Math.min(dx, dy) > 1) objects.push({
            ...obj,
            kind: wall ? 'wreck' : 'tower',
            solid: true
          });
          continue;
        }
        if (protectedSites.some(o => dist(obj, o) < 90)) continue;
      }
      // The arterial streets stay clear across district boundaries.
      if (i !== 0 && j !== 0 && i !== 7 && j !== 7 && roll < (r === 4 ? .31 : .22)) {
        objects.push({
          ...obj,
          kind: r === 4 && variant % 4 ? 'tree' : variant % 5 ? 'tower' : 'wreck',
          solid: true
        });
      } else if (roll > .953) {
        const type = variant % 3 === 0 ? regions[r][4] : variant % 19 === 1 ? 5 : variant % 5;
        objects.push({
          ...obj,
          kind: 'node',
          type,
          hidden: variant % 9 === 0
        });
      } else if (roll > .938 && r === 2) objects.push({
        ...obj,
        kind: 'hazard'
      });else if (roll > .915 && spawn.length < 3 && dist(obj, sites[0]) > 800) spawn.push({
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
      kind: 'node'
    });
    if (cx === -1 && cy === -1) objects.push({
      x: -192,
      y: -128,
      type: 0,
      r: 0,
      variant: 4,
      id: key(-192, -128),
      kind: 'node'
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
    const s = this.s,
      cx = coordinate(s.p.x),
      cy = coordinate(s.p.y),
      center = key(cx, cy);
    if (this.center === center && this.count === s.base.length) return [];
    this.center = center;
    this.count = s.base.length;
    const needed = new Set(),
      fresh = [];
    const add = (x, y, r) => {
      for (let j = y - r; j <= y + r; j++) for (let i = x - r; i <= x + r; i++) needed.add(key(i, j));
    };
    add(cx, cy, 3);
    add(0, 0, 2);
    for (const b of s.base) add(coordinate(b.x), coordinate(b.y), 1);
    for (const k of this.chunks.keys()) if (!needed.has(k)) this.chunks.delete(k);
    for (const k of needed) if (!this.chunks.has(k)) {
      const c = this.generate(...k.split(',').map(Number));
      this.chunks.set(k, c);
      fresh.push(c);
    }
    this.near = Array.from(this.chunks.values()).flatMap(c => c.objects);
    this.index();
    return fresh;
  }
  collision(x, y, r, skip) {
    if (Math.abs(x) + r > EDGE || Math.abs(y) + r > EDGE) return true;
    for (let j = snap(y - r); j <= snap(y + r); j += 64) for (let i = snap(x - r); i <= snap(x + r); i += 64) {
      const b = this.blocks.get(key(i, j));
      if (!b || skip === b || b.hp <= 0) continue;
      const radius = b.kind === 'tree' ? 18 : b.kind === 'wreck' ? 25 : 30;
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
      },
      start = {
        x: snap(a.x),
        y: snap(a.y),
        g: 0,
        f: 0
      };
    let open = [start],
      seen = new Set(),
      best = start;
    for (let n = 0; open.length && n < 165; n++) {
      let idx = 0;
      for (let i = 1; i < open.length; i++) if (open[i].f < open[idx].f) idx = i;
      const q = open.splice(idx, 1)[0];
      if (dist(q, goal) < dist(best, goal)) best = q;
      if (q.x === goal.x && q.y === goal.y) break;
      for (const [dx, dy] of [[64, 0], [-64, 0], [0, 64], [0, -64]]) {
        const x = q.x + dx,
          y = q.y + dy,
          k = key(x, y);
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
    const path = [];
    while (best.prev) {
      path.push({
        x: best.x,
        y: best.y
      });
      best = best.prev;
    }
    if (!path.length || !this.clear(a, path.at(-1), r)) path.push({
      x: start.x,
      y: start.y
    });
    return path;
  }
}
