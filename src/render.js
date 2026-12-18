import { sites, regions, colors, enemies, buildings } from './data.js';
import { snap, dist, clamp, region, random, key, EDGE } from './world.js';
import { markers, houses, zones } from './frontier.js';
import { sprites } from './sprites.js';
import { mount, paints } from './vehicles.js';
const TAU = 2 * Math.PI,
  C = '#36faff',
  P = '#ff386e',
  G = '#ffd15f',
  ink = '#06101e';
let c,
  time,
  quality = 1;
const art = sprites({
  rect,
  ring,
  plate,
  path,
  glow,
  local,
  text,
  ink
});
function rect(x, y, w, h, f) {
  c.fillStyle = f;
  c.fillRect(x, y, w, h);
}
function path(points, f, l, w = 1) {
  c.beginPath();
  c.moveTo(points[0], points[1]);
  for (let i = 2; i < points.length; i += 2) c.lineTo(points[i], points[i + 1]);
  if (f) {
    c.closePath();
    c.fillStyle = f;
    c.fill();
  }
  if (l) {
    c.strokeStyle = l;
    c.lineWidth = w;
    c.stroke();
  }
}
function ring(x, y, r, f, l, w = 1, from = 0, to = TAU) {
  c.beginPath();
  c.arc(x, y, r, from, to);
  if (f) {
    c.fillStyle = f;
    c.fill();
  }
  if (l) {
    c.strokeStyle = l;
    c.lineWidth = w;
    c.stroke();
  }
}
function plate(x, y, w, h, r, f, l, sw = 1) {
  const a = x - w / 2,
    b = y - h / 2,
    d = x + w / 2,
    e = y + h / 2;
  path([a + r, b, d - r, b, d, b + r, d, e - r, d - r, e, a + r, e, a, e - r, a, b + r], f, l, sw);
}
function text(str, x, y, col = '#fff', size = 12, align = 'center') {
  c.font = 'bold ' + size + 'px monospace';
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillStyle = col;
  c.fillText(str, x, y);
}
function surface(w, h = w) {
  const a = document.createElement('canvas');
  a.width = w;
  a.height = h;
  return a;
}
const lights = new Map();
function glow(x, y, r, color, brightness = .6) {
  if (quality === 0 && r < 80) return;
  let light = lights.get(color);
  if (!light) {
    light = surface(128);
    const q = light.getContext('2d'),
      g = q.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, color);
    g.addColorStop(.35, color + '66');
    g.addColorStop(1, color + '00');
    q.fillStyle = g;
    q.fillRect(0, 0, 128, 128);
    lights.set(color, light);
  }
  const a = c.globalAlpha,
    op = c.globalCompositeOperation;
  c.globalAlpha = a * brightness;
  c.globalCompositeOperation = 'lighter';
  c.drawImage(light, x - r, y - r, r * 2, r * 2);
  c.globalCompositeOperation = op;
  c.globalAlpha = a;
}
function local(x, y, a = 0) {
  c.save();
  c.translate(x, y);
  if (a) c.rotate(a);
}
function floor(chunk) {
  const old = c,
    canvas = surface(512),
    rand = random(chunk.seed);
  c = canvas.getContext('2d');
  const X = chunk.cx * 512,
    Y = chunk.cy * 512;
  rect(0, 0, 512, 512, '#091421');
  for (let j = 0; j < 8; j++) for (let i = 0; i < 8; i++) {
    const x = i * 64,
      y = j * 64,
      r = region(X + x, Y + y),
      [, base, col] = regions[r];
    const street = i === 0 || j === 0 || i === 7 || j === 7;
    rect(x, y, 64, 64, base);
    if (r === 4 || r === 2) {
      for (let n = 0; n < 9; n++) ring(x + rand() * 64, y + rand() * 64, rand() * 16, n % 2 ? '#00000019' : col + '09');
    }
    if (!street) {
      plate(x + 32, y + 32, 62, 62, 5, rand() < .5 ? '#10203040' : '#61749814', '#000a1760');
      path([x + 5, y + 12, x + 5, y + 5, x + 12, y + 5], null, col + '37');
      rect(x + 43, y + 57, 12, 2, '#03071c6a');
      if (rand() < .16) for (let k = 0; k < 7; k++) rect(x + 16 + k * 5, y + 24, 3, 14, '#0409206b');
    } else {
      rect(x, y, 64, 64, '#02091455');
      if (i && i < 7) {
        rect(x + 9, j ? y + 62 : y, 34, 2, '#94b8c257');
        rect(x, j ? y + 4 : y + 58, 64, 2, col + '42');
        if (i === 1 || i === 6) for (let k = 0; k < 4; k++) rect(x + (i === 1 ? 3 : 32), y + 6 + k * 15, 26, 7, '#a7bdd237');
      }
      if (j && j < 7) {
        rect(i ? x + 62 : x, y + 9, 2, 34, '#94b8c257');
        rect(i ? x + 5 : x + 57, y, 2, 64, col + '44');
        if (j === 1 || j === 6) for (let k = 0; k < 4; k++) rect(x + 6 + k * 15, y + (j === 1 ? 3 : 32), 7, 26, '#a7bdd237');
      }
    }
    if (rand() < .22) {
      const ox = x + rand() * 32,
        oy = y + rand() * 25;
      path([ox, oy, ox + 11, oy + 14, ox + 24, oy + 16, ox + 17, oy + 23, ox + 27, oy + 38], null, '#030819a0', 1.5);
    }
    if (r === 3) {
      rect(x + 4, y + 58, 54, 1, col + '55');
      rect(x + 5, y + 53, 10, 2, col + '55');
    }
  }
  for (let i = 0; i < 680; i++) {
    const x = rand() * 512,
      y = rand() * 512;
    rect(x, y, rand() * 5, rand() * 3, i % 3 ? '#00071046' : '#b9fbff1a');
  }
  // Local street lighting, warning paint and flooded curb reflections.
  const district = region(X, Y),
    col = regions[district][2];
  if (district === 3) {
    // The eastern road descends into a lit service corridor.
    for (let i = 0; i < 512; i += 64) {
      rect(i, 54, 6, 406, '#14142b80');
      for (const j of [53, 455]) {
        rect(i + 9, j, 44, 3, '#bc90ff');
        glow(i + 30, j, 49, '#996bff', .37);
      }
    }
    if (X === 1536) {
      rect(0, 0, 120, 512, '#06061889');
      for (let i = 0; i < 12; i++) rect(i * 10, 0, 4, 512, '#35324499');
      text('LAB  ↓  06', 65, 138, '#dac8ff', 17);
    }
  }
  if (district !== 2 && district !== 4) {
    for (const a of [0, 1, 2, 3]) {
      local(256, 256, a * Math.PI / 2);
      const tint = district === 0 && a % 2 ? '#ff267f' : col;
      for (let j = 0; j < 5; j++) path([-189 + j * 9, -190, -183 + j * 9, -180], null, '#ffcc724f', 4);
      for (let j = 0; j < 55; j++) {
        const h = rand() * 85;
        rect(-118 + rand() * 16 - h * .14, -184 + h, rand() * 24, rand() * 2, tint + '26');
      }
      rect(-128, -193, 64, 3, '#060912');
      rect(-126, -193, 59, 2, tint);
      glow(-98, -193, 124, tint, .39);
      glow(-98, -192, 55, tint, .35);
      for (let j = 0; j < 3; j++) rect(-45 + 8 * j, -195, 4, 4, '#e0ecff88');
      // Drain grate and utility access cover
      plate(53, -190, 58, 10, 2, '#040c19', '#556575');
      for (let j = 0; j < 11; j++) rect(27 + j * 5, -193, 2, 6, '#365066');
      ring(130, -223, 14, '#0b1827', '#40556b');
      ring(130, -223, 10, null, '#263a49', 2);
      for (let j = 0; j < 4; j++) rect(124 + j * 3, -230, 1, 15, '#314657');
      c.restore();
    }
  }
  // Rough debris deposits clustered away from the center of each street.
  for (let j = 0; j < 14; j++) {
    const px = rand() * 352 + 80,
      py = rand() * 352 + 80;
    for (let k = 0; k < 12; k++) {
      const x = px + rand() * 42,
        y = py + rand() * 30;
      path([x - 2, y, x + rand() * 8, y - 3, x + rand() * 5, y + rand() * 7], k % 3 ? '#00091a66' : '#75849a3b');
    }
  }
  for (let i = 0; i < 4; i++) {
    const x = rand() * 512,
      y = rand() * 512;
    for (let j = 0; j < 32; j++) rect(x + rand() * 26, y + rand() * 122, rand() * 24, rand() * 3, col + '14');
  }
  text('0' + (Math.abs(chunk.cy + chunk.cx) % 9 + 1) + '  //', 146, 251, '#9dd5e537', 23);
  c = old;
  return canvas;
}
function tower(o) {
  const v = o.variant,
    r = o.r,
    col = r === 0 && v % 2 ? '#ff389d' : regions[r][2];
  if (o.kind === 'tree') {
    ring(0, 5, 21, '#092026');
    for (let j = 0; j < 10; j++) {
      const a = j * 2.4 + v,
        d = j * 2.6;
      local(Math.cos(a) * d, Math.sin(a) * d, a);
      path([-5, -9, 9, -12, 17, -3, 11, 8, -5, 10, -12, 2], ['#126052', '#238060', '#164b51'][j % 3], '#073438');
      path([-8, -2, 6, -6, 12, -3, 2, -1], j % 2 ? '#57ae74' : '#279275');
      c.restore();
    }
    return;
  }
  if (o.kind === 'wreck') {
    local(0, 0, v % 3 * .15 - .15);
    plate(0, 0, 47, 38, 6, '#121522', '#8a624b', 2);
    plate(-6, 0, 28, 34, 4, '#603844', '#b26f52');
    for (let y = -11; y <= 11; y += 11) rect(-15, y, 20, 3, '#2a2034');
    rect(13, -12, 5, 22, '#ff7445');
    glow(16, 0, 22, '#ff8245', .45);
    c.restore();
    return;
  }
  plate(0, 1, 65, 66, 8, '#040b19', '#0a121d', 3);
  plate(0, -4, 61, 63, 7, '#223246', '#3b526a');
  for (let k = -21; k <= 21; k += 7) rect(k, 21, 4, 6, k % 2 ? col : '#0c1b32');
  const floors = r === 0 ? 1 + v % 4 : r === 5 ? 3 : 1;
  for (let j = 1; j <= floors; j++) {
    local(0, 5 - j * 9);
    plate(0, 0, 59, 37, 4, '#111e34', '#35405f');
    for (let k = -24; k < 26; k += 6) rect(k, 12, 4, 4, (k + v + j) % 3 === 0 ? col : '#263959');
    rect(-27, 15, 2, 3, col);
    c.restore();
  }
  c.translate(0, 8 - floors * 9);
  plate(0, -11, 59, 58, 7, r === 5 ? '#42243e' : '#21364e', '#54788e', 1.5);
  plate(0, -12, 51, 48, 5, '#101d2f', '#080e1f');
  if (v % 3 === 0 || r === 1) {
    for (let j = -1; j <= 1; j += 2) {
      ring(j * 12, -10, 11, '#16283a', '#48647b', 2);
      ring(j * 12, -10, 7, ink);
      for (let k = 0; k < 6; k++) {
        local(j * 12, -10, k * TAU / 6 + time);
        path([0, 0, 2, -7, 5, -4], '#344a5d');
        c.restore();
      }
    }
    for (let k = 0; k < 5; k++) rect(-19 + k * 8, -32, 6, 5, '#416079');
  } else {
    plate(-7, -13, 30, 35, 4, '#263d54', '#476783');
    for (let k = 0; k < 6; k++) rect(-17, -26 + k * 5, 20, 3, '#122436');
    rect(13, -29, 7, 33, '#2d4861');
    if (v % 2 === 0) {
      path([16, -14, 16, -58], null, '#5f7a99', 2);
      ring(16, -58, 2, P);
      glow(16, -58, 12, P);
    }
  }
  rect(-16, 8, 34, 3, col);
  rect(-27, -29, 2, 27, col);
  glow(0, 22, 90, col, .32);
  if (v % 4 === 2 || v % 9 === 1) {
    plate(0, 10, 52, 22, 3, '#0b172c', col, 1.5);
    text(['NOVA', 'AX-9', 'KAI', 'HΞX', 'ION', '0X'][v % 5 || r], 0, 10, col, 13);
    glow(0, 11, 38, col, .24);
  }
}
function building(o) {
  const k = o.type,
    col = !o.powered ? '#ff7458' : k === 7 ? '#66ff9d' : C;
  plate(0, 1, 62, 61, 10, '#050e1b', '#426386', 2);
  plate(0, -5, 57, 54, 8, '#29415b', '#88b6c4', 2);
  for (let i of [-1, 1]) for (let j of [-1, 1]) plate(i * 23, -6 + j * 19, 9, 13, 2, '#142737', col);
  plate(0, -8, 42, 44, 7, '#112338', '#071226', 2);
  if (k === 0) {
    plate(0, -11, 45, 40, 7, '#264158', col);
    path([-14, 0, -3, -22, 3, -22, -8, 0, 0, 0, 9, -18, 15, -9, 10, 0], col);
    path([-17, -22, -17, -52], null, '#7493a8', 2);
    ring(-17, -52, 2, col);
    rect(-12, 22, 24, 3, col);
  } else if (k === 5) {
    ring(0, -6, 21, '#16344b', col, 2);
    local(0, -6, o.angle || 0);
    plate(12, 0, 46, 11, 2, '#577190', ink, 2);
    rect(16, -2, 18, 4, col);
    plate(-4, 0, 28, 28, 6, '#182b3f', '#4e8aab', 2);
    rect(-7, -8, 4, 16, col);
    c.restore();
  } else if (k === 4 || k === 3) {
    for (let i = -1; i <= 1; i++) plate(0, -9 + i * 11, 44, 10, 3, k === 4 ? '#577089' : '#406673', '#081224');
    rect(-13, -24, 4, 32, '#afc0d0');
    rect(9, -24, 4, 32, '#afc0d0');
  } else if (k === 7) {
    rect(-6, -24, 12, 32, col);
    rect(-16, -14, 32, 12, col);
  } else {
    const n = [0, 6, 4, 0, 0, 0, 3, 0, 5, 8][k];
    ring(0, -9, 20, '#041429', '#678297', 2);
    for (let j = 0; j < n; j++) {
      local(0, -9, j * TAU / n + (o.powered ? time : 0));
      path([0, -17, 6, -12, 5, -7, -3, -9], col);
      c.restore();
    }
    ring(0, -9, 6, col);
    text(['', 'PWR', 'ORE', '', '', '', 'LAB', '', 'AI', 'DEF'][k], 0, 18, col, 10);
  }
  glow(0, -8, 45, col, .23);
  if (o.level > 1) text('★'.repeat(o.level), 0, -42, G);
  if (!o.powered) text('OFFLINE', 0, -47, '#ff875e');
}
let resourceAtlas;
function node(o) {
  // Cache the six static salvage glyphs at 2x. Draw the rotating halo separately.
  if(!resourceAtlas){
    resourceAtlas=surface(768,128);
    const prev=c;
    c=resourceAtlas.getContext('2d');
    for(let type=0;type<6;type++){
      local(type*128+64,64);
      c.scale(2,2);
      glyph({type});
      c.restore();
    }
    c=prev;
  }
  const col = colors[o.type];
  glow(0, 3, 49, col, .28);
  ring(0, 3, 18, '#061526', col + '99');
  ring(0, 3, 22, null, col, 1.4, time, time + 3);
  c.drawImage(resourceAtlas,o.type*128,0,128,128,-32,-32,64,64);
  const y = -32 + Math.sin(time * 3 + o.x) * 3;
  path([-5, y - 4, 0, y, 5, y - 4], null, col, 2);
}
function glyph(o){
  const col=colors[o.type];
  if (o.type === 2 || o.type === 5) {
    for (let i = -1; i <= 1; i++) {
      local(i * 8, 1, i * .4);
      path([-6, -6, 0, i === 0 ? -27 : -17, 6, -9, 4, 8, -4, 9], col, '#fff4ff', 1);
      path([0, -15, 4, -8, 1, 6], '#813c99');
      c.restore();
    }
  } else {
    plate(0, -4, 29, 26, 4, '#132135', col, 1.7);
    rect(-10, -12, 20, 4, col);
    rect(-10, 2, 20, 3, col);
    if (!o.type) {
      rect(-8, -6, 5, 6, col);
      rect(3, -6, 5, 6, col);
    } else text(['', 'ϟ', '', '+', 'F'][o.type], 0, -2, col, 12);
  }
}
function character(p) {
  local(p.x, p.y, p.angle);
  const stride = Math.sin(p.walk) * 7;
  for (const j of [-1, 1]) plate(stride * j, 7 * j, 19, 10, 3, '#14233a', '#050a15', 2);
  path([-5, -11, -18, -8, -32 + stride, 1, -25, 3, -34, 9, -8, 10], '#c62254', '#fc466b');
  plate(0, 0, 25, 31, 6, '#324461', ink, 3);
  for (const j of [-1, 1]) {
    plate(4, 14 * j, 18, 10, 3, '#42617b', ink, 2);
    rect(0, j * 14 - 1, 8, 2, C);
  }
  plate(20, 7, 33, 9, 2, '#476179', ink, 2);
  rect(22, 6, 13, 2, C);
  if (p.weapon === 1) {
    path([12, 13, 28, -26, 32, -34, 31, -22, 18, 13], C);
    glow(25, -14, 22, C);
  }
  ring(0, 0, 12, '#091625', '#07101c', 2);
  plate(-1, 0, 19, 21, 6, '#3d5772', '#7993a5');
  path([3, -9, 10, -6, 11, 6, 3, 9], ink);
  rect(6, -7, 3, 14, C);
  rect(-9, -5, 2, 10, '#89aec1');
  glow(9, 0, 20, C, .54);
  c.restore();
  if (p.immune > 0) ring(p.x, p.y, 27, null, C, 2);
}
function enemy(e) {
  const t = e.type,
    col = e.hacked > 0 ? '#67ff8d' : houses[e.faction]?.[2] || enemies[t][8],
    r = e.r,
    a = e.angle || 0;
  if (e.warn) {
    const {
        x,
        y
      } = e.warn,
      r = t === 7 ? 110 : t === 8 ? 98 : 88;
    path([e.x, e.y, x, y], null, col + 'bb', 2);
    ring(x, y, r, col + '33', col, 2);
    ring(x, y, r * clamp(e.special / 1.15, 0, 1), null, '#ffeded', 3);
  }
  local(e.x, e.y, a);
  if (e.veiled) c.globalAlpha = .2;
  if (t === 4 && e.state === 'patrol') c.globalAlpha = .37;
  if (t === 2 && e.state !== 'patrol' && e.cd < .8) path([0, 0, 475, 0], null, '#fa59ff99', 1.6);
  c.scale(r / 18, r / 18);
  const metal = e.hit > 0 ? '#fff' : '#4d4058';
  if (t === 3 || t === 4) {
    path([-19, -14, 4, -10, 22, 0, 4, 10, -19, 14, -11, 0], metal, ink, 2);
    for (let j of [-1, 1]) path([3, 6 * j, -7, 18 * j, 18, j * 12], null, col, 2);
  } else if (t === 0 || t === 2) {
    for (let j of [-1, 1]) {
      ring(0, 14 * j, 8, ink, col, 1.4);
      ring(0, 14 * j, 5, '#572d4e');
      rect(-8, j * 14 - 1, 16, 2, '#ba849d');
    }
    if (t === 2) plate(16, 0, 32, 6, 2, col, ink);
    plate(0, 0, 27, 22, 7, metal, ink, 2);
  } else {
    for (let j of [-1, 1]) {
      plate(Math.sin(time * 9) * j * 4, 14 * j, 32, 13, 3, metal, ink, 2);
      rect(-10, j * 14 - 2, 18, 4, col);
      plate(14, j * 10, 20, 6, 1, '#8b6771', ink);
    }
    if (t === 7) for (let d of [-1, 1]) {
      plate(0, d * 21, 42, 10, 2, ink, col);
      for (let j = -18; j <= 18; j += 6) rect(j, d * 21 - 4, 3, 8, '#718394');
    }
    if (t === 8) for (let j = 0; j < 4; j++) {
      local(0, 0, time + j * Math.PI / 2);
      path([18, 0, 29, -7, 36, 0, 29, 7], ink, col, 1.5);
      c.restore();
    }
    if (t === 9) for (const d of [-1, 1]) path([-12, 10 * d, -32, 26 * d, 18, 21 * d, 35, 11 * d, -9, 14 * d], ink, col);
    if (t >= 5 && t < 7) {
      for (let j = 0; j < 6; j++) {
        local(0, 0, j * TAU / 6 - time * .5);
        path([-5, -21, 2, -28, 6, -20], col, ink);
        c.restore();
      }
    }
    plate(0, 0, 30, 27, 6, metal, ink, 2);
  }
  ring(1, 0, 9, ink);
  rect(2, -6, 5, 12, col);
  glow(4, 0, 24, col);
  c.restore();
  if (e.stun > 0) ring(e.x, e.y, r + 4, null, C, 2);
  if (e.hp < e.max || e.state !== 'patrol') {
    rect(e.x - r - 1, e.y - r - 13, r * 2 + 2, 6, ink);
    rect(e.x - r, e.y - r - 12, r * 2 * Math.max(0, e.hp / e.max), 3, col);
  }
}
function beacon(o) {
  const col = o.type === 'boss' || o.kind === 'relay' ? P : o.type === 'trade' ? C : G;
  ring(0, 0, 38, '#071124ba', col, 2);
  ring(0, 0, 32, null, col, 2, time, time + 3.6);
  glow(0, 0, 65, col, .34);
  const dy = Math.sin(time * 3) * 4;
  path([-15, dy, 0, dy - 21, 15, dy, 0, dy + 21], ink, col, 2);
  text(o.type === 'trade' ? '$' : '!', 0, dy, col, 20);
  text(o.name.toUpperCase(), 0, -55, col, 14);
}
export function drawMap(canvas, g, full = false) {
  const prev = c,
    {
      s
    } = g,
    p = s.p,
    size = canvas.width,
    h = canvas.height;
  c = canvas.getContext('2d');
  rect(0, 0, size, h, '#060d19');
  const scale = full ? size / (EDGE * 2) : size / 1500;
  local(size / 2, h / 2);
  c.scale(scale, scale);
  if (!full) c.translate(-p.x, -p.y);
  for (const k in s.seen) {
    const [i, j] = k.split(',').map(Number),
      x = i * 192,
      y = j * 192;
    if (!full && Math.hypot(x - p.x, y - p.y) > 1220) continue;
    rect(x - 96, y - 96, 193, 193, regions[region(x, y)][2] + '40');
  }
  if (full) {
    for (let i = -1; i <= 1; i++) for (let j = -1; j <= 1; j++) {
      const x = i * 3250,
        y = j * 3250,
        r = region(x, y);
      text(s.found['r' + r] ? regions[r][0].toUpperCase() : '? ? ?', x, y - 1030, regions[r][2], 212);
    }
    for (const n of [-1568, 1504]) {
      rect(n, -EDGE, 15, EDGE * 2, '#27344a');
      rect(-EDGE, n, EDGE * 2, 15, '#27344a');
    }
  } else for (const o of g.world.near) {
    if (Math.abs(o.x - p.x) > 800 || Math.abs(o.y - p.y) > 800 || !s.seen[key(Math.round(o.x / 192), Math.round(o.y / 192))] || !g.visible(o)) continue;
    if (o.solid) rect(o.x - 30, o.y - 30, 60, 60, '#050b16');
    if (o.kind === 'node') ring(o.x, o.y, 13, colors[o.type]);
  }
  const m = full ? 85 : 22;
  if (s.v2) {
    for (const t of markers(s.v2)) {
      if (!full && dist(t, p) > 1150) continue;
      const hue = t.kind === 'station' ? '#7bffba' : t.kind === 'gate' ? '#ff924b' : houses[t.owner]?.[2] || '#fff6a2';
      if (t.kind === 'town') {
        ring(t.x, t.y, 435 + t.buildings * 75, hue + '24', hue + '88', 7);
        if (full) text(t.name, t.x, t.y - 214, hue, 124);
      }
      if (full && t.kind === 'gate') text(t.name, t.x, t.y + 230, hue, 173);
      const r = t.kind === 'echo' || t.kind === 'station' ? m * .55 : m;
      rect(t.x - r, t.y - r, 2 * r, 2 * r, hue);
    }
    for (const f of s.v2.fleet) ring(f.x, f.y, m, null, paints[f.paint], m * .5);
  }
  for (const b of s.base) {
    rect(b.x - m, b.y - m, m * 2, m * 2, C);
    if (full && !b.type) text('Haven', b.x, b.y - 265, C, 172);
  }
  for (const e of s.bots) if (dist(e, p) < (g.has(20) ? 820 : 520) || e.raid || e.type >= 5) ring(e.x, e.y, m, P);
  for (const o of sites.concat(s.event || [], s.relays)) {
    if (o.type === 'secret' && !s.found[o.name] || !g.activeSite(o)) continue;
    const col = o.type === 'boss' || o.kind === 'relay' ? P : o.type === 'trade' ? C : G;
    const r = m * 1.6;
    path([o.x - r, o.y, o.x, o.y - r, o.x + r, o.y, o.x, o.y + r], col);
    if (full) text(o.name, o.x, o.y + 260, col, 180);
  }
  if (s.mark) ring(s.mark.x, s.mark.y, m * 2, null, G, m * .55);
  local(p.x, p.y, p.angle);
  path([m * 2.5, 0, -m * 1.6, -m * 1.4, -m, 0, -m * 1.6, m * 1.4], 'white', ink, m * .32);
  c.restore();
  c.restore();
  c = prev;
}
export class Renderer {
  constructor(canvas) {
    this.canvas = canvas;
    this.x = 0;
    this.y = 0;
    this.zoom = 1.12;
    this.weather = 0;
    this.resize();
  }
  resize() {
    this.w = window.innerWidth;
    this.h = window.innerHeight;
    this.dpr = Math.min([1, 1.6, 2][this.quality ?? 1], window.devicePixelRatio || 1) * (this.scale || 100) / 100;
    this.canvas.width = this.w * this.dpr;
    this.canvas.height = this.h * this.dpr;
  }
  get z() {
    return Math.max(this.w / 2750, this.h / 2250, (this.currentZoom || this.zoom) * clamp(Math.min(this.w / 1250, this.h / 760), .64, 1.35));
  }
  point(mouse) {
    return {
      x: this.x + (mouse.x - this.w / 2) / this.z,
      y: this.y + (mouse.y - this.h / 2) / this.z
    };
  }
  draw(g, mouse, build, settings, dt) {
    quality = settings.quality ?? 1;
    const intro = g.intro?.until - g.s.time;
    const zoom = this.zoom * (intro > 0 && settings.motion ? 1 + .19 * Math.sin(intro / 2.6 * Math.PI) : 1);
    this.currentZoom = (this.currentZoom || this.zoom) + (zoom - (this.currentZoom || this.zoom)) * (settings.motion ? Math.min(1, dt * 10) : 1);
    const {
        s,
        world
      } = g,
      {
        p
      } = s,
      {
        w,
        h,
        z,
        dpr
      } = this;
    c = this.canvas.getContext('2d');
    time = s.time;
    const shake = settings.motion ? g.shake : 0,
      smooth = settings.motion ? 1 - Math.exp(-dt * 12) : 1;
    this.x += (p.x - this.x) * smooth;
    this.y += (p.y - this.y) * smooth;
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
    rect(0, 0, w, h, '#030814');
    local(w / 2 + (Math.random() - .5) * shake, h / 2 + (Math.random() - .5) * shake);
    c.scale(z, z);
    c.translate(-this.x, -this.y);
    const visible = (o, r = 80) => Math.abs(o.x - this.x) < w / z / 2 + r && Math.abs(o.y - this.y) < h / z / 2 + r;
    for (const chunk of world.chunks.values()) {
      const x = chunk.cx * 512 - 32,
        y = chunk.cy * 512 - 32;
      if (Math.abs(x + 256 - this.x) > w / z / 2 + 257 || Math.abs(y + 256 - this.y) > h / z / 2 + 257) continue;
      chunk.canvas ??= floor(chunk);
      c.drawImage(chunk.canvas, x, y, 512.5, 512.5);
    }
    if (s.v2?.route) {
      const o = s.v2.gates[s.v2.route.id],
        hue = ['#ff873d', '#ab75ff', '#ff255d'][o.id];
      rect(o.x - 412, o.y - 412, 824, 824, '#010921b8');
      for (let k = -4; k <= 4; k++) {
        rect(o.x - 340, o.y + k * 69, 680, 2, hue + '28');
        rect(o.x + k * 69, o.y - 340, 2, 680, hue + '28');
      }
      text(zones[o.id][1].toUpperCase(), o.x, o.y - 306, hue + 'ab', 24);
      ring(o.x, o.y, 310, null, hue + '44', 4);
    }
    const shadow = Math.cos(g.hour / 24 * TAU) * 18;
    for (const o of world.near) if (o.solid && visible(o) && g.visible(o)) plate(o.x + shadow, o.y + 16, 66, 68, 9, '#01051984');
    for (const o of world.near) if (visible(o) && g.visible(o)) {
      local(o.x, o.y);
      if (o.solid) {
        if (p.y < o.y - 28 && o.y - p.y < 96 && Math.abs(o.x - p.x) < 44) c.globalAlpha = .4;
        tower(o);
      } else if (o.kind === 'node') node(o);else {
        ring(0, 0, 53, '#bafa492c', '#cafa4977');
        glow(0, 0, 60, '#9efa49');
        text('☢', 0, 0, G, 22);
      }
      c.restore();
    }
    art.scene(c, s, visible);
    if (quality && (s.weather === 1 || s.weather === 3)) for (const o of [...s.base, ...world.near]) {
      if (!visible(o, 160) || o.solid || !g.visible(o)) continue;
      const col = o.kind === 'node' ? colors[o.type] : C;
      for (let i = 0; i < (quality === 2 ? 18 : 9); i++) {
        const dx = Math.sin(time + i * 12.54 + o.x) * 7;
        rect(o.x - 14 + dx, o.y + 29 + i * 4, 30 + dx, 2, col + '42');
      }
    }
    for (const o of sites.concat(s.event || [], s.relays)) if (visible(o) && g.activeSite(o)) {
      local(o.x, o.y);
      beacon(o);
      c.restore();
    }
    for (const b of s.base) if (visible(b)) {
      local(b.x, b.y);
      building(b);
      if (b.hp < b.max) {
        rect(-26, -44, 52, 5, ink);
        rect(-25, -43, 50 * b.hp / b.max, 3, C);
      }
      if (b.type === 9 && b.powered) ring(0, 0, 300, '#28d2fc09', '#28d2fc63');
      c.restore();
    }
    for (const o of s.loot) if (visible(o)) {
      glow(o.x, o.y, 25, G);
      local(o.x, o.y, time);
      rect(-5, -5, 10, 10, G);
      c.restore();
    }
    for (const e of s.bots) if (visible(e)) enemy(e);
    for (let j = 0; j < g.drones; j++) {
      const o = g.drone(j);
      local(o.x, o.y, time);
      plate(0, 0, 29, 14, 6, ink, C);
      ring(0, 0, 5, C);
      c.restore();
    }
    ring(p.x, p.y + 7, 21, '#0009219b');
    if (mount(s)) art.vehicle(c, mount(s), s, true);else if (g.fade) {
      const t = g.fade;
      local(p.x, p.y + 12 * t, 1.4 * t);
      c.scale(1 + t * .24, 1 - t * .45);
      c.globalAlpha = 1 - t;
      art.pilot(c, {
        ...s,
        p: {
          ...p,
          x: 0,
          y: 0
        }
      });
      c.restore();
      for (let i = 0; i < 34; i++) {
        const x = p.x + Math.cos(i * 2.5) * (13 + i * t),
          y = p.y + Math.sin(i * 2.5) * 18 - t * t * (13 + i * 2);
        rect(x, y, 3, 6 * (1 - t), i % 2 ? P : C);
      }
      ring(p.x, p.y, 26 + t * 39, null, P, 2 * (1 - t) + .1);
    } else if (s.v2) art.pilot(c, s);else character(p);
    const dark = s.v2?.route?.id === 1 || region(p.x, p.y) === 3 ? .86 : clamp((Math.cos(g.hour / 24 * TAU) + .44) * 1.05, 0, 1);
    if (dark > 0) {
      c.globalAlpha = dark;
      rect(this.x - w / z, this.y - h / z, w * 2 / z, h * 2 / z, '#03032370');
      glow(p.x, p.y, 342, '#88ceff', .24);
      c.globalAlpha = 1;
    }
    glow(p.x, p.y, 98, '#38afff', .12);
    for (const b of g.shots) if (visible(b)) {
      local(b.x, b.y, b.angle);
      rect(-21, -2, 24, 4, b.color);
      rect(-8, -1, 10, 2, 'white');
      glow(0, 0, 15, b.color, .7);
      c.restore();
    }
    for (const f of g.fx) if (visible(f, 220)) {
      const a = clamp(f.life / f.max, 0, 1);
      c.globalAlpha = a;
      if (f.kind === 'text') text(f.text, f.x, f.y, f.color, f.size);
      if (f.kind === 'ring') {
        ring(f.x, f.y, f.size * (1 - a), null, f.color, 4);
        glow(f.x, f.y, f.size, f.color);
      }
      if (f.kind === 'spark') {
        if (quality) path([f.x, f.y, f.x - f.vx * .05, f.y - f.vy * .05], null, f.color, f.size * .61);
        rect(f.x, f.y, f.size, f.size, f.color);
      }
      if (f.kind === 'beam') rect(f.x - f.size / 2, f.y - 1600, f.size, 1600, f.color);
      if (f.kind === 'slash') ring(f.x, f.y, f.size * .85, null, C, 6, f.text - 1.42, f.text + 1.42);
      c.globalAlpha = 1;
    }
    if (build != null) {
      const a = this.point(mouse),
        x = snap(a.x),
        y = snap(a.y);
      for (let i = snap(p.x) - 384; i <= p.x + 410; i += 64) for (let j = snap(p.y) - 384; j <= p.y + 410; j += 64) if (Math.hypot(i - p.x, j - p.y) < 410) plate(i, j, 62, 62, 2, '#00e6ff05', '#00e6ff45');
      const col = g.valid(build, x, y) ? P : C;
      local(x, y);
      c.globalAlpha = .65;
      building({
        type: build,
        powered: true
      });
      c.globalAlpha = 1;
      plate(0, 0, 64, 64, 5, col + '39', col, 3);
      c.restore();
    }
    c.restore();
    const target = g.target;
    if (target) {
      let x = (target.x - this.x) * z,
        y = (target.y - this.y) * z;
      if (Math.hypot(x, y) > 70) {
        const scale = Math.min(1, w * .43 / Math.abs(x), h * .35 / Math.abs(y)),
          a = Math.atan2(y, x);
        local(w / 2 + x * scale, h / 2 + y * scale);
        if (scale < 1) {
          c.rotate(a);
          path([-8, -9, 9, 0, -8, 9, -4, 0], G, ink, 2);
          c.rotate(-a);
          text(Math.round(dist(p, target) / 10) + ' m', 0, 21, G);
        } else ring(0, 0, 30 + Math.sin(time * 4) * 4, null, G, 1.5);
        c.restore();
      }
    }
    const vignette = c.createRadialGradient(w / 2, h / 2, h * .21, w / 2, h / 2, Math.hypot(w, h) * .51);
    vignette.addColorStop(0, '#00000000');
    vignette.addColorStop(1, g.flash > 0 ? '#ff174579' : '#010515a8');
    rect(0, 0, w, h, vignette);
    if (s.weather !== this.sky) {
      this.sky = s.weather;
      this.weather = 0;
    }
    this.weather += (1 - this.weather) * Math.min(1, dt);
    if (s.weather === 2) {
      c.globalAlpha = this.weather;
      rect(0, 0, w, h, '#92b6d227');
      for (let i = 0; i < 6; i++) glow((i * 346 + time * 36) % (w + 700) - 350, h * (.5 + .4 * Math.cos(i * 4)), 440, '#b4caff', .16);
      c.globalAlpha = 1;
    }
    if (s.weather === 3) rect(0, 0, w, h, '#9900ff20');
    if (settings.motion && s.weather && s.weather !== 2 && region(p.x, p.y) !== 3) {
      c.globalAlpha = this.weather;
      c.beginPath();
      for (let i = 0; i < [60, 165, 280][quality]; i++) {
        const y = (i * 103 + time * 710) % (h + 35) - 20,
          x = (i * 457 - y * .25 + w) % w;
        c.moveTo(x, y);
        c.lineTo(x - 4, y + 17);
      }
      c.strokeStyle = '#a6dfff45';
      c.lineWidth = 1;
      c.stroke();
      c.globalAlpha = 1;
    }
    if (intro > 0) {
      const k = clamp(Math.min(2.6 - intro, intro) * 3, 0, 1);
      c.globalAlpha = k;
      plate(w * .5, h * .27, w * .34, 57, 12, '#031025ef', g.intro.color);
      text('H O S T I L E   S I G N A L', w * .5, h * .27 - 12, '#ddf5ff', 11);
      text(g.intro.name, w * .5, h * .27 + 9, g.intro.color, 23);
      c.globalAlpha = 1;
    }
    if (build == null) {
      local(mouse.x, mouse.y);
      ring(0, 0, 10, null, '#031128', 3);
      ring(0, 0, 10, null, '#ddffff', 1.3);
      ring(0, 0, 2, C);
      for (let i = 0; i < 4; i++) {
        c.rotate(Math.PI / 2);
        rect(-1, 7, 2, 9, C);
      }
      c.restore();
    }
  }
}

