import { Arena, arenas, modes, movePilot, STEP, terrain } from './arena.js';
import { drawArena } from './render.js';
const $ = id => document.getElementById(id);
export const safe = str => String(str).replace(/[<>&"']/g, s => '&#' + s.charCodeAt(0) + ';');
const button = (id, t, style = '') => `<button class="btn ${style}" data-act="net:${id}">${t}</button>`;
const arenaConfig = () => document.querySelector('meta[name="arena-url"]');
const options = () => `<label class="row">Rules<select id="rules">${Object.entries(modes).map(([id, [name]]) => `<option value="${id}">${name}</option>`).join('')}</select></label>
<label class="row">Arena<select id="arenaMap">${arenas.map((n, k) => `<option value="${k}">${n}</option>`).join('')}</select></label>
<label class="row">Friendly fire<input id="friendly" type="checkbox"></label>`;
const config = () => ({
  mode: $('rules').value,
  map: Number($('arenaMap').value),
  friendly: $('friendly').checked
});
const get = (key, def = '') => {
  try {
    return window.localStorage.getItem(key) || def;
  } catch {
    return def;
  }
};
const set = (key, val) => {
  try {
    window.localStorage.setItem(key, val);
  } catch {}
};
const nameKey = 'ng.guest.name',
  recordKey = 'ng.practice';
function history(list) {
  return list.length ? list.map(o => `<div class="row detail"><span>${modes[o.mode]?.[0] || ''}</span><b>${safe(o.result)}</b>${+o.kills} K / ${+o.deaths} D</div>`).join('') : '<p>Finish a match to record your first result.</p>';
}
export class ArenaClient {
  constructor(view, settings, audio, notify, exit) {
    Object.assign(this, {
      view,
      settings,
      audio,
      notify,
      exit
    });
    this.active = false;
  }
  show(title, body) {
    $('hud').hidden = true;
    $('home').hidden = false;
    $('home').inert = true;
    $('overlay').hidden = false;
    $('overlay').innerHTML = `<div class="panel" role="dialog"><div class="title"><h2>${title}</h2>${button('exit', 'Exit')}</div><div class="content">${body}</div></div>`;
  }
  open() {
    this.active = true;
    this.retry = 0;
    this.received = 0;
    this.sent = 0;
    this.bytes = 0;
    this.traffic = performance.now();
    this.ping = 0;
    this.history = [];
    try {
      const saved = JSON.parse(get(recordKey, '[]'));
      if (Array.isArray(saved)) this.history = saved.filter(o => o && Object.hasOwn(modes, o.mode));
    } catch {}
    this.show('Arena network', `<div class="arenaGrid"><section><span class="label">01 / Offline practice</span><p>Practice the same rules against labeled AI. Cooperative defense is a solo challenge here.</p>${options()}
    <div class="actions">${button('practice', 'Launch practice', 'primary')}</div></section>
    <section><span class="label">02 / Online</span><p>Connect with a call sign. Use a separate browser profile for each guest.</p>
    <label class="row">Call sign<input id="call" maxlength="18" value="${safe(get(nameKey, 'Pilot'))}"></label>
    <div class="actions">${button('connect', 'Connect to server', 'primary')}</div>
    <p id="connection">${window.location.protocol === 'file:' ? 'Offline file · open the server URL to connect.' : arenaConfig()?.content === '' ? 'Online arena is awaiting server setup. Offline practice is available.' : 'Ready to connect to the arena server.'}</p></section></div>
    <hr><h3>Practice history</h3>${history(this.history.slice(0, 6))}`);
  }
  stop() {
    this.active = false;
    clearTimeout(this.retryTimer);
    clearTimeout(this.openTimer);
    this.send({
      type: 'leave'
    });
    this.socket?.close();
    this.socket = null;
    this.online = false;
    this.state = this.local = this.room = this.previous = this.predicted = null;
    this.fire = false;
    this.keys = null;
    this.exit();
  }
  send(msg) {
    if (this.socket?.readyState === 1) {
      const data = JSON.stringify(msg);
      this.sent += data.length;
      this.socket.send(data);
    }
  }
  connect() {
    if (!/^https?:$/.test(window.location.protocol)) {
      this.notify('Start npm run online and open the server URL');
      return;
    }
    if (arenaConfig()?.content === '') {
      this.notify('Online arena is awaiting server setup');
      return;
    }
    if (this.socket?.readyState < 2) return;
    if ($('call')) set(nameKey, $('call').value);
    const status = $('connection');
    if (status) status.textContent = 'Connecting…';
    const socket = this.socket = new WebSocket(arenaConfig()?.content || (window.location.protocol === 'https:' ? 'wss://' : 'ws://') + window.location.host + '/arena');
    this.openTimer = setTimeout(() => {
      if (socket.readyState === 0) socket.close();
    }, 5000);
    socket.onopen = () => this.send({
      type: 'hello',
      name: get(nameKey),
      token: get('ng.guest')
    });
    socket.onmessage = e => {
      if (this.socket !== socket) return;
      this.received += e.data.length;
      this.receive(JSON.parse(e.data));
    };
    socket.onclose = () => {
      if (!this.active || this.socket !== socket) return;
      clearTimeout(this.openTimer);
      if (this.online && this.retry++ < 8) {
        this.notify('Connection lost · Reconnecting ' + this.retry + '/8');
        this.retryTimer = setTimeout(() => this.connect(), Math.min(3000, this.retry * 500));
      } else {
        this.online = false;
        this.state = this.room = null;
        this.show('Connection unavailable', '<p>The arena server could not be reached. Check your connection and try again.</p>' + button('exit', 'Return to title'));
      }
    };
  }
  receive(m) {
    if (m.type === 'error') {
      this.notify(m.message);
      if (!this.online && $('connection')) $('connection').textContent = m.message;
      return;
    }
    if (m.type === 'welcome') {
      this.id = m.id;
      this.name = m.name;
      this.stats = m;
      this.retry = 0;
      this.online = true;
      this.seq = 0;
      this.pending = [];
      set('ng.guest', m.token);
      return;
    }
    if (m.type === 'pong') {
      this.ping = Math.round(performance.now() - m.stamp);
      return;
    }
    if (m.type === 'list') {
      this.state = this.room = this.previous = null;
      this.predicted = null;
      this.syncing = false;
      this.pending = [];
      const st = this.stats;
      this.show('Online / ' + safe(this.name), `<div class="arenaGrid"><section><h3>Create room</h3>${options()}
    <label class="row">Invite only<input type="checkbox" id="private"></label>
    <label class="row">Fill empty PvP slots with AI<input type="checkbox" id="fill"></label>
    <div class="actions">${button('create', 'Create', 'primary')}</div></section><section>
    <div class="bar"><h3>Public rooms</h3>${button('list', 'Refresh')}</div>
    ${m.rooms.map(r => `<div class="row"><span>${modes[r.mode][0]} / ${r.members.length} waiting</span>${button('join:' + r.code, 'Join ' + r.code)}</div>`).join('') || '<p>No open public rooms.</p>'}
    <label class="row">Invite code<input id="invite" maxlength="8"></label><div class="actions">${button('join', 'Join with code')}</div></section></div>
    <hr><h3>Server leaders · Your XP ${st.xp}</h3>
    ${st.leaders.map((p, j) => `<div class="row">${j + 1} · ${safe(p.name)} #${p.id.slice(0, 4)} <strong>${p.xp} XP</strong></div>`).join('') || '<p>Complete a match to earn server XP.</p>'}
    <h3>Match history</h3>${history(st.history)}`);
      return;
    }
    if (m.type === 'room') {
      const r = this.room = m.room,
        me = r.members.find(a => a.id === this.id);
      this.state = null;
      this.show(modes[r.mode][0] + ' / ' + r.code, `<span class="label">${arenas[r.map]} · ${r.private ? 'Private' : 'Public'} · ${r.fill ? 'AI fill enabled' : 'Humans only'} · Friendly fire ${r.friendly ? 'on' : 'off'}</span>
    <p>${modes[r.mode][2]}. Share invite code <b class="gold">${r.code}</b> with your squad. ${r.members.length}/${modes[r.mode][1]} slots occupied.</p>
    ${r.members.map(p => `<div class="row"><b>${safe(p.name)} ${p.id === r.owner ? '· HOST' : ''} ${p.id === this.id ? '· YOU' : ''}</b><span class="label">${p.offline ? 'Disconnected' : p.ready ? 'Ready' : 'Waiting'}</span></div>`).join('')}
    <div class="actions">${button('leave', 'Leave')}${button('ready', me.ready ? 'Unready' : 'Ready', 'primary')}${r.owner === this.id ? button('start', 'Launch match') : ''}</div>`);
      return;
    }
    if (m.type === 'frame') {
      if (this.state && m.data.tick < this.state.tick) return;
      if (!m.full && (!this.state || m.data.tick !== this.state.tick + 1)) {
        if (!this.syncing) this.send({
          type: 'sync'
        });
        this.syncing = true;
        return;
      }
      this.syncing = false;
      if (m.stats) this.stats = m.stats;
      this.frame(m.full ? m.data : {
        ...this.state,
        ...m.data
      });
    }
  }
  action(act) {
    const [, k, arg] = act.split(':');
    if (k === 'exit') {
      this.stop();
      return;
    }
    if (k === 'connect') {
      this.connect();
      return;
    }
    if (k === 'practice') {
      if (this.socket?.readyState < 2) {
        this.socket.close();
        this.socket = null;
        clearTimeout(this.openTimer);
      }
      this.id = 'local';
      this.local = new Arena({
        ...config(),
        seed: String(Date.now()),
        fill: true
      }, [{
        name: 'You',
        id: this.id
      }]);
      this.local.wait = 50;
      this.pending = [];
      this.seq = 0;
      this.frame(this.local.snapshot());
      return;
    }
    if (k === 'create') this.send({
      type: k,
      ...config(),
      private: $('private').checked,
      fill: $('fill').checked
    });else if (k === 'join') this.send({
      type: k,
      code: arg || $('invite').value.trim()
    });else if (k === 'ready') this.send({
      type: k,
      ready: !this.room.members.find(p => p.id === this.id).ready
    });else if (k === 'transfer') {
      const me = this.me,
        team = this.state.players.filter(p => p !== me);
      const to = arg === 'core' ? 'core' : team[Number(arg)]?.id;
      if (this.local) this.local.transfer(this.id, to, 5, me.trade + 1);else this.send({
        type: k,
        amount: 5,
        to,
        nonce: me.trade + 1
      });
    } else this.send({
      type: k
    });
  }
  frame(state) {
    const first = !this.state;
    this.previous = this.state;
    this.state = state;
    this.lastFrame = performance.now();
    const me = this.me = state.players.find(p => p.id === this.id);
    if (first) {
      this.walls = terrain(state.map);
      this.acc = 0;
      this.lastPing = 0;
      this.fire = false;
      $('home').hidden = $('overlay').hidden = true;
      $('hud').hidden = false;
      $('hud').inert = false;
      $('hud').innerHTML = `<div class="matchTop" id="matchTop"></div><div class="matchInfo" id="matchInfo"></div><div class="matchKeys" id="matchKeys"></div><div class="matchLeave">${button('exit', 'Leave')}</div>
    <div class="matchTrade">${state.mode === 'coop' ? button('transfer:core', 'Deposit 5 metal') + state.players.filter(p => p !== me).map((p, j) => button('transfer:' + j, 'Give 5 · ' + safe(p.name))).join('') : ''}</div>`;
    }
    if (state.result) {
      if (this.previous?.result) return;
      if (this.local) {
        this.history.unshift({
          result: state.result,
          mode: state.mode,
          kills: me.kills,
          deaths: me.deaths
        });
        set(recordKey, JSON.stringify(this.history.slice(0, 25)));
      }
      this.show('Match report', `<h2 class="cyan">${safe(state.result)}</h2><p>${modes[state.mode][0]} · ${this.local ? 'Practice' : 'Online'} · ${state.mode === 'coop' ? state.wave + ' waves' : state.score.join(' / ')}</p>
    ${[...state.players].sort((a, b) => b.kills - a.kills).map(p => `<div class="row"><b>${safe(p.name)}</b><span>${p.kills} K / ${p.deaths} D</span></div>`).join('')}<div class="actions">${button('exit', 'Title')}${this.local ? '' : button('leave', 'Room browser', 'primary')}</div>`);
      return;
    }
    this.pending = state.wait ? [] : this.pending.filter(i => i.seq > me.seq);
    this.predicted = {
      ...me
    };
    if (me.hp > 0 && !state.wait) for (const i of this.pending) movePilot(this.predicted, i, this.walls);
    if (this.previous && this.previous.players.find(p => p.id === me.id)?.hp > me.hp) this.audio.play('hurt');
    const coop = state.mode === 'coop';
    $('matchTop').textContent = modes[state.mode][0] + '  /  ' + (coop ? 'Wave ' + state.wave + '/5 · Core ' + state.core + ' · ' + state.stock + ' metal' : state.mode === 'royale' ? state.players.filter(p => p.hp > 0).length + ' alive' : state.score.join(' : ')) + '   ·   ' + Math.max(0, state.remaining) + 's';
    $('matchKeys').textContent = state.wait ? 'Round ' + state.round + ' in ' + Math.ceil(state.wait / 25) : !me.hp ? coop ? 'Down · Ally must hold E nearby' : 'Spectating · ' + (state.mode === 'team' ? 'Respawn ' + Math.ceil(me.respawn) : 'Eliminated') : coop ? 'B Place turret (20) · Hold E revive / repair · Pack ' + me.metal + '   ' + state.lastTrade : 'WASD Move  ·  Hold fire to shoot  ·  ' + me.kills + ' eliminations';
  }
  update(dt, keys, mouse, fps) {
    if (!this.state || this.state.result) return;
    const s = this.state,
      now = performance.now(),
      axis = (a, b) => +keys.has(a) - keys.has(b);
    const focus = this.me.hp ? this.predicted : s.players.find(p => p.hp) || this.me;
    const camera = drawArena(this.view, s, this.previous, this.predicted, focus, this.walls, mouse, clampFraction((now - this.lastFrame) / 40));
    this.acc += dt;
    while (this.acc >= STEP) {
      this.acc -= STEP;
      const msg = {
        type: 'input',
        seq: ++this.seq,
        dx: axis('KeyD', 'KeyA'),
        dy: axis('KeyS', 'KeyW'),
        a: camera,
        fire: this.fire,
        action: keys.has('KeyE'),
        build: keys.has('KeyB')
      };
      if (this.local) {
        this.local.accept(this.id, msg);
        this.local.step();
        this.frame(this.local.snapshot());
        if (this.state.result) return;
      } else if (this.socket?.readyState === 1) {
        this.send(msg);
        if (!s.wait) this.pending.push(msg);
        if (this.pending.length > 15) this.pending.shift();
        if (this.me.hp && !s.wait) movePilot(this.predicted, msg, this.walls);
      }
      if (this.fire && this.me.hp && !s.wait && now - (this.lastShot || 0) > 180) {
        this.audio.play('gun');
        this.lastShot = now;
      }
    }
    if (!this.local && now - this.lastPing > 1400) {
      this.send({
        type: 'ping',
        stamp: now
      });
      this.lastPing = now;
    }
    if (now - this.traffic >= 1000) {
      this.rate = (this.received + this.sent) / (now - this.traffic);
      this.traffic = now;
      this.received = this.sent = 0;
    }
    $('matchInfo').textContent = (this.local ? 'PRACTICE' : this.socket?.readyState === 1 ? this.ping + ' ms' : 'Reconnecting') + '   /   ' + Math.ceil(this.me.hp) + ' HP' + (this.settings.debug ? ' · ' + Math.round(fps) + ' FPS · ' + (dt * 1000).toFixed(1) + ' ms · 25 Hz · ' + (this.rate || 0).toFixed(1) + ' KB/s · ' + s.players.filter(p => !p.ai).length + ' humans · ' + (s.foes.length + s.players.length + s.shots.length) + ' entities' : '');
  }
}
const clampFraction = n => Math.max(0, Math.min(1, n));
