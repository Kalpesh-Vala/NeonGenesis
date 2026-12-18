// Each note releases its oscillator, gain and filter after its envelope ends.
export class AudioEngine {
  constructor(settings) {
    this.settings = settings;
    this.beat = 0;
  }
  start() {
    if (!window.AudioContext) return;
    if (!this.ctx) {
      this.ctx = new AudioContext();
      const ctx = this.ctx;
      this.music = ctx.createGain();
      this.sfx = ctx.createGain();
      this.ui = ctx.createGain();
      this.ui.connect(ctx.destination);
      this.music.connect(ctx.destination);
      this.sfx.connect(ctx.destination);
      this.volume();
      const pad = ctx.createOscillator(),
        gain = ctx.createGain();
      pad.type = 'sine';
      pad.frequency.value = 55;
      gain.gain.value = .034;
      pad.connect(gain);
      gain.connect(this.music);
      pad.start();
      this.next = ctx.currentTime;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }
  volume() {
    const s = this.settings;
    if (this.ctx) {
      this.music.gain.value = s.mute ? 0 : s.music / 100;
      this.ui.gain.value = s.mute ? 0 : (s.ui ?? s.sfx) / 100;
      this.sfx.gain.value = s.mute ? 0 : s.sfx / 100;
    }
  }
  tone(hz, end, duration, volume, wave = 'sine', bus = this.sfx, at = this.ctx.currentTime, pan = 0) {
    const ctx = this.ctx,
      osc = ctx.createOscillator(),
      gain = ctx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(hz, at);
    osc.frequency.exponentialRampToValueAtTime(end, at + duration);
    gain.gain.setValueAtTime(.0001, at);
    gain.gain.linearRampToValueAtTime(volume, at + .008);
    gain.gain.exponentialRampToValueAtTime(.0001, at + duration);
    osc.connect(gain);
    if (pan && ctx.createStereoPanner) {
      const p = ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      gain.connect(p);
      p.connect(bus);
    } else gain.connect(bus);
    osc.start(at);
    osc.stop(at + duration + .02);
  }
  tick(active, g, online) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    if (now + .08 < this.next) return;
    this.next = Math.max(now, this.next);
    const s = g?.s,
      boss = g?.active?.some(o => o.type >= 5 && Math.hypot(o.x - s.p.x, o.y - s.p.y) < 900);
    const combat = online || boss || s?.raid || s && s.time - s.p.lastHit < 5 || g?.active?.some(o => o.alert > 0);
    const theme = boss ? [36.71, 38.89, 36.71, 32.7] : combat ? [49, 49, 46.25, 41.203] : g?.night ? [41.203, 61.74, 55, 51.91] : [55, 41.203, 49, 36.71];
    const i = this.beat++,
      root = theme[(i >> 4) % 4],
      freq = root * [4, 6, 8, 12, 9, 8, 6, 8][i % 8];
    if (i % 4 === 0) this.tone(root * 2, root * 2, 1.8, .102, 'triangle', this.music, this.next);
    if (i % 2 === 0 || active) this.tone(freq, freq * .998, .62, i % 2 ? .024 : .061, 'sine', this.music, this.next);
    if (i % 4 === 0 && active) this.tone(130, 38, .26, .12, 'sine', this.music, this.next);
    if (combat && i % 2 === 0) this.tone(root * 3, root, .19, boss ? .055 : .042, 'sawtooth', this.music, this.next);
    if (boss && i % 4 === 3) this.tone(330, 40, .15, .09, 'triangle', this.music, this.next);
    if (s && s.weather && i % 4 === 1) this.tone(1400, 44, .88, .018, 'triangle', this.sfx, this.next, Math.sin(i));
    this.next += boss ? .122 : combat ? .15 : active ? .177 : .245;
  }
  play(name, id = 0, pan = 0) {
    if (!this.ctx || this.settings.mute) return;
    const bank = {
      ui: [750, 1320, .082, .07],
      gun: [180 + id * 37, 35 + id * 6, .11 + id % 4 * .023, .115, ['sawtooth', 'square', 'triangle'][id % 3]],
      engine: [55 + id * 12, 40 + id * 10, .35, .035, 'sawtooth'],
      skill: [245, 1700, .44, .105, 'triangle'],
      talk: [490, 664, .22, .08, 'triangle'],
      boom: [138, 23, .46, .23, 'triangle'],
      slash: [600, 38, .19, .13, 'triangle'],
      hurt: [175, 50, .16, .09, 'square'],
      step: [90, 40, .07, .04, 'triangle'],
      pickup: [760, 1790, .19, .09],
      build: [260, 1020, .33, .1, 'triangle'],
      alert: [470, 245, .34, .065, 'square'],
      level: [380, 1430, .6, .125]
    };
    if (bank[name]) {
      const [hz, end, life, level, wave] = bank[name];
      this.tone(hz, end, life, level, wave, name === 'ui' ? this.ui : this.sfx, this.ctx.currentTime, pan);
    }
  }
}
