import { test } from 'node:test';
import assert from 'node:assert/strict';
import { duplexPair } from 'node:stream';
import { setImmediate as flush } from 'node:timers/promises';
import WebSocket from 'ws';
import { Rooms } from '../server/rooms.js';
import { Arena, neutral } from '../src/arena.js';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Profiles } from '../server/profiles.js';
import { staticServer } from '../server/static.js';
test('server guests, match history and XP survive SQLite close and reopen', () => {
  const dir = mkdtempSync(join(tmpdir(), 'neon-db-')),
    file = join(dir, 'profiles.sqlite');
  const db = new Profiles(file);
  try {
    const guest = db.guest(null, 'Nova'),
      match = new Arena({
        mode: 'duel',
        fill: true
      }, [guest]);
    match.result = 'Nova wins';
    db.finish('one', match);
    db.db.close();
    const next = new Profiles(file);
    try {
      assert.equal(next.guest(guest.token, 'other').id, guest.id);
      assert.equal(next.stats(guest.id).history.length, 1);
      assert.equal(next.stats(guest.id).xp, 25);
      assert.equal(next.stats(guest.id).leaders.length, 1);
    } finally {
      next.db.close();
    }
  } finally {
    rmSync(dir, {
      recursive: true,
      force: true
    });
  }
});
test('HTTP handler serves the game and keeps profile data private', async () => {
  const http = staticServer();
  for (const [url, status] of [['/', 200], ['/game.js', 200], ['/assets/frontier.png', 200], ['/style.css', 200], ['/profiles.sqlite', 404], ['/server/rooms.js', 404]]) {
    const res = {
      writeHead(code) {
        this.status = code;
      },
      end(data) {
        this.data = data;
      }
    };
    await http.listeners('request')[0]({
      url
    }, res);
    assert.equal(res.status, status);
    assert.ok(res.data.length);
  }
});
// Exercise real masked client frames, server parsing and bidirectional snapshots
// on independent byte streams. The HTTP upgrade needs a network-enabled host.
async function connect(rooms, name, token) {
  const [a, b] = duplexPair(),
    options = {
      autoPong: true,
      closeTimeout: 50,
      maxPayload: 65536,
      allowSynchronousEvents: true
    };
  const server = new WebSocket(null, [], options),
    client = new WebSocket(null, [], options);
  client._isServer = false;
  server.setSocket(a, Buffer.alloc(0), options);
  client.setSocket(b, Buffer.alloc(0), options);
  const c = rooms.connect(server);
  const log = [];
  client.on('message', raw => log.push(JSON.parse(raw)));
  const send = async msg => {
    client.send(typeof msg === 'string' ? msg : JSON.stringify(msg));
    await flush();
  };
  await send({
    type: 'hello',
    name,
    token
  });
  return {
    log,
    c,
    send,
    client,
    server
  };
}
test('rate limiter closes flooding clients and idle disconnects release seats', async () => {
  const host = new Rooms(),
    a = await connect(host, 'A');
  await a.send({
    type: 'create',
    mode: 'team',
    map: 1
  });
  for (let i = 0; i < 110; i++) if (a.client.readyState === 1) a.client.send('{"type":"ping","stamp":0}');
  await flush();
  await flush();
  assert.notEqual(a.server.readyState, 1);
  a.server.terminate();
  await flush();
  for (let j = 0; j < 751; j++) host.step();
  assert.equal(host.rooms.size, 0);
  host.db.db.close();
});
test('royale countdown keeps one loot set and duel draws terminate after three rounds', () => {
  const a = new Arena({
    mode: 'royale',
    fill: true
  }, [{
    id: 'p'
  }]);
  a.wait = 1;
  a.step();
  assert.equal(a.loot.length, 28);
  const d = new Arena({
    mode: 'duel'
  }, [{
    id: 'a'
  }, {
    id: 'b'
  }]);
  for (let i = 0; i < 3; i++) {
    d.wait = 0;
    d.remaining = 0;
    d.step();
  }
  assert.equal(d.result, 'Draw');
});
test('co-op machines navigate around cover to reach an undefended core', () => {
  for (let map = 0; map < 3; map++) {
    const a = new Arena({
      mode: 'coop',
      map
    }, [{
      id: 'p'
    }]);
    Object.assign(a.players[0], {
      x: -725,
      y: -405
    });
    a.foes.push({
      id: 'guard',
      x: 650,
      y: 470,
      hp: 90,
      cd: 1
    });
    for (let i = 0; i < 480; i++) {
      a.invasion();
      for (const w of a.walls) assert.ok(Math.abs(w.x - a.foes[0].x) > w.w / 2 || Math.abs(w.y - a.foes[0].y) > w.h / 2);
    }
    assert.ok(a.core < 500);
  }
});
const input = (seq, dx = 0, fire = false) => ({
  ...neutral(),
  type: 'input',
  seq,
  dx,
  fire
});
test('two WebSocket streams discover, join, ready, sync, reject invalid input, reconnect and score', async () => {
  const host = new Rooms(),
    a = await connect(host, 'Nova'),
    b = await connect(host, 'Kai');
  await a.send('{');
  assert.equal(a.log.at(-1).type, 'error');
  await a.send({
    type: 'create',
    mode: 'duel',
    map: 0
  });
  const r = a.c.room;
  await b.send({
    type: 'list'
  });
  assert.equal(b.log.at(-1).rooms[0].code, r.code);
  await b.send({
    type: 'join',
    code: r.code
  });
  await a.send({
    type: 'start'
  });
  assert.ok(!r.match);
  await a.send({
    type: 'ready',
    ready: true
  });
  await b.send({
    type: 'ready',
    ready: true
  });
  await b.send({
    type: 'start'
  });
  assert.ok(!r.match);
  await a.send({
    type: 'start'
  });
  for (let i = 0; i < 75; i++) host.step();
  await flush();
  const [p, q] = r.match.players;
  await a.send({
    ...input(1, 40),
    x: 900,
    damage: 9999
  });
  host.step();
  assert.equal(p.x, -655);
  assert.equal(q.hp, 120);
  await a.send({
    ...input(2, 1),
    hp: 9999,
    x: 400,
    metal: 3000,
    damage: 9999
  });
  for (let i = 0; i < 15; i++) host.step();
  await flush();
  assert.ok(p.x > -655 && p.x < -550);
  assert.equal(p.hp, 120);
  assert.equal(p.metal, 15);
  assert.ok(b.log.some(m => m.data?.players?.[0].x > -655));
  await a.send(input(1, -1));
  const paused = p.x;
  host.step();
  assert.equal(p.x, paused);
  const token = b.c.token;
  b.server.terminate();
  await flush();
  assert.ok(!host.clients.has(q.id));
  const resumed = await connect(host, 'impostor', token);
  assert.equal(resumed.c.id, q.id);
  assert.equal(resumed.log.at(-1).full, true);
  for (let i = 0; i < 350 && !r.finished; i++) {
    if (i % 9 === 0) await a.send({
      ...input(i + 3, 0, true),
      damage: 9999
    });
    host.step();
    if (i === 50) assert.equal(q.hp, 102);
  }
  await flush();
  assert.deepEqual(r.match.score, [2, 0]);
  assert.equal(r.match.result, 'Nova wins');
  assert.equal(resumed.log.at(-1).data.result, 'Nova wins');
  host.db.finish(r.id, r.match);
  assert.equal(host.db.stats(p.id).history.length, 1);
  assert.equal(host.db.stats(p.id).xp, 45);
  host.db.db.close();
});
test('private lobby and transaction replay protection', async () => {
  const host = new Rooms(),
    a = await connect(host, 'M'),
    b = await connect(host, 'N');
  await a.send({
    type: 'create',
    mode: 'coop',
    map: 2,
    private: true
  });
  await b.send({
    type: 'list'
  });
  assert.equal(b.log.at(-1).rooms.length, 0);
  await b.send({
    type: 'join',
    code: a.c.room.code
  });
  for (const user of [a, b]) await user.send({
    type: 'ready',
    ready: true
  });
  await a.send({
    type: 'start'
  });
  for (const amount of [-8, 98, 3.5, 5, 5]) await a.send({
    type: 'transfer',
    amount,
    to: b.c.id,
    nonce: 1
  });
  assert.deepEqual(a.c.room.match.players.map(p => p.metal), [10, 20]);
  host.db.db.close();
});
test('cooperative structures, revival, shared objective and boss scaling', () => {
  const a = new Arena({
      mode: 'coop'
    }, [{
      id: 'a'
    }, {
      id: 'b'
    }]),
    [p, q] = a.players;
  a.damage(q, 200);
  a.accept('a', {
    ...input(1),
    a: Math.PI,
    action: true,
    build: true
  });
  for (let i = 0; i < 40; i++) a.step();
  assert.equal(a.towers.length, 1);
  assert.ok(q.hp > 0);
  for (let i = 0; i < 6 && !a.result; i++) {
    for (let j = 0; j < 140 && !a.foes.length; j++) a.step();
    if (a.wave === 5 && a.foes.length) assert.ok(a.foes.some(f => f.boss && f.hp === 1000));
    for (const f of a.foes) a.shoot({
      ...p,
      x: f.x - 24.6,
      y: f.y
    }, 0, 1200);
    a.step();
  }
  assert.equal(a.result, 'Haven secured');
  assert.ok(p.kills > 0);
});
test('balanced practice teams, respawn, timed score and last survivor', () => {
  const team = new Arena({
    mode: 'team',
    fill: true
  }, [{
    id: 'a',
    name: 'P'
  }]);
  assert.equal(team.players.filter(p => p.ai).length, 5);
  assert.deepEqual(team.players.map(p => p.team), [0, 1, 0, 1, 0, 1]);
  team.damage(team.players[1], 150, 'a');
  for (let j = 0; j < 77; j++) team.step();
  assert.ok(team.players[1].hp > 0);
  team.remaining = .01;
  team.step();
  assert.ok(team.result);
  const br = new Arena({
    mode: 'royale',
    fill: true
  }, [{
    id: 'a',
    name: 'P'
  }]);
  assert.equal(br.players.length, 8);
  assert.ok(br.loot.length > 0);
  for (const p of br.players.slice(1)) br.damage(p, 140, 'a');
  br.step();
  assert.equal(br.result, 'P wins');
});
