import { appearance, buff, guns } from './operators.js';
import { markers, houses, hazards } from './frontier.js';
import { paints, mount } from './vehicles.js';
import { weapons } from './data.js';
export function sprites({
  path,
  rect,
  ring,
  plate,
  text,
  glow,
  local,
  ink
}) {
  const steel = '#466181',
    edge = '#9eb7c9';
  const signs = {
    station: '↔',
    town: '$',
    gate: '▼',
    echo: '≡',
    key: '✦'
  };
  function pilot(c, s) {
    const {
        v2: v,
        p,
        time
      } = s,
      a = v.look,
      w = p.weapon;
    const tint = appearance.theme[a.theme],
      eye = appearance.eyes[a.eyes],
      shell = ['#203550', '#566683', '#c3e2ef'][a.outfit];
    const stride = p.motion ? Math.sin(p.walk) * (3 + p.motion * 2) : 0,
      recoil = Math.max(0, 1 - (weapons[w][2] - p.cd) * 10);
    const suit = [1, 1.15, .92][a.body] * (a.cls === 0 ? 1.12 : 1);
    if (buff(s, 'haste') || p.dodge > 0) for (let k = 1; k < 4; k++) {
      ring(p.x - (p.dx || Math.cos(p.heading || 0)) * k * 14, p.y - (p.dy || Math.sin(p.heading || 0)) * k * 14, 18 - k * 3, tint + '33');
    }
    local(p.x, p.y, p.heading || 0);
    if (buff(s, 'cloak')) c.globalAlpha = .42;
    for (const d of [-1, 1]) {
      plate(d * stride - 3, d * 9, 22, 10, 3, '#12213a', ink, 2);
      plate(d * stride + 2, d * 9, 12, 9, 3, steel, ink, 1.5);
      rect(d * stride + 3, d * 9 - 4, 2, 7, tint);
    }
    c.restore();
    local(p.x, p.y - 1, p.angle + (p.dodge ? Math.PI * p.dodge * 9 : 0));
    if (buff(s, 'cloak')) c.globalAlpha = .6;
    c.scale(suit, suit * (1 + .022 * Math.sin(time * 3)));
    if (a.accessory === 0 || a.cls === 1) {
      const t = 3 * Math.sin(time * 5) + stride * .35;
      path([-2, -12, -20, -9, -38 + t, 2 + t, -28, 2 + t, -36, 11 + t, -12, 8], a.cls === 1 ? '#9345ae' : tint, ink, 1.8);
      path([-14, -3, -31, 4 + t], null, '#ffffffa6', 1.5);
    }
    if (a.accessory === 2) ring(0, 0, 24, null, tint, 1.2, time, time + 5);
    if (a.cls === 3) plate(-7, -15, 28, 6, 2, edge, ink);
    if (a.cls === 4) {
      rect(-19, -5, 5, 10, '#f5ffff');
      rect(-22, -2, 11, 4, '#fff');
    }
    plate(-2, 0, 28, 33, 8, shell, ink, 2);
    for (const d of [-1, 1]) {
      plate(-2, d * 14, 16 + a.armor * 3, 10, 3, shell, ink, 2);
      rect(-6, d * 14 - 3, 7 + p.armor, 2, tint);
      if (a.cls === 5) path([-4, d * 12, -19, d * 23, -5, d * 18], steel, tint, 1);
      if (a.cls === 2) ring(-10, d * 14, 4, tint, ink);
      if (a.cls === 0) rect(-11, d * 14 - 3, 2, 6, edge);
    }
    if (buff(s, 'guard') || a.cls === 0 && p.shield > 0) ring(0, 0, 29, null, tint, buff(s, 'guard') ? 4 : 1, -1.16, 1.16);
    local(13 - recoil * 4, 8, v.reload > 0 ? -.4 - Math.sin(v.reload * 3) : w === 1 ? 1 - recoil * 2.8 : 0);
    if (w === 1) {
      path([0, -3, 37, -3, 47, 0, 35, 3, 0, 3], eye, '#f3feff');
      plate(5, 0, 5, 16, 2, steel, ink);
    } else {
      const n = 14 + guns[w][2] * .011 + w % 3 * 3,
        mod = v.equipment[w].mod;
      plate(7, 0, 21, guns[w][3] > 2 ? 13 : 10, 2, steel, ink, 2);
      plate(n - 5, 0, 16, 6, 1, ink, edge);
      rect(2, -2, n - 9, 3, guns[w][1] === 2 ? '#fc5aff' : tint);
      if (mod === 1) plate(n, 0, 10, 8, 2, steel, tint);
      if (mod === 2) ring(n - 9, 0, 5, '#fa33aa', ink);
      if (mod === 3 || v.reload > 0) rect(5, v.reload > 0 ? 6 + Math.sin(v.reload * 3) * 9 : 4, 7, 5, tint);
      if (recoil > .25) {
        path([n, -1, n + 9, -7, n + 8, -3, n + 23 * recoil, 1, n + 7, 3, n + 10, 7, n, 2], '#fff5ab');
        glow(n + 6, 0, 72, '#ff9841', .8);
      }
      if (v.charge) glow(n, 0, 23 + v.charge * 24, tint, .95);
    }
    c.restore();
    ring(0, 0, 12, ink);
    if (a.helmet === 2) {
      plate(0, 0, 20, 21, 5, shell, edge);
      rect(-6, -9, 2, 18, tint);
    } else {
      const hair = appearance.hairColor[a.hairColor];
      plate(1, 0, [19, 17, 20][a.face], 19, 6, appearance.skin[a.skin]);
      path([-10, -7, 4, -10, 9, -6, 3, -3, 6, 7, -4, 11, -11, 5], hair, ink);
      if (a.hair === 1) rect(-13, -3, 18, 6, tint);
      if (a.hair === 2) ring(-2, 0, 8, hair, edge);
      if (a.hair === 3) for (let d of [-1, 1]) path([-6, 4 * d, -13, 6 * d, -20, (5 + stride * .28) * d], null, hair, 5);
    }
    if (a.accessory === 1) rect(-6, -13, 10, 4, tint);
    if (a.helmet) plate(8, 0, 6, 18, 2, ink);
    for (let d of [-1, 1]) rect(8, d * 4 - (a.helmet ? 3 : 1), 3, a.helmet ? 6 : 2, eye);
    glow(10, 0, 16, eye, .46);
    c.restore();
  }
  function vehicle(c, f, s, boarded) {
    const t = f.type,
      col = paints[f.paint],
      a = f.heading,
      moving = boarded && Math.hypot(f.vx, f.vy) > 15;
    local(f.x, f.y, a);
    const w = [14, 36, 12, 37, 46][t];
    plate(-3, 5, 64, w + 10, 8, '#01061699');
    if (t === 1 || t === 4) for (const d of [-1, 1]) {
      plate(0, d * w / 2, 59, 13, 3, ink, steel, 2);
      for (let i = 0; i < 7; i++) rect(i * 8 - 26, d * w / 2 - 5, 4, 10, t === 1 && i === 3 ? col : steel);
    }
    if (t === 3) for (const d of [-1, 1]) {
      const dx = moving ? Math.sin(s.time * 11) * 10 * d : 0;
      plate(dx, 21 * d, 31, 14, 5, steel, ink, 3);
      plate(dx + 13, 21 * d, 13, 8, 2, col, ink);
      plate(-8, 14 * d, 32, 15, 4, '#25354a', ink);
      rect(12, d * 15 - 2, 23, 5, edge);
    }
    if (t === 0) for (let x of [-24, 21]) plate(x, 0, 21, 12, 4, ink, edge, 1);
    plate(0, 0, t === 0 ? 38 : 57, w, 6, '#25394f', ink, 3);
    for (const d of [-1, 1]) {
      const y = d * w * .35;
      path([-24, y, 5, y, 24, y * .42], null, col, 3);
      if (moving) {
        glow(-30, y, 28, col);
        rect(-47, y - 1, 23, 2, col);
      }
    }
    plate(3, 0, 22, w * .53, 4, '#102238', edge, 1.3);
    rect(7, -w * .19, 4, w * .38, col);
    if (t !== 2) {
      local(0, 0, boarded ? s.p.angle - a : 0);
      plate(16, 0, t === 4 ? 62 : 45, t === 4 ? 10 : 6, 2, steel, ink, 2);
      ring(0, 0, t === 4 ? 14 : 9, '#223955', col, 2);
      rect(0, -2, 10, 4, col);
      if (boarded && s.p.cd > .06) glow(t === 4 ? 47 : 38, 0, 25, col);
      c.restore();
    }
    c.restore();
    if (boarded && t === 2) pilot(c, s);
    if (!boarded && Math.hypot(f.x - s.p.x, f.y - s.p.y) < 108) text('V  /  BOARD', f.x, f.y - 43, col);
  }
  function signal(c, s, o) {
    const v = s.v2,
      town = o.kind === 'town',
      gate = o.kind === 'gate';
    const col = town ? houses[o.owner]?.[2] || '#c0d1da' : gate ? '#ff8f4c' : o.kind === 'station' ? '#66ffb0' : '#f9df89';
    local(o.x, o.y);
    if (town) for (let j = 0; j < o.buildings; j++) {
      local((j % 2 ? 1 : -1) * 55, j < 2 ? -16 : 31);
      plate(0, 0, 38, 44, 7, ink, steel, 2);
      plate(0, -5, 30, 36, 6, '#22334e', edge);
      rect(-12, -11, 24, 7, ink);
      for (let x = -10; x < 10; x += 5) rect(x, -10, 3, 5, col);
      rect(-15, 6, 30, 3, col);
      c.restore();
    }
    if (gate || o.kind === 'station') {
      for (let d of [-1, 1]) {
        plate(38 * d, 0, 17, 88, 4, steel, ink, 3);
        rect(38 * d - 2, -35, 4, 70, col);
      }
      for (let j = 0; j < 6; j++) rect(-28, j * 12 - 31, 56, 5, '#445473');
    }
    glow(0, 0, 96, col, .35);
    ring(0, 0, 27, ink, col, 2);
    ring(0, 0, 32, null, col, 3, s.time, 4 + s.time);
    text(gate && v.cleared.includes(o.id) ? '✓' : signs[o.kind], 0, Math.sin(s.time * 3) * 3, col, 23);
    const name = o.name.toUpperCase() + (o.kind === 'key' ? ' 0' + (o.index + 1) : '');
    plate(0, -61, 24 + name.length * 8, 23, 4, '#031222e6', col + '77');
    text(name, 0, -60, col, 13);
    c.restore();
  }
  function scene(c, s, visible) {
    const v = s.v2;
    if (!v) return;
    for (const o of markers(v)) if (visible(o, 130)) signal(c, s, o);
    for (const o of v.mines) {
      ring(o.x, o.y, 8, ink, '#ff5b36', 2);
      glow(o.x, o.y, 22, '#ff8923');
    }
    for (const o of [...v.fields, ...hazards(s)]) {
      const r = o.until ? 98 : 53,
        col = ['#ff803a', '#ae74ff', '#e6ff41'][v.route?.id || 0];
      ring(o.x, o.y, r, col + '21', col);
      ring(o.x, o.y, r - 6, null, col + 'a8', 4, s.time * 3, s.time * 3 + 4.9);
      text('☢', o.x, o.y, col, 27);
    }
    for (const f of v.fleet) if (visible(f) && f !== mount(s)) vehicle(c, f, s, false);
  }
  return {
    scene,
    pilot,
    vehicle
  };
}
