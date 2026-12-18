import { enemies, weapons, sites, buildings } from './data.js';
import { classes, buff, maintain, prepareShot } from './operators.js';
import { dist, clamp, region } from './world.js';
import { bossReward, tactics } from './frontier.js';
import { drive, mount, mountedShot, impact } from './vehicles.js';
const tau = Math.PI * 2;
const angle = (a, b) => Math.atan2(b.y - a.y, b.x - a.x);
const nearest = (list, p, limit, allowed) => {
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
export const combat = {
  free(center, r) {
    for (let i = 0; i < 48; i++) {
      const a = this.rand() * tau,
        x = center.x + Math.cos(a) * r,
        y = center.y + Math.sin(a) * r;
      if (!this.world.collision(x, y, 26)) return {
        x,
        y
      };
      if (i % 8 === 7) r += 48;
    }
    for (let i = 0; i < 16; i++) {
      const x = Math.round(center.x / 512) * 512,
        y = clamp(Math.round(center.y / 64 + i % 16 - 8) * 64, -4992, 4992);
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
    if (this.s.bots.length >= 600 && type < 5 && !extra?.raid) return;
    const stats = enemies[type],
      hp = Math.round(stats[1] * (.62 + .38 * this.difficulty));
    if (type >= 5) this.intro = {
      name: stats[0],
      until: this.s.time + 2.6,
      color: stats[8]
    };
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
      state: 'patrol',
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
  effect(x, y, color, kind, life, size, vx = 0, vy = 0, text = '') {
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
      text
    });
    this.fx.push(f);
  },
  burst(x, y, color, n) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * tau,
        v = 30 + Math.random() * 160;
      this.effect(x, y, color, 'spark', .18 + .35 * Math.random(), 1 + Math.random() * 3, Math.cos(a) * v, Math.sin(a) * v);
    }
  },
  explode(o, r, color) {
    this.burst(o.x, o.y, color, 20);
    this.effect(o.x, o.y, color, 'ring', .38, r);
    if (dist(o, this.s.p) < 620) {
      this.sound('boom', 0, (o.x - this.s.p.x) / 620);
      this.shake = Math.max(this.shake, 5);
    }
  },
  hurt(n, a = this.s.p, from) {
    const {
        s
      } = this,
      p = s.p;
    if (a !== p) {
      if (a.hp <= 0) return;
      const field = s.base.some(b => b.type === 9 && b.powered && dist(b, a) < 300);
      a.hp -= n * (this.has(10) ? .65 : 1) * (field ? .5 : 1);
      if (a.hp <= 0) {
        if (!a.type) s.coreLost = true;
        s.base.splice(s.base.indexOf(a), 1);
        this.world.index();
        this.grid();
        this.notify(buildings[a.type][0] + ' destroyed');
        this.explode(a, 65, '#ff6844');
      } else if (a.type <= 1) this.grid();
      return;
    }
    if (p.immune > 0) return;
    if (mount(s)) return impact(this, n);
    if (from != null && Math.cos(from - p.angle) > .35) n *= buff(s, 'guard') ? .18 : s.v2?.look.cls === 0 ? .7 : 1;
    p.lastHit = s.time;
    n *= this.has(4) ? .82 : 1;
    const absorb = Math.min(p.shield, n);
    p.shield -= absorb;
    p.hp = Math.max(0, p.hp - n + absorb);
    this.flash = .32;
    this.shake = 4;
    this.sound('hurt');
  },
  hit(e, n, critical = false) {
    if (e.hp <= 0) return;
    const {
      s
    } = this;
    e.hp = Math.max(0, e.hp - Math.round(n));
    e.hit = .095;
    e.alert = 6;
    this.effect(e.x, e.y - e.r, critical ? '#ffcb51' : '#fff', 'text', .63, critical ? 19 : 14, 0, -44, Math.round(n) + (critical ? '!' : ''));
    this.burst(e.x, e.y, enemies[e.type][8], 3);
    if (e.hp > 0 || e.decoy) return;
    this.explode(e, e.r * 2, '#ff793e');
    this.xp(e.type >= 5 ? 280 : e.type === 1 ? 24 : 13);
    s.metrics.kills++;
    if (s.v2) {
      s.v2.classXP += 3;
      if (s.v2.look.cls === 5) s.p.hp = Math.min(s.p.maxHp, s.p.hp + 4);
    }
    if (e.origin) s.spawns[e.origin] = s.time + 150;
    if (s.v2 && e.faction != null) {
      const f = s.v2.factions[e.faction];
      f.rep = Math.max(-100, f.rep - 3);
      f.units = Math.max(0, f.units - 1);
    }
    if (e.type >= 7) bossReward(this, e);else if (e.type >= 5) {
      if (e.type === 5) s.archon = true;else s.metrics.warden++;
      s.found['done' + sites[e.type === 5 ? 3 : 4].name] = true;
      this.give([45, 20, 8, 14, 7, 5]);
      this.check();
    }
    s.loot.push({
      x: e.x,
      y: e.y,
      end: s.time + 62,
      items: [3 + Math.floor(this.rand() * 5), 2, +(this.rand() < .32), 1, +(this.rand() < .4), +(this.rand() < .1)]
    });
  },
  area(point, r, damage, emp = false) {
    for (const e of this.s.bots) if (dist(point, e) < r + e.r) {
      if (emp) e.stun = this.has(23) ? 5 : 1.5;else e.slow = 2;
      this.hit(e, damage);
    }
  },
  ability(action) {
    const {
      p
    } = this.s;
    if (action === 'emp' && p.energy >= 32 && p.emp <= 0) {
      const radius = this.has(19) ? 280 : 200;
      p.energy -= 32;
      p.emp = 5;
      this.explode(p, radius, '#22efff');
      this.area(p, radius, this.has(19) ? 100 : 50, true);
    } else if (action === 'orb' && this.has(3) && p.energy >= 60 && p.orb <= 0) {
      const target = this.aim || p;
      p.energy -= 60;
      p.orb = 12;
      this.explode(target, 185, '#ffd451');
      this.area(target, 185, 380);
      this.effect(target.x, target.y, '#fff5be', 'beam', .55, 34);
    } else this.notify(action === 'orb' && !this.has(3) ? 'Research orbital strike' : 'Ability recharging · check energy');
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
    return b;
  },
  attack() {
    const {
        s
      } = this,
      p = s.p,
      w = p.weapon,
      [, n, cd, cost] = weapons[w];
    if (mount(s)) return mountedShot(this);
    if (p.cd > 0 || p.energy < cost) return;
    const shot = s.v2 ? prepareShot(this) : null;
    if (s.v2 && !shot) return;
    p.cd = cd;
    p.energy -= cost;
    const crit = this.rand() < .08 + (w === 4 ? .16 : 0) + .15 * this.has(2);
    const damage = n * (1 + p.tune * .1 + (p.level - 1) * .04 + .2 * this.has(0)) * (crit ? 2 : 1) * (shot?.factor || 1);
    this.sound(w === 1 ? 'slash' : 'gun', w);
    if (w === 1) {
      this.effect(p.x, p.y, '#39ffef', 'slash', .2, 100, 0, 0, p.angle);
      for (const e of s.bots) if (dist(e, p) < 100 + e.r && Math.cos(angle(p, e) - p.angle) > .08 && this.world.clear(p, e)) {
        this.hit(e, damage, crit);
        p.energy = Math.min(p.maxEnergy, p.energy + 6);
      }
    } else {
      const count = shot?.count ?? (w === 2 ? 7 : 1);
      for (let i = 0; i < count; i++) {
        const b = this.fire(p, (shot?.dir ?? p.angle) + (i - (count - 1) / 2) * (shot?.scatter ?? .078), shot?.speed ?? [830, 0, 670, 640, 1180][w], damage, shot?.blast || w === 3 ? '#db64ff' : crit ? '#ffc558' : '#38fafa', false, shot?.blast ?? w === 3);
        if (b) b.crit = crit;
      }
      this.shake = Math.max(this.shake, w === 0 ? 1.5 : 3);
      this.burst(p.x + Math.cos(p.angle) * 30, p.y + Math.sin(p.angle) * 30, '#67fffb', 4);
    }
    for (const e of s.bots) if (dist(p, e) < (w === 1 ? 150 : 465)) e.alert = Math.max(e.alert, 3);
  },
  player(dt, input) {
    const {
        s
      } = this,
      p = s.p;
    maintain(this, dt);
    for (const k of ['cd', 'immune', 'emp', 'orb', 'dodge']) p[k] = Math.max(0, p[k] - dt);
    if (input.aim) {
      this.aim = input.aim;
      p.angle = angle(p, input.aim);
    }
    if (mount(s)) drive(this, input, dt);else {
      let dx = input.dx || 0,
        dy = input.dy || 0,
        m = Math.hypot(dx, dy),
        sprint = input.sprint && m && p.stamina > 1;
      if (m) {
        dx /= m;
        dy /= m;
      }
      if (input.dodge && p.dodge <= 0 && p.stamina >= (this.has(7) ? 12 : 24)) {
        p.stamina -= this.has(7) ? 12 : 24;
        p.immune = .32;
        p.dodge = s.v2?.look.cls === 1 ? .29 : .2;
        p.dx = m ? dx : Math.cos(p.angle);
        p.dy = m ? dy : Math.sin(p.angle);
        this.sound('slash');
      }
      input.dodge = false;
      let speed = (input.walk ? 85 : sprint ? 293 : 184) * (this.has(9) ? 1.15 : 1);
      if (s.v2) {
        speed *= classes[s.v2.look.cls][5] * (buff(s, 'haste') ? 1.5 : 1);
        if (buff(s, 'haste')) sprint = false;
        p.motion = m ? input.walk ? 1 : sprint ? 3 : 2 : 0;
        if (m) p.heading = Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) * Math.PI / 4;
        if (input.charge) s.v2.charge = Math.min(1.4, s.v2.charge + dt);
      }
      if (p.dodge > 0) {
        dx = p.dx;
        dy = p.dy;
        speed = 620;
        this.burst(p.x, p.y, '#79ffff', 1);
      }
      if (m || p.dodge > 0) {
        this.world.move(p, dx * speed * dt, dy * speed * dt, 14);
        const step = Math.floor(p.walk / Math.PI);
        p.walk += dt * speed * .057;
        if (Math.floor(p.walk / Math.PI) > step) this.sound('step');
      }
      p.stamina = clamp(p.stamina + (sprint ? -21 : 15) * dt, 0, 100);
      if (input.attack && !input.charge) this.attack();
    }
    p.energy = Math.min(p.maxEnergy, p.energy + (this.has(18) ? 12 : 7.5) * dt);
    if (s.time - p.lastHit > 4) p.shield = Math.min(p.maxShield, p.shield + dt * (s.weather === 3 ? 3 : 9));
    if (this.has(6)) p.hp = Math.min(p.maxHp, p.hp + dt * 2);
    if (region(p.x, p.y) === 2 && this.world.near.some(o => o.kind === 'hazard' && dist(p, o) < 55)) this.hurt(16 * dt);
    for (let i = s.loot.length - 1; i >= 0; i--) {
      const o = s.loot[i],
        d = dist(o, p);
      if (d < 60) {
        this.collect(o.items, true);
        this.sound('pickup');
        s.loot.splice(i, 1);
      } else if (s.time > o.end) s.loot.splice(i, 1);else if (d < 145) {
        o.x += (p.x - o.x) * dt * 6;
        o.y += (p.y - o.y) * dt * 6;
      }
    }
  },
  think(e, dt) {
    const {
        s,
        world
      } = this,
      p = s.p,
      t = e.type,
      stats = enemies[t],
      d = dist(p, e),
      boss = t >= 5;
    if (d > 950 && !e.raid && !boss && !s.base.some(b => dist(b, e) < 550)) return;
    e.hit -= dt;
    e.stun -= dt;
    e.slow -= dt;
    e.cd -= dt;
    e.repath -= dt;
    e.alert -= dt;
    e.scan -= dt;
    if (e.hacked > 0) {
      e.hacked -= dt;
      if (e.cd <= 0) {
        const other = nearest(this.active, e, 480, o => o !== e && !(o.hacked > 0) && o.hp > 0);
        if (other) {
          this.fire(e, angle(e, other), 560, 39, '#7eff93',false,false,e);
          e.cd = .35;
        }
      }
    }
    if (e.stun > 0 || e.hacked > 0) return;
    if (boss) {
      tactics(this, e, dt);
      const phase = e.hp < e.max * .32 ? 3 : e.hp < e.max * .68 ? 2 : 1;
      if (e.phase < phase) {
        e.phase = phase;
        this.notify(stats[0] + ' · Phase ' + phase);
        this.sound('alert');
        for (let i = 0; i < phase; i++) {
          const a = this.free(e, 140);
          this.spawn(phase === 3 ? 4 : 3, a.x, a.y, {
            alert: 8
          });
        }
      }
    }
    if (e.scan <= 0) {
      e.scan = .18;
      const range = stats[4] * (this.night ? 1.26 : 1) * (s.weather === 2 ? .67 : 1);
      if (d < range && !buff(s, 'cloak') && world.clear(e, p)) {
        if (e.alert <= 0) {
          if (d < 425) this.sound('alert');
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
    let target = !buff(s, 'cloak') && e.alert > 0 && d < (e.raid ? 220 : 820) ? p : null;
    if (!boss && s.v2 && e.raid) {
      const gun = nearest(s.base, e, 310, b => b.type === 5 && b.powered);
      if (gun && (!target || d > 145)) target = gun;
    }
    if (!target && !boss) target = nearest(s.base, e, e.raid ? Infinity : 330);
    if (!target && e.raid && s.mode === 'survival') target = p;
    if (!target) {
      if (e.raid && !s.base.length) e.raid = false;
      e.state = 'patrol';
      const a = s.time * .48 + e.seed;
      if (dist(e, e.home) > 230) {
        e.angle = angle(e, e.home);
      } else e.angle = a;
      world.move(e, Math.cos(e.angle) * dt * 38, Math.sin(e.angle) * dt * 38, e.r);
      return;
    }
    let range = stats[5] + (target === p ? 0 : 34),
      len = dist(e, target),
      dir = angle(e, target);
    const clear = world.clear(e, target);
    e.angle = dir;
    let move = stats[2] * dt * (e.slow > 0 ? .48 : 1) * (this.night ? 1.12 : 1);
    if (s.v2 && !boss && target === p) {
      // Counter repeated long-range fire by approaching on alternating flanks.
      const v = s.v2,
        pressure = Math.min(.45, v.mastery[p.weapon] / 160);
      if (t < 3) {
        if (v.look.cls === 3 || p.weapon === 1) range *= p.weapon === 1 ? 1.22 : .88;
        // Keep the two wings offset while the central unit advances.
        if (e.wing && len > range * 1.1 && clear) dir += e.wing * Math.min(.54, 128 / len);
        if (v.look.cls === 0 && Math.cos(p.angle - e.angle) < -.75 && len < range) dir += e.seed < 3 ? -.42 : .42;
      }
      if (e.hp < e.max * .27 && e.cd > .25 && d < 360) {
        e.state = 'regroup';
        if (!e.cover || e.cover.until < s.time) {
          const wall = nearest(world.near, e, 230, o => o.solid && !s.broken[o.id] && dist(o, p) > d);
          e.cover = {
            ...(wall ? {
              x: wall.x + Math.cos(dir + Math.PI) * 64,
              y: wall.y + Math.sin(dir + Math.PI) * 64
            } : e.home),
            until: s.time + 2
          };
        }
        const a = angle(e, e.cover);
        world.move(e, Math.cos(a) * move, Math.sin(a) * move, e.r);
        return;
      }
      if (clear && len >= range && len < 570) dir += (e.seed < Math.PI ? -1 : 1) * (.28 + pressure);
    }
    if (clear && len < range) {
      const melee = t === 3 || t === 4;
      if (!melee && len < range * .63 && !e.raid && !boss) {
        e.state = 'retreat';
        dir += Math.PI;
      } else {
        e.state = 'guard';
        move = melee || e.raid ? 0 : move * .44;
        dir += Math.sign(Math.sin(e.seed + s.time)) * Math.PI / 2;
      }
      if (e.cd <= 0) {
        const n = stats[6] * this.difficulty;
        if (e.wing != null && !melee && s.v2) {
          // Rally nearby members of the same attack group into a short volley.
          for (const ally of this.neighbors(e)) if (ally !== e && ally.squad === e.squad && ally.alert > 0 && dist(e, ally) < 200 && ally.cd > .22 && ally.cd < .62) ally.cd = .18;
        }
        if (melee) this.hurt(n, target, e.angle + Math.PI);else {
          const spread = boss ? e.phase * 2 - 1 : t === 1 ? 1 : 0;
          for (let j = -spread; j <= spread; j++) this.fire(e, e.angle + j * .16, t === 2 ? 535 : 245 + e.phase * 26, n, stats[8], true);
          if (boss && e.phase === 3) for (let j = 0; j < 14; j++) this.fire(e, s.time + j * tau / 14, 188, n * .68, '#fa4a88', true);
        }
        e.cd = stats[7] * (boss ? 1.15 - e.phase * .15 : 1) * (this.night ? .9 : 1);
      }
    } else {
      e.state = 'pursue';
      if (!clear || !world.clear(e, target, e.r)) {
        if (e.repath <= 0) {
          e.path = world.route(e, target, e.r);
          e.repath = .6 + e.seed * .04;
        }
        while (e.path?.length && dist(e, e.path.at(-1)) < 7) e.path.pop();
        if (e.path?.length) dir = angle(e, e.path.at(-1));
      }
    }
    const oldX = e.x,
      oldY = e.y;
    world.move(e, Math.cos(dir) * move, Math.sin(dir) * move, e.r);
    if (move && oldX === e.x && oldY === e.y) {
      const wall = world.collision(e.x + Math.cos(e.angle) * 6, e.y + Math.sin(e.angle) * 6, e.r);
      if (wall?.kind === 'building' && e.cd <= 0) {
        this.hurt(stats[6] * 1.5, wall);
        e.cd = 1;
      }
      e.repath = Math.min(e.repath, .15);
    }
    for (const other of this.neighbors(e)) if (e !== other && Math.abs(other.x - e.x) < e.r + other.r) {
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
      if (block?.kind === 'building' && b.hostile) this.hurt(b.n, block);
      if (block?.kind === 'wreck' && !b.hostile) {
        s.broken[block.id] = true;
        world.blocks.delete(block.id);
        this.explode(block, 45, '#ff9537');
        this.collect([6, 0, 0, 2, 2], true);
      }
      if (!stop && b.hostile && dist(s.p, b) < 19) {
        this.hurt(b.n, s.p, b.angle + Math.PI);
        stop = true;
      }
      if (!stop && !b.hostile) for (const e of this.neighbors(b)) if (e !== b.origin && !(e.hacked > 0) && e.hp > 0 && dist(e, b) < e.r + 6) {
        if (!b.blast) this.hit(e, b.n, b.crit);
        stop = true;
        break;
      }
      if (stop || b.life <= 0) {
        if (b.blast) {
          const r = Number.isFinite(b.blast) ? b.blast : 112;
          this.explode(b, r, b.color);
          this.area(b, r, b.n);
        } else if (stop) this.burst(b.x, b.y, b.color, 4);
        release(this.shots, this.shotPool, i);
      }
    }
  },
  drone(i) {
    const {
        p,
        time
      } = this.s,
      a = time * 1.35 + i * tau / this.drones;
    return {
      x: p.x + Math.cos(a) * 60,
      y: p.y + Math.sin(a) * 60
    };
  },
  neighbors(o) {
    if (!this.cells) return this.active;
    const out = this.nearbyBots;
    out.length = 0;
    const id = Math.floor(o.x / 128) + 128 * Math.floor(o.y / 128);
    for (let y = -128; y <= 128; y += 128) for (let x = -1; x <= 1; x++) {
      const list = this.cells.get(id + y + x);
      if (list) for (const e of list) out.push(e);
    }
    return out;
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
    for (const e of s.bots) if (e.hp > 0 && (e.raid || e.type >= 5 || dist(e, s.p) < 1050 || s.base.some(b => dist(b, e) < 600))) this.active.push(e);
    if (this.active.length > 72) {
      this.nearbyBots ??= [];
      this.cells ??= new Map();
      for (const list of this.cells.values()) list.length = 0;
      for (const e of this.active) {
        const id = Math.floor(e.x / 128) + 128 * Math.floor(e.y / 128);
        if (!this.cells.has(id)) this.cells.set(id, []);
        this.cells.get(id).push(e);
      }
    } else this.cells = null;
    for (const e of this.active) this.think(e, dt);
    for (const b of s.base) if (b.type === 5 && b.powered && (b.cd -= dt) <= 0) {
      const e = nearest(this.active, b, 440, a => !(a.hacked > 0) && this.world.clear(a, b));
      if (e) {
        b.angle = angle(b, e);
        this.fire(b, b.angle, 680, (18 + b.level * 9) * (this.has(13) ? 1.4 : 1), '#6afaff', false, false, b);
        b.cd = .42;
      } else b.cd = .15;
    }
    if (this.drones && (this.droneCd -= dt) <= 0) {
      this.droneCd = .6;
      for (let i = 0; i < this.drones; i++) {
        const o = this.drone(i),
          e = nearest(this.active, o, 355, a => !(a.hacked > 0));
        if (e) this.fire(o, angle(o, e), 620, 17, '#97fd82');
      }
    }
    this.resolve(dt);
    for (let i = s.bots.length - 1; i >= 0; i--) if (s.bots[i].hp <= 0) s.bots.splice(i, 1);
  }
};