// Render snapshots in a common world coordinate system. The local avatar
// follows predicted input while remote bodies blend across a single host tick.
const tiles = new Map();
export function drawArena(view, s, previous, predicted, focus, walls, mouse, alpha) {
  const {
      w,
      h,
      dpr
    } = view,
    scale = Math.max(.68, Math.min(w / 1370, h / 900));
  const cx = clamp(focus.x, -Math.max(0, 810 - w / (2 * scale)), Math.max(0, 810 - w / (2 * scale)));
  const cy = clamp(focus.y, -Math.max(0, 570 - h / (2 * scale)), Math.max(0, 570 - h / (2 * scale)));
  const aim = Math.atan2(mouse.y - h / 2 + (cy - predicted.y) * scale, mouse.x - w / 2 + (cx - predicted.x) * scale);
  quality = view.quality ?? 1;
  const accent = [C, G, '#b478ff'][s.map];
  c = view.canvas.getContext('2d');
  time = s.tick / 25;
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  rect(0, 0, w, h, '#030815');
  local(w / 2, h / 2);
  c.scale(scale, scale);
  c.translate(-cx, -cy);
  for (let j = -2; j <= 1; j++) for (let i = -2; i <= 1; i++) {
    const k = i * 10 + j;
    if (!tiles.has(k)) tiles.set(k, floor({
      cx: i,
      cy: j,
      seed: hashArena(i, j)
    }));
    c.drawImage(tiles.get(k), i * 512 - 32, j * 512 - 32, 512.4, 512.4);
  }
  plate(0, 0, 1600, 1110, 15, '#05112945', accent, 4);
  for (const x of [-1, 1]) for (const y of [-1, 1]) {
    glow(x * 755, y * 490, 228, accent, .29);
    for (let n = 0; n < 5; n++) rect(x * (700 + n * 13), y * 510, 7, 16, accent);
  }
  for (const b of walls) {
    plate(b.x, b.y + 7, b.w + 4, b.h + 8, 9, ink);
    plate(b.x, b.y, b.w, b.h, 8, '#254057', accent, 2);
    plate(b.x, b.y, b.w - 13, b.h - 13, 4, '#10182a', '#547285');
    local(b.x, b.y, b.w > b.h ? 0 : Math.PI / 2);
    for (let j = -48; j <= 48; j += 12) path([j - 6, 8, j + 4, -8], null, accent + '88', 4);
    c.restore();
  }
  if (s.mode === 'royale') {
    ring(0, 0, s.zone, null, C, 4);
    if (Math.hypot(focus.x, focus.y) > s.zone) rect(-860, -600, 1720, 1200, '#ff183637');
    for (const x of [-380, 380]) {
      ring(x, 0, 70, '#caff4138', '#eaff43');
      text('☢', x, 0, G, 32);
    }
    for (const q of s.loot) {
      local(q.x, q.y);
      node({
        ...q,
        type: q.boost ? 2 : 4
      });
      c.restore();
    }
  }
  if (s.mode === 'coop') {
    local(0, 0);
    building({
      type: 0,
      powered: true
    });
    c.restore();
    for (const t of s.towers) {
      local(t.x, t.y);
      building({
        type: 5,
        powered: true,
        angle: t.angle
      });
      c.restore();
    }
    for (const f of s.foes) enemy({
      ...f,
      type: f.boss ? 5 : 0,
      r: f.boss ? 37 : 17,
      angle: Math.atan2(-f.y, -f.x)
    });
  }
  for (const p of s.players) {
    let a = {
      ...p,
      walk: time * 9,
      weapon: 0
    };
    const old = previous?.players.find(q => q.id === p.id);
    if (p.id === predicted.id) Object.assign(a, {
      x: predicted.x,
      y: predicted.y,
      angle: aim
    });else if (old && dist(old, p) < 100) {
      a.x = old.x + (p.x - old.x) * alpha;
      a.y = old.y + (p.y - old.y) * alpha;
    }
    const col = p.team === predicted.team ? C : P;
    if (p.hp <= 0) {
      if (s.mode === 'coop' && !p.left) text('✚ ' + p.name, p.x, p.y, G, 16);
      continue;
    }
    ring(a.x, a.y, 25, '#0006158a', col, 2);
    character(a);
    rect(a.x - 25, a.y - 35, 50, 4, ink);
    rect(a.x - 25, a.y - 35, 50 * p.hp / 150, 4, col);
    text((p.id === predicted.id ? '▸ ' : '') + p.name, a.x, a.y - 47, col, 15);
  }
  for (const b of s.shots) {
    const col = b.team === predicted.team ? C : P;
    ring(b.x, b.y, 5, '#fff', col, 2);
    glow(b.x, b.y, 19, col);
  }
  c.restore();
  ring(mouse.x, mouse.y, 10, null, '#fff', 1.5);
  ring(mouse.x, mouse.y, 2, C);
  return aim;
}
function hashArena(i, j) {
  return 8921 + i * 512 + j * 7427;
}
