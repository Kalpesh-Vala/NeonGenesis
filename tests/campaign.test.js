import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Game, initial } from '../src/game.js';
import { dist } from '../src/world.js';
import { operator } from '../src/operators.js';
import { decode } from '../src/saves.js';
for (const version of [1, 2]) {
  const createState = (...args) => version === 1 ? initial(...args) : operator(initial(...args));
  // No teleports, time skips, grants, invulnerability or direct damage.
  test('v' + version + ' full campaign on Commander with a rifle and three medkits', () => {
    const log = [],
      opened = [];
    const g = new Game(createState('test'), {
      notify: msg => log.push(msg),
      open: id => opened.push(id)
    });
    const {
        s
      } = g,
      {
        p
      } = s;
    function go(x, y) {
      for (let n = 0; n < 5000 && !g.dead; n++) {
        if (Math.hypot(p.x - x, p.y - y) < 6) return;
        const aim = s.bots.filter(e => dist(e, p) < 380 && g.world.clear(p, e)).sort((a, b) => dist(p, a) - dist(p, b))[0];
        if (aim && dist(p, aim) < 100 && p.emp <= 0 && p.energy > 35) g.ability('emp');
        if (p.hp < 65 && p.med) g.use('med');
        g.step(1 / 60, {
          dx: x - p.x,
          dy: y - p.y,
          attack: !!aim,
          aim,
          sprint: true
        });
      }
      assert.fail('Failed to reach ' + [x, y]);
    }
    for (const point of [[128, 0], [192, 128], [0, 192]]) {
      go(...point);
      g.interact();
    }
    go(0, 0);
    assert.equal(s.stage, 1);
    for (const plan of [[1, -128, -64], [2, -192, 64], [5, -64, -64], [6, -128, 128]]) assert.ok(g.build(...plan));
    assert.ok(g.research(0));
    assert.equal(s.stage, 4);
    go(2176, 0);
    g.interact();
    assert.equal(s.stage, 5);
    go(0, 0);
    go(0, -2496);
    g.interact();
    for (let i = 0; i < 2500 && !g.dead && !s.archon; i++) {
      const boss = s.bots.find(e => e.type === 5),
        a = i / 60 * 1.3;
      assert.ok(boss);
      if (i % 90 === 0 && p.energy > 32 && p.emp <= 0) g.ability('emp');
      if (p.hp < 65 && p.med) g.use('med');
      g.step(1 / 60, {
        dx: 155 * Math.cos(a) - p.x,
        dy: -2496 + 155 * Math.sin(a) - p.y,
        aim: boss,
        attack: true
      });
    }
    assert.ok(s.archon && s.stage === 6);
    for (const phase of [2, 3]) assert.ok(log.includes('ARCHON · Phase ' + phase));
    go(0, 0);
    go(-81, 0);
    g.interact();
    assert.ok(s.raid);
    for (let i = 0; i < 3600 && s.raid && !g.dead; i++) {
      const aim = s.bots.filter(e => g.world.clear(p, e)).sort((a, b) => dist(p, a) - dist(p, b))[0];
      if (p.emp <= 0 && p.energy > 32 && aim && dist(aim, p) < 160) g.ability('emp');
      g.step(1 / 60, {
        aim,
        attack: true
      });
    }
    assert.equal(s.metrics.defenses, 1);
    assert.ok(!g.dead);
    g.interact();
    assert.equal(s.won, true);
    assert.deepEqual(opened, ['rescue', 'victory']);
    const before = s.time;
    g.step(1 / 60, {});
    assert.ok(s.time > before);
  });
  test('v' + version + ' Explorer survival runs for ten simulated minutes against multiple raids', () => {
    const s = createState('test', 0, 'survival'),
      g = new Game(s),
      p = s.p;
    s.nextRaid = 64;
    for (let i = 0; i < 36100 && !s.won && !g.dead; i++) {
      const aim = s.bots.filter(e => dist(p, e) < 590 && g.world.clear(p, e)).sort((a, b) => dist(a, p) - dist(b, p))[0];
      if (p.emp <= 0 && p.energy > 32 && aim && dist(aim, p) < 160) g.ability('emp');
      if (p.hp < 65 && p.med) g.use('med');
      g.step(1 / 60, {
        aim,
        attack: !!aim
      });
    }
    assert.ok(s.won && s.time >= 600);
    assert.ok(s.raids >= 4);
    assert.ok(s.metrics.defenses >= 1);
    assert.ok(decode(JSON.stringify(s)));
  });
}
