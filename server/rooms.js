import { randomBytes, randomUUID } from 'node:crypto';
import { Arena, modes, arenas, HZ, neutral } from '../src/arena.js';
import { Profiles } from './profiles.js';
const send = (c, msg) => {
  if (c?.socket.readyState === 1) c.socket.send(JSON.stringify(msg));
};
const error = (c, message) => send(c, {
  type: 'error',
  message
});
export class Rooms {
  constructor(db = ':memory:') {
    this.db = new Profiles(db);
    this.rooms = new Map();
    this.clients = new Map();
    this.ticks = 0;
  }
  connect(socket) {
    const c = {
      socket,
      limit: 72,
      stamp: Date.now(),
      last: 0
    };
    socket.on('error', () => socket.terminate());
    socket.on('close', () => {
      if (this.clients.get(c.id) !== c) return;
      this.clients.delete(c.id);
      if (c.member) {
        c.member.off = this.ticks + 30 * HZ;
        const p = c.room.match?.players.find(p => p.id === c.id);
        if (p) p.input = {
          ...neutral(),
          seq: p.input.seq
        };
        this.lobby(c.room);
      }
    });
    socket.on('message', (bytes, binary) => {
      const now = Date.now();
      c.limit = Math.min(72, c.limit + (now - c.stamp) * .045) - 1;
      c.stamp = now;
      if (c.limit < 0 || bytes.length > 2048 || binary) {
        socket.close(1008, 'Rate or payload limit');
        return;
      }
      let m;
      try {
        m = JSON.parse(bytes.toString());
      } catch {
        return error(c, 'Invalid JSON');
      }
      if (!m || Array.isArray(m) || typeof m.type !== 'string') return error(c, 'Malformed request');
      try {
        this.receive(c, m);
      } catch (e) {
        console.error(e.message);
        error(c, 'Request failed');
      }
    });
    return c;
  }
  list(c) {
    send(c, {
      type: 'list',
      rooms: [...this.rooms.values()].filter(r => !r.private && !r.match && r.members.length < modes[r.mode][1]).map(r => this.describe(r))
    });
  }
  describe(r) {
    return {
      code: r.code,
      mode: r.mode,
      map: r.map,
      owner: r.owner,
      fill: r.fill,
      friendly: r.friendly,
      private: r.private,
      members: r.members.map(({
        id,
        name,
        ready,
        off
      }) => ({
        id,
        name,
        ready,
        offline: !!off
      }))
    };
  }
  lobby(r) {
    if (!r.match) for (const m of r.members) send(this.clients.get(m.id), {
      type: 'room',
      room: this.describe(r)
    });
  }
  attach(c, r, member) {
    c.room = r;
    c.member = member;
    c.prev = null;
    c.last = this.ticks;
    member.off = 0;
    if (r.match) {
      const p = r.match.players.find(p => p.id === c.id);
      if (p) {
        p.input = neutral();
        p.seq = 0;
      }
      this.snapshot(c, true);
    } else this.lobby(r);
  }
  leave(c) {
    const r = c.room;
    if (!r) return;
    r.members = r.members.filter(m => m.id !== c.id);
    if (!r.members.length) this.rooms.delete(r.code);else {
      if (r.owner === c.id) r.owner = r.members[0].id;
      const p = r.match?.players.find(p => p.id === c.id);
      if (p && !r.match.result) {
        p.hp = 0;
        p.input = neutral();
        p.respawn = Infinity;
        p.left = true;
        if (r.mode === 'duel') r.match.result = r.match.players.find(q => q !== p).name + ' wins by forfeit';
      }
      this.lobby(r);
    }
    c.room = null;
    c.member = null;
    c.prev = null;
  }
  receive(c, m) {
    if (!c.id) {
      if (m.type !== 'hello') return error(c, 'Identify first');
      const guest = this.db.guest(m.token, m.name);
      if (this.clients.has(guest.id)) return error(c, 'Guest already connected in another tab');
      Object.assign(c, guest);
      this.clients.set(c.id, c);
      send(c, {
        type: 'welcome',
        ...guest,
        ...this.db.stats(c.id)
      });
      for (const r of this.rooms.values()) {
        const member = r.members.find(p => p.id === c.id);
        if (member) return this.attach(c, r, member);
      }
      return this.list(c);
    }
    if (this.clients.get(c.id) !== c) return;
    if (m.type === 'ping') return send(c, {
      type: 'pong',
      stamp: Number(m.stamp)
    });
    if (m.type === 'leave') {
      this.leave(c);
      return this.list(c);
    }
    if (m.type === 'list' && !c.room) return this.list(c);
    if (!c.room) {
      let room;
      if (m.type === 'create') {
        if (this.rooms.size >= 100 || typeof m.mode !== 'string' || !Object.hasOwn(modes, m.mode) || !Number.isInteger(m.map) || !arenas[m.map]) return error(c, 'Invalid mode, arena or room limit');
        let code;
        do {
          code = randomBytes(4).toString('hex').toUpperCase();
        } while (this.rooms.has(code));
        room = {
          code,
          owner: c.id,
          private: m.private === true,
          fill: m.fill === true,
          friendly: m.friendly === true,
          mode: m.mode,
          map: m.map,
          members: []
        };
        this.rooms.set(code, room);
      } else if (m.type === 'join' && typeof m.code === 'string') room = this.rooms.get(m.code.toUpperCase());
      if (!room || room.match || room.members.length >= modes[room.mode][1]) return error(c, 'Room unavailable or already playing');
      const member = {
        id: c.id,
        name: c.name,
        ready: false,
        off: 0
      };
      room.members.push(member);
      return this.attach(c, room, member);
    }
    const r = c.room;
    if (!r.match) {
      if (m.type === 'ready') {
        c.member.ready = m.ready === true;
        return this.lobby(r);
      }
      if (m.type !== 'start' || c.id !== r.owner) return error(c, 'Only the host can launch');
      const min = r.fill || r.mode === 'coop' ? 1 : r.mode === 'royale' ? 2 : modes[r.mode][1];
      if (r.members.length < min || !r.members.every(p => p.ready && !p.off)) return error(c, 'Need ' + min + ' players and everyone ready');
      r.id = randomUUID();
      r.match = new Arena({
        ...r,
        seed: r.id
      }, r.members);
      r.match.wait = HZ * 3;
      for (const member of r.members) this.snapshot(this.clients.get(member.id), true);
      return;
    }
    if (m.type === 'sync') return this.snapshot(c, true);
    if (m.type === 'input') {
      if (r.match.accept(c.id, m)) c.last = this.ticks;
      return;
    }
    if (m.type === 'transfer' && r.match.transfer(c.id, m.to, m.amount, m.nonce)) return;
    error(c, 'Invalid action or transfer');
  }
  snapshot(c, full = false) {
    if (!c || c.socket.readyState !== 1) return;
    if (c.socket.bufferedAmount > 131072) {
      c.prev = null;
      return;
    }
    const r = c.room,
      state = r.match.snapshot(c.id);
    const data = {},
      prev = c.prev || {};
    full = full || !c.prev || state.tick % HZ === 0;
    for (const [key, v] of Object.entries(state)) {
      const raw = JSON.stringify(v);
      if (full || prev[key] !== raw) data[key] = v;
      prev[key] = raw;
    }
    c.prev = prev;
    let stats;
    if (state.result) try {
      stats = this.db.stats(c.id);
    } catch {
      error(c, 'Server stats unavailable');
    }
    send(c, {
      type: 'frame',
      full,
      data,
      stats
    });
  }
  step() {
    this.ticks++;
    for (const r of this.rooms.values()) {
      for (const m of [...r.members]) if (m.off && m.off <= this.ticks) this.leave({
        id: m.id,
        room: r
      });
      if (!r.match || r.finished) continue;
      for (const p of r.match.players) {
        const client = this.clients.get(p.id);
        if (!p.ai && (!client || this.ticks - client.last > 10)) p.input = {
          ...neutral(),
          seq: p.input.seq
        };
      }
      r.match.step();
      if (r.match.result) {
        try {
          this.db.finish(r.id, r.match);
        } catch (e) {
          console.error('Match persistence failed', e.message);
          for (const m of r.members) error(this.clients.get(m.id), 'Result confirmed but server progress could not be saved');
        }
        r.finished = true;
      }
      for (const m of r.members) this.snapshot(this.clients.get(m.id), r.finished);
    }
  }
}
