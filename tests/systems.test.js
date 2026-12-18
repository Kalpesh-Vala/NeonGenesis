import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Game, initial, readSave } from '../src/game.js';
import { dist, region, EDGE } from '../src/world.js';
import { tech } from '../src/data.js';
const run = (g, n, input = {}) => {
  for (let i = 0; i < n; i++) g.step(1 / 60, input);
};
function fresh(seed = 'test') {
  const g = new Game(initial(seed));
  g.s.bots = [];
  return g;
}
test('world determinism, district coverage, streamed chunks and fog', () => {
  const a = fresh(),
    b = fresh(),
    d = fresh('changed');
  assert.deepEqual(a.world.generate(3, 2), b.world.generate(3, 2));
  assert.notDeepEqual(a.world.generate(3, 2), d.world.generate(3, 2));
  const before = Object.keys(a.s.seen).length;
  for (const x of [-4000, 0, 4000]) for (const y of [-4000, 0, 4000]) {
    Object.assign(a.s.p, {
      x,
      y
    });
    a.load();
    a.scan();
    assert.ok(a.world.chunks.size <= 74);
    assert.ok(a.s.found['r' + region(x, y)]);
  }
  assert.equal(a.s.metrics.regions, 6);
  assert.ok(Object.keys(a.s.seen).length > before);
  assert.ok(a.world.collision(EDGE, 0, 14));
});
test('movement, dodge, collision, line of sight and routing around a blocked tile', () => {
  const g = fresh(),
    p = g.s.p;
  run(g, 60, {
    dx: -1
  });
  assert.ok(p.x > -90 && p.x < -75);
  run(g, 12, {
    dx: 1,
    dodge: true
  });
  assert.ok(p.x > 30 && p.stamina < 85 && p.immune > 0);
  const start = {
      x: -256,
      y: 0
    },
    goal = {
      x: 0,
      y: 0
    };
  assert.ok(!g.world.clear(start, goal));
  const waypoints = g.world.route(start, goal, 14);
  assert.equal(waypoints[0].x, 0);
  assert.equal(waypoints[0].y, 0);
  assert.ok(waypoints.some(q => q.y !== 0));
  for (const step of waypoints) assert.ok(!g.world.collision(step.x, step.y, 14));
  g.spawn(3, -256, 0, {
    alert: 10
  });
  run(g, 160);
  assert.ok(g.s.p.shield < 50);
});
test('construction validates cost, range and collisions, grid responds to damage and repairs', () => {
  const g = fresh(),
    s = g.s;
  const before = s.stock.slice();
  for (const args of [[1, 0, 0], [1, -128, 0], [1, 128, 0], [1, 1000, 0], [1, 4, 0], [0, -64, 64]]) assert.equal(g.build(...args), false);
  assert.deepEqual(s.stock, before);
  assert.ok(g.build(1, 64, 64));
  assert.ok(g.build(2, -64, 64));
  const [, generator, extractor] = s.base;
  assert.equal(g.power, 12);
  let amount = s.stock[0];
  run(g, 301);
  assert.ok(s.stock[0] > amount);
  s.stock.fill(90);
  g.manage(generator, 'upgrade');
  assert.equal(generator.level, 2);
  assert.equal(g.power, 22);
  assert.ok(g.build(5, 64, -64));
  g.hurt(generator.max - 3, generator);
  assert.ok(!s.base.at(-1).powered);
  g.manage(generator, 'repair');
  assert.ok(s.base.at(-1).powered);
  g.hurt(5000, generator);
  assert.ok(!s.base.includes(generator));
  assert.equal(g.power, 2);
  assert.ok(!g.world.collision(64, 64, 6));
  g.manage(extractor, 'dismantle');
  const stock = s.stock.slice();
  g.manage(extractor, 'dismantle');
  assert.deepEqual(s.stock, stock);
});
test('crafting, trading and research prevent duplicates or underflow', () => {
  const g = fresh(),
    s = g.s;
  assert.equal(g.research(1), false);
  assert.ok(g.research(0));
  assert.equal(g.research(0), false);
  assert.equal(g.research(1), false);
  assert.ok(!g.craft(4));
  s.stock.fill(100);
  assert.ok(g.build(1, 64, 64));
  assert.ok(g.build(6, -64, 64));
  for (let i = 1; i < tech.length; i++) {
    s.stock.fill(100);
    assert.ok(g.research(i));
  }
  assert.ok(g.drones === 3 && s.p.maxShield === 90 && s.p.maxEnergy === 140);
  for (let i = 3; i <= 5; i++) {
    s.stock.fill(100);
    assert.ok(g.craft(i));
    const paid = s.stock.slice();
    assert.ok(!g.craft(i));
    assert.deepEqual(s.stock, paid);
  }
  for (let i = 0; i < 50; i++) g.craft(0);
  assert.equal(s.p.med + s.p.cell, g.pack);
  s.stock.fill(0);
  s.stock[0] = 120;
  for (let i = 0; i < 500; i++) {
    g.trade(i % 5 + 1, true);
    g.trade((i + 3) % 5 + 1, false);
    g.craft(i % 9);
  }
  assert.ok(s.stock.every(n => Number.isInteger(n) && n >= 0 && n <= g.cap));
  assert.equal(g.pay([-20]), false);
});
test('persistent state including ground changes, player death, invalid and missing saves', () => {
  const g = fresh(),
    s = g.s;
  const store = {
    getItem() {
      return this.v;
    },
    setItem(_, v) {
      this.v = v;
    }
  };
  assert.equal(readSave(store), null);
  s.p.x = 128;
  g.interact();
  g.accept(0);
  g.research(4);
  g.build(4, 64, 64);
  g.raid();
  run(g, 20);
  assert.ok(g.save(store));
  const data = readSave(store);
  assert.deepEqual(data, JSON.parse(JSON.stringify(s)));
  const continued = new Game(data);
  assert.ok(continued.s.raid);
  assert.equal(continued.nearby().kind, 'building');
  assert.equal(continued.visible(continued.world.near.find(o => o.id === '128,0')), false);
  continued.hurt(5000);
  run(continued, 1);
  assert.ok(continued.dead);
  const metal = data.stock[0];
  continued.respawn();
  assert.equal(data.stock[0], metal - Math.floor(metal * .15));
  assert.ok(!continued.dead && data.p.hp > 0);
  for (const v of ['{bad', null, false, {
    version: 22
  }, {
    ...s,
    p: null
  }, {
    ...s,
    stock: [-1]
  }, {
    ...s,
    bots: [{}]
  }, {
    ...s,
    version: 15
  }]) {
    store.v = JSON.stringify(v);
    assert.equal(readSave(store), null);
  }
  assert.equal(g.save(null), false);
});
test('stun, shield absorption, ranged and melee damage, mission rewards once', () => {
  const g = fresh(),
    s = g.s;
  g.hurt(52);
  assert.equal(s.p.hp, 108);
  assert.equal(s.p.shield, 0);
  g.spawn(1, 90, 0);
  g.ability('emp');
  assert.ok(s.bots[0].stun > 0);
  run(g, 3, {
    attack: true,
    aim: {
      x: 90,
      y: 0
    }
  });
  run(g, 8);
  assert.ok(s.bots[0].hp < s.bots[0].max - 50);
  g.equip(1);
  run(g, 80, {
    attack: true,
    aim: {
      x: 90,
      y: 0
    }
  });
  assert.equal(s.metrics.kills, 1);
  g.accept(0);
  s.metrics.kills = 12;
  g.check();
  assert.deepEqual(s.done, [0]);
  const before = s.stock.slice();
  g.check();
  g.accept(0);
  assert.deepEqual(s.stock, before);
});
test('survival timer, periodic raids, weather, territory and regeneration', () => {
  const s = initial('w', 0, 'survival'),
    g = new Game(s);
  s.p.x = 128;
  g.interact();
  assert.equal(g.nearby(), null);
  s.tick = 54;
  g.director();
  assert.ok(s.weather > 0);
  s.time = 90;
  s.tick = 90;
  g.director();
  assert.ok(s.relays.length);
  s.time = 176;
  s.tick = 176;
  g.director();
  assert.ok(s.raid && g.nearby()?.kind === 'node');
  s.survivalStart = 100;
  s.tick = s.time = 600;
  g.director();
  assert.ok(!s.won);
  s.tick = s.time = 700;
  g.director();
  assert.ok(s.won);
});
test('stress encounter keeps pooled effects bounded and reclaims inactive shots', t => {
  const g = fresh(),
    s = g.s;
  for (let i = 0; i < 120; i++) {
    const spot = g.free(s.p, 300 + i);
    g.spawn(i % 5, spot.x, spot.y, {
      alert: 8
    });
  }
  s.p.immune = 100;
  const start = performance.now();
  for (let i = 0; i < 360; i++) {
    g.step(1 / 60, {
      attack: true,
      aim: {
        x: Math.sin(i / 14) * 340,
        y: Math.cos(i / 14) * 340
      }
    });
    assert.ok(g.fx.length <= 600 && g.shots.length <= 420);
  }
  t.diagnostic('120 initial enemies, 360 simulation steps in ' + Math.round(performance.now() - start) + ' ms (no rendering)');
  s.bots = [];
  run(g, 240);
  assert.ok(!g.shots.length && !g.fx.length);
  assert.ok(g.fxPool.length && g.shotPool.length);
});
test('secondary boss reinforcement phases and contract completion', () => {
  const g = fresh(),
    s = g.s;
  Object.assign(s.p, {
    x: -2624,
    y: 128
  });
  g.load();
  g.accept(4);
  g.interact();
  const boss = s.bots.find(e => e.type === 6);
  assert.ok(boss);
  assert.equal(g.nearby(), null);
  for (const stage of [2, 3]) {
    g.hit(boss, boss.max * .35);
    run(g, 2);
    assert.equal(boss.phase, stage);
  }
  g.hit(boss, boss.max);
  assert.ok(s.done.includes(4));
  assert.equal(s.metrics.warden, 1);
});
test('automated defenses and medbay require grid power', () => {
  const g = fresh(),
    s = g.s;
  s.stock.fill(120);
  g.build(1, -128, -64);
  g.build(7, -64, -64);
  g.build(5, 64, 64);
  g.build(8, -128, 64);
  s.p.hp = 45;
  assert.ok(g.drones > 0);
  g.spawn(0, 200, 64);
  run(g, 125);
  assert.ok(s.p.hp > 45 && s.metrics.kills === 1);
  g.hurt(1000, s.base[1]);
  assert.equal(g.drones, 0);
});
test('audio scheduling, mix, mute and one-shot envelopes', async () => {
  const {
    AudioEngine
  } = await import('../src/audio.js');
  const events = [];
  const param = () => ({
    setValueAtTime() {},
    linearRampToValueAtTime() {},
    exponentialRampToValueAtTime() {}
  });
  globalThis.AudioContext = class {
    currentTime = 1;
    state = 'running';
    createGain() {
      return {
        connect() {},
        gain: param()
      };
    }
    createOscillator() {
      return {
        frequency: param(),
        connect() {},
        start() {
          events.push('start');
        },
        stop() {
          events.push('stop');
        }
      };
    }
  };
  globalThis.window = {
    AudioContext
  };
  const cfg = {
    music: 25,
    sfx: 50,
    mute: false
  };
  const audio = new AudioEngine(cfg);
  assert.equal(events.length, 0);
  audio.start();
  audio.tick(true);
  for (const n of ['ui', 'gun', 'step', 'level', 'boom', 'slash', 'hurt', 'pickup', 'alert', 'build']) audio.play(n);
  assert.ok(events.length >= 25);
  assert.equal(audio.sfx.gain.value, .5);
  assert.equal(audio.music.gain.value, .25);
  cfg.mute = true;
  audio.volume();
  assert.equal(audio.music.gain.value, 0);
  delete globalThis.AudioContext;
  delete globalThis.window;
});
