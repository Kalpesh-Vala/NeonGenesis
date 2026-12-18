import { goods, buildings, tech, researchCost, recipes, weapons, sites } from './data.js';
import { classes, buff, gear } from './operators.js';
import { dist, snap } from './world.js';
export const structure = (type, x, y) => ({
  kind: 'building',
  x,
  y,
  type,
  hp: buildings[type][1],
  max: buildings[type][1],
  level: 1,
  powered: false,
  cd: 0
});
export const economy = {
  has(i) {
    return this.s.tech.includes(i);
  },
  can(cost) {
    return !!cost && cost.length <= 6 && cost.every((n, i) => Number.isSafeInteger(n) && n >= 0 && this.s.stock[i] >= n);
  },
  pay(cost) {
    if (!this.can(cost)) {
      this.notify('Insufficient resources');
      return false;
    }
    cost.forEach((v, i) => this.s.stock[i] -= v);
    return true;
  },
  give(items, quiet = false) {
    const gain = [];
    items.forEach((v, i) => {
      const n = Math.max(0, Math.min(this.cap - this.s.stock[i], v));
      if (n) {
        this.s.stock[i] += n;
        gain.push('+' + n + ' ' + goods[i]);
      }
    });
    if (!quiet) this.notify(gain.join('   ·   ') || 'Storage full');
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
      } = this,
      p = s.p;
    let power = 0,
      demand = 0,
      storage = 0,
      drones = +this.has(22) + 2 * this.has(15);
    for (const b of s.base) {
      const net = buildings[b.type][2];
      b.powered = net >= 0;
      if (net > 0) power += Math.floor(net * b.level * b.hp / b.max * (b.type === 1 && this.has(17) ? 1.6 : 1) + .0001);
      if (net < 0) demand -= net;
      if (b.type === 3) storage += b.level;
    }
    let free = power;
    for (const b of s.base) {
      const cost = -buildings[b.type][2];
      if (cost > 0 && cost <= free) {
        free -= cost;
        b.powered = true;
      }
      if (b.type === 8 && b.powered) drones += b.level;
    }
    this.power = power;
    this.demand = demand;
    const stats = classes[s.v2?.look.cls];
    this.drones = Math.min(drones + (s.v2?.look.cls === 2 ? 1 : 0) + (buff(s, 'drones') ? 2 : 0), 6);
    this.cap = 120 + storage * 100;
    this.pack = 10 + storage * 4;
    p.maxHp = (stats?.[2] ?? 110) + 10 * (p.level - 1) + 20 * p.armor;
    p.maxShield = (stats?.[3] ?? 50) + 40 * this.has(5) + 30 * p.coil;
    p.maxEnergy = (stats?.[4] ?? 100) + 40 * this.has(16);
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
    return buildings[i][3].map((v, j) => Math.ceil(v * rank * (j === 0 && this.has(8) ? .8 : 1)));
  },
  valid(i, x, y) {
    const {
        s,
        world
      } = this,
      loc = {
        x,
        y
      };
    if (!buildings[i] || !Number.isFinite(x + y) || snap(x) !== x || snap(y) !== y || dist(loc, s.p) > 410) return 'Build within 410 units';
    if (s.v2?.fleet.some(f=>dist(f,loc)<70)) return 'Move vehicle clear of site';
    if (!i && s.base.some(b => !b.type)) return 'Only one command center';
    if (Math.max(Math.abs(x - s.p.x), Math.abs(y - s.p.y)) < 46 || s.bots.some(e => dist(loc, e) < 36 + e.r) || world.collision(x, y, 30)) return 'Site occupied';
    if (s.v2 && ([...s.v2.towns, ...s.v2.caches, ...s.v2.stations].some(o => dist(o, loc) < 85) || s.v2.gates.some(o => dist(o, loc) < 550))) return 'Protected site';
    if (s.relays.some(o => dist(o, loc) < 80) || sites.some((b, k) => k && dist(loc, b) < 85) || world.near.some(o => !o.solid && dist(o, loc) < 48)) return 'Protected site';
    if (s.base.length >= 100) return 'Settlement at capacity';
    if (!this.can(this.cost(i))) return 'Insufficient resources';
    return '';
  },
  build(i, x, y) {
    const err = this.valid(i, x, y);
    if (err) {
      this.notify(err);
      return false;
    }
    if (!this.pay(this.cost(i))) return false;
    const b = structure(i, x, y);
    const node = this.world.near.filter(o => o.kind === 'node' && dist(o, b) <= 256).sort((a, c) => dist(a, b) - dist(c, b))[0];
    if (node) b.ore = node.type;
    this.s.base.push(b);
    this.load();
    this.grid();
    this.xp(16);
    this.check();
    this.sound('build');
    this.notify(buildings[i][0] + (b.powered ? ' online' : ' · needs power'));
    return true;
  },
  manage(b, action) {
    if (!this.s.base.includes(b)) return;
    if (action === 'upgrade' && b.level < 3 && this.pay(this.cost(b.type, b.level))) {
      b.level++;
      b.max += Math.floor(buildings[b.type][1] * .55);
      b.hp = b.max;
    }
    if (action === 'repair' && b.hp < b.max && this.pay([Math.ceil((b.max - b.hp) / 35)])) b.hp = b.max;
    if (action === 'dismantle' && b.type) {
      this.s.base.splice(this.s.base.indexOf(b), 1);
      this.give(this.cost(b.type).map(v => Math.floor(v * .6)));
      this.load();
    }
    this.grid();
    this.check();
  },
  researchReason(i) {
    if (this.has(i)) return 'Online';
    if (i % 4 && !this.has(i - 1)) return 'Previous tier required';
    if (i % 4 && !this.s.base.some(b => b.type === 6 && b.powered)) return 'Power a research lab';
    if (!this.can(researchCost(i))) return 'Insufficient resources';
    return '';
  },
  research(i) {
    if (!tech[i] || this.researchReason(i) || !this.pay(researchCost(i))) return false;
    this.s.tech.push(i);
    this.grid();
    this.xp(24);
    this.check();
    this.notify(tech[i][0] + ' online');
    this.sound('build');
    return true;
  },
  recipeReason(i) {
    const [,, cost, id] = recipes[i],
      p = this.s.p;
    if (p.weapons.includes(id)) return 'Equipped in arsenal';
    if (id === 3 && !this.has(1)) return 'Research plasma weapons';
    if ((id === 'tune' || id === 'armor') && p[id] >= 5 || id === 'coil' && p.coil >= 3) return 'Max rank';
    if (['med', 'cell'].includes(id) && p.med + p.cell >= this.pack || id === 'alloy' && this.s.stock[0] + 22 > this.cap) return 'Capacity reached';
    if (!this.can(cost)) return 'Insufficient resources';
    return '';
  },
  craft(i) {
    if (!recipes[i] || this.recipeReason(i) || !this.pay(recipes[i][2])) return false;
    const id = recipes[i][3],
      p = this.s.p;
    if (typeof id === 'number') {
      p.weapons.push(id);
      if (this.s.v2) gear(this.s, id);
      p.weapon = id;
    } else if (id === 'alloy') this.give([22], true);else p[id]++;
    this.grid();
    this.sound('build');
    this.notify(recipes[i][0] + ' fabricated');
    return true;
  },
  use(id) {
    const p = this.s.p,
      med = id === 'med',
      stat = med ? 'hp' : 'energy',
      max = med ? p.maxHp : p.maxEnergy;
    if (!p[id] || p[stat] >= max) {
      this.notify(!p[id] ? 'Pack empty' : 'Already full');
      return;
    }
    p[id]--;
    p[stat] = Math.min(max, p[stat] + (med ? this.s.v2?.look.cls === 4 ? 80 : 50 : 65));
    this.sound('pickup');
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
    const from = buy ? 0 : i,
      to = buy ? i : 0,
      n = buy ? 1 : Math.max(1, price - 1),
      cost = buy ? price : 1;
    if (this.s.stock[from] < cost || this.s.stock[to] + n > this.cap) {
      this.notify('Check storage and balance');
      return;
    }
    this.s.stock[from] -= cost;
    this.s.stock[to] += n;
    this.sound('pickup');
  }
};
