import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { readFileSync } from 'node:fs';
import { Window } from 'happy-dom';
import { duplexPair } from 'node:stream';
import { setImmediate as flush } from 'node:timers/promises';
import assert from 'node:assert/strict';
import WebSocket from 'ws';
import { Rooms } from '../server/rooms.js';

// Drive two complete, isolated copies of the shipped JS. Replace browser sockets
// with ws streams and the canvas backend with a numeric argument validator.
function page(host) {
  const w = new Window({
    url: 'http://localhost:3002/',
    settings: {
      disableJavaScriptFileLoading: true,
      disableCSSFileLoading: true
    }
  });
  const d = w.document;
  d.body.innerHTML = readFileSync('index.html', 'utf8').split('<body>')[1].split('<script')[0];
  let frame,
    t = 0,
    client,
    drop = false;
  const queue = [];
  function Socket() {
    const [a, b] = duplexPair(),
      opts = {
        autoPong: true,
        closeTimeout: 50,
        maxPayload: 65536,
        allowSynchronousEvents: true
      };
    const server = new WebSocket(null, [], opts);
    const ws = new WebSocket(null, [], opts);
    ws._isServer = false;
    server.setSocket(a, Buffer.alloc(0), opts);
    ws.setSocket(b, Buffer.alloc(0), opts);
    host.connect(server);
    client = ws;
    const socket = {
      get readyState() {
        return ws.readyState;
      },
      send: raw => ws.send(raw),
      close: () => ws.close()
    };
    ws.on('message', raw => {
      const data = raw.toString();
      if (drop && JSON.parse(data).type === 'frame') {
        drop = false;
        return;
      }
      queue.push(() => socket.onmessage({
        data
      }));
    });
    ws.on('close', () => socket.onclose());
    queueMicrotask(() => socket.onopen());
    return socket;
  }
  const ctx = new Proxy({
    globalAlpha: 1,
    createRadialGradient: () => ({
      addColorStop() {}
    })
  }, {
    get: (obj, key) => obj[key] ?? ((...args) => assert.ok(!args.some(n => typeof n === 'number' && !Number.isFinite(n)), String(key)))
  });
  w.HTMLCanvasElement.prototype.getContext = () => ctx;
  runInNewContext(readFileSync('game.js', 'utf8'), {
    document: d,
    window: w,
    requestAnimationFrame: f => frame = f,
    WebSocket: Socket,
    performance: {
      now: () => t
    },
    clearTimeout,
    setTimeout: w.setTimeout.bind(w)
  });
  const click = act => {
    const btn = d.querySelector('button[data-act="' + act + '"]');
    assert.ok(btn && !btn.disabled, 'button ' + act);
    btn.click();
  };
  return {
    w,
    d,
    click,
    send: () => frame(t += 40),
    drop: () => drop = true,
    deliver: () => {
      while (queue.length) queue.shift()();
    },
    close: async () => {
      client?.terminate();
      await w.happyDOM.abort();
      w.close();
    }
  };
}
test('packaged clients host, join, move, resync after a dropped frame and finish a duel with delayed snapshots', async () => {
  const host = new Rooms(),
    a = page(host),
    b = page(host);
  const clients = [a, b];
  const deliver = async () => {
    await flush();
    for (const c of clients) c.deliver();
  };
  try {
    for (const [j, c] of clients.entries()) {
      c.click('arena');
      c.d.getElementById('call').value = ['P1', 'P2'][j];
      c.click('net:connect');
    }
    await deliver();
    assert.equal(host.clients.size, 2);
    a.click('net:create');
    await deliver();
    const room = [...host.rooms.values()][0];
    b.d.getElementById('invite').value = room.code;
    b.click('net:join');
    await deliver();
    for (const c of clients) c.click('net:ready');
    await deliver();
    a.click('net:start');
    await deliver();
    a.w.dispatchEvent(new a.w.KeyboardEvent('keydown', {
      code: 'KeyD'
    }));
    for (let n = 0; n < 105; n++) {
      host.step();
      await flush();
      if (n === 88) b.drop();
      if (n % 3 === 0) await deliver();
    }
    await deliver();
    for (let n = 0; n < 5; n++) {
      a.send();
      b.send();
      await flush();
      host.step();
      await deliver();
    }
    assert.ok(room.match.players[0].x > -655);
    assert.ok(b.d.getElementById('matchTop').textContent.includes('Duel'));
    a.w.dispatchEvent(new a.w.KeyboardEvent('keyup', {
      code: 'KeyD'
    }));
    a.d.getElementById('world').dispatchEvent(new a.w.PointerEvent('pointerdown', {
      button: 0,
      clientX: 870,
      clientY: a.w.innerHeight / 2
    }));
    for (let n = 0; n < 360 && !room.finished; n++) {
      if (n % 6 === 0) {
        a.send();
        b.send();
        await flush();
      }
      host.step();
      if (n % 3 === 0) await deliver();
    }
    await deliver();
    assert.ok(room.finished);
    for (const c of clients) assert.match(c.d.getElementById('overlay').textContent, /P1 wins/);
  } finally {
    for (const c of clients) {
      c.click('net:exit');
      await c.close();
    }
    host.db.db.close();
  }
});
