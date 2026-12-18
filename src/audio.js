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
      this.sfx.gain.value = s.mute ? 0 : s.sfx / 100;
    }
  }
  tone(hz, end, duration, volume, wave = 'sine', bus = this.sfx, at = this.ctx.currentTime) {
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
    gain.connect(bus);
    osc.start(at);
    osc.stop(at + duration + .02);
  }
  tick(active) {
    if (!this.ctx || this.ctx.state !== 'running') return;
    const now = this.ctx.currentTime;
    if (now + .08 < this.next) return;
    this.next = Math.max(now, this.next);
    const i = this.beat++,
      root = [55, 41.203, 49, 36.71][(i >> 4) % 4],
      freq = root * [4, 6, 8, 12, 9, 8, 6, 8][i % 8];
    if (i % 4 === 0) this.tone(root * 2, root * 2, 1.8, .102, 'triangle', this.music, this.next);
    if (i % 2 === 0 || active) this.tone(freq, freq * .998, .62, i % 2 ? .024 : .061, 'sine', this.music, this.next);
    if (i % 4 === 0 && active) this.tone(130, 38, .26, .12, 'sine', this.music, this.next);
    this.next += active ? .177 : .245;
  }
  play(name) {
    if (!this.ctx || this.settings.mute) return;
    const bank = {
      ui: [750, 1320, .082, .07],
      gun: [240, 45, .14, .12, 'sawtooth'],
      boom: [138, 23, .46, .23, 'triangle'],
      slash: [600, 38, .19, .13, 'triangle'],
      hurt: [175, 50, .16, .09, 'square'],
      step: [90, 40, .07, .04, 'triangle'],
      pickup: [760, 1790, .19, .09],
      build: [260, 1020, .33, .1, 'triangle'],
      alert: [470, 245, .34, .065, 'square'],
      level: [380, 1430, .6, .125]
    };
    if (bank[name]) this.tone(...bank[name]);
  }
}
