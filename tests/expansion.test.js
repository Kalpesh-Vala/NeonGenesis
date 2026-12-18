import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Game, initial } from '../src/game.js';
test('Steel reserve counts field pickups and wreck salvage, excludes overflow, production and quest rewards', () => {
  const g = new Game(initial('steel')),
    s = g.s;
  g.accept(2);
  s.loot.push({
    x: 0,
    y: 0,
    end: 10,
    items: [6, 2, 0, 1, 0, 0]
  });
  g.step(1 / 60, {});
  assert.equal(s.metrics.metal, 6);
  g.give([70]);
  g.collect([6]);
  assert.equal(s.metrics.metal, 10);
  assert.equal(s.stock[0], 120);
  g.pay([70]);
  g.collect([50]);
  g.check();
  assert.ok(s.done.includes(2));
  assert.equal(s.metrics.metal, 60);
});
import { operator, cast, classes, improve, gear, guns, reload, execute, mine } from '../src/operators.js';
import { zones, exchange, factionTurn, diplomacy, encounter, travel, quote, tactics } from '../src/frontier.js';
import { mount, vehicle, chassis } from '../src/vehicles.js';
import { slots, decode } from '../src/saves.js';
import { legacy } from '../src/game.js';
const deploy = (cls = 0) => new Game(operator(initial('test'), {
  cls,
  name: 'Iris',
  skin: 2,
  hair: 3
}));
test('all classes deploy with distinct stats and all abilities consume cooldowns', () => {
  for (const [cls, c] of classes.entries()) {
    for (let i = 0; i < 4; i++) {
      const g = deploy(cls),
        {
          p,
          v2: v
        } = g.s;
      assert.deepEqual([p.hp, p.shield, p.energy], c.slice(2, 5));
      g.spawn(1, 75, 0);
      g.aim = {
        x: 115,
        y: 0
      };
      assert.ok(cast(g, i), c[0] + i);
      assert.equal(cast(g, i), false);
      assert.ok(v.cool[i] > 0);
      assert.ok(improve(g, 'train', i));
      g.step(1 / 60, {});
      assert.ok(decode(JSON.stringify(g.s)));
    }
  }
});
test('hijacked machines fire through their own hitbox at rivals',()=>{
  const g=deploy(2);
  g.s.bots=[];
  g.spawn(0,50,0,{cd:0});
  g.spawn(1,150,0);
  const [hacked,other]=g.s.bots;
  assert.ok(cast(g,0));
  for(let n=0;n<15;n++)g.step(1/60,{});
  assert.equal(hacked.hp,hacked.max);
  assert.ok(other.hp<=other.max-39);
});
test('twenty weapon profiles, deterministic rolls, reload, wear, mine and execution', () => {
  assert.equal(guns.length, 20);
  const g = deploy(3),
    other = deploy(3),
    {
      v2: v,
      p
    } = g.s;
  for (let i = 0; i < 20; i++) {
    p.cd = 0;
    p.energy = 100;
    p.weapon = i;
    const a = gear(g.s, i);
    assert.deepEqual(a, gear(other.s, i));
    g.shots = [];
    g.attack();
    assert.ok(a.durability < 100);
    assert.equal(g.shots.length, i === 1 ? 0 : guns[i][3]);
    assert.ok(g.shots.every(b => Number.isFinite(b.n + b.vx + b.vy)));
    assert.equal(v.mastery[i], 1);
  }
  reload(g);
  g.player(1, {});
  assert.equal(v.ammo[2], 59);
  assert.equal(gear(g.s, 19).mag, guns[19][0]);
  g.spawn(1, 60, 0, {
    hp: 2
  });
  execute(g);
  assert.equal(g.s.bots.at(-1).hp, 0);
  assert.ok(mine(g));
  g.spawn(0, 40, 0);
  g.player(.1, {});
  assert.equal(v.mines.length, 0);
});
test('v1 migrates into a separate slot, v2 export/import retains cosmetics, invalid data rejected', () => {
  const map = new Map(),
    storage = {
      getItem: k => map.get(k),
      setItem: (k, v) => map.set(k, v)
    };
  const raw = JSON.stringify(initial('original'));
  map.set(legacy, raw);
  const db = slots(storage),
    s = db.load(-1);
  assert.equal(s.version, 2);
  assert.ok(db.save(new Game(s), db.next()));
  assert.equal(map.get(legacy), raw);
  assert.ok(db.save(deploy(5), db.next()));
  assert.equal(db.recent(), 1);
  assert.equal(db.list().length, 3);
  const data = decode(db.export(1));
  assert.deepEqual(data.v2.look, deploy(5).s.v2.look);
  assert.equal(decode('garbage'), null);
  data.v2.factions[0].allies = [99];
  assert.equal(decode(JSON.stringify(data)), null);
});
test('five chassis deliver, carry cargo, drive, fire and absorb lethal damage', () => {
  for (let i = 0; i < chassis.length; i++) {
    const g = deploy(),
      s = g.s;
    s.stock.fill(100);
    assert.ok(vehicle(g, 'order', i));
    assert.ok(vehicle(g, 'load', 0));
    assert.ok(vehicle(g, 'toggle'));
    const f = mount(s),
      x = f.x;
    for (let n = 0; n < 30; n++) g.step(1 / 60, {
      dx: 1,
      dy: 1,
      attack: true
    });
    assert.ok(f.x !== x || f.y !== 0);
    assert.equal(f.x, s.p.x);
    assert.ok(f.fuel < chassis[i][6] && f.cargo === 10);
    assert.ok(decode(JSON.stringify(s)));
    g.hurt(9999);
    assert.equal(s.v2.ride, -1);
    assert.equal(s.v2.fleet.length, 0);
    assert.ok(s.p.hp > 0);
  }
});
test('workshop uses broker stock and cannot duplicate goods on replay or overflow',()=>{
  const g=deploy(),{v2:v,p,stock}=g.s;
  stock[0]=120;
  assert.ok(exchange(g,'commission',0,-1,1));
  assert.equal(v.market.stock[1],16);
  assert.ok(!exchange(g,'commission',0,-1,1));
  assert.equal(p.med,4);
  assert.ok(exchange(g,'commission',1,-1,2));
  assert.equal(p.cell,3);
  p.med=7;
  const prior=JSON.stringify(g.s);
  assert.ok(!exchange(g,'commission',0,-1,3));
  assert.equal(JSON.stringify(g.s),prior);
});
test('merchant prices track scarcity, reject replay and conserve metal', () => {
  const g = deploy(),
    {
      v2: v,
      stock,
      p
    } = g.s,
    f = v.factions[1],
    sum = f.stock[0] + stock[0];
  const a = quote(g, 5, true, 1);
  f.stock[5] = 30;
  assert.ok(quote(g, 5, true, 1) < a);
  assert.ok(exchange(g, 'buy', 1, 1, 1));
  assert.ok(!exchange(g, 'buy', 1, 1, 1));
  assert.ok(exchange(g, 'sell', 1, 1, 2));
  assert.ok(exchange(g, 'purchase', 5, 1, 3));
  assert.ok(!exchange(g, 'purchase', 5, 1, 4));
  assert.ok(exchange(g, 'vend', 5, 1, 4));
  assert.equal(f.stock[0] + stock[0], sum);
  assert.ok(!p.weapons.includes(5));
  assert.equal(v.history.length, 4);
  assert.ok(!exchange(g, 'sell', -3, 1, 5));
});
test('faction territories evolve for 600 turns without invalid inventories, stations require activation', () => {
  const g = deploy(),
    v = g.s.v2;
  diplomacy(g, 0, 'aid');
  assert.ok(v.factions[0].rep >= 25);
  for (let n = 0; n < 600; n++) factionTurn(g);
  assert.ok(v.towns.every(t => t.owner >= 0));
  assert.ok(v.factions.every(f => f.tech > 1 && f.stock.every(n => n >= 0)));
  for (const o of v.stations) {
    Object.assign(g.s.p, {
      x: o.x,
      y: o.y
    });
    g.load();
    assert.equal(travel(g, o.id), false);
    g.interact();
  }
  assert.ok(travel(g, 0));
  assert.equal(g.s.p.y, -192);
});
test('all expeditions have reachable keys, danger telegraphs, boss phases and unique rewards', () => {
  for (const [id, z] of zones.entries()) {
    const g = deploy(),
      v = g.s.v2,
      {
        p
      } = g.s;
    for (const o of [v.gates[id]]) {
      p.x = o.x;
      p.y = o.y;
      g.load();
      g.interact();
    }
    assert.equal(v.route.keys.length, id + 2);
    for (const o of [...v.route.keys]) {
      assert.ok(!g.world.collision(o.x, o.y, 14));
      p.x = o.x;
      p.y = o.y;
      g.load();
      if (id === 2) for (const foe of g.s.bots) if (foe.sector === 2) g.hit(foe, 500);
      g.interact();
    }
    const e = g.s.bots.find(b => b.type === z[4]);
    tactics(g, e, 3);
    assert.ok(e.warn);
    tactics(g, e, 2);
    assert.ok(!e.warn);
    g.hit(e, e.max * .73);
    g.fight(.016);
    assert.equal(e.phase, 3);
    g.hit(e, 99999);
    assert.ok(v.cleared.includes(id));
    assert.ok(!v.route);
    assert.equal(p.weapons.length, 3);
  }
});
