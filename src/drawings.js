// Engineering-drawing layer for sections 3 to 6: dimensions, module outlines, copper tracks, distances.
// Everything is drawn from 3D points projected to the screen, so it stays attached to the model.
import gsap from 'gsap';
import { fx, view } from './scene.js';
import { course, SENSORS } from './course.js';
import { PADS, PINS, TRACKS, WIRES } from './data.js';

const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// Modules on the board: box in mm [x0, z0, x1, z1].
const MODS = {
  board: null,
  esp: [-14.2, -12, 14.2, 39.4], mpu: [4.6, -37.6, 21, -16.4], drv: [-23.8, -37.4, -3.2, -16.8],
  fuse: [22.8, -8.6, 29.8, 14.6], diode: [15.6, -7.6, 21.6, 9.6], start: [-2.6, -30.4, 4.4, -23.6],
};
const PIN_NETS = {
  left: ['PWMA', 'AIN1', 'AIN2'], right: ['PWMB', 'BIN1', 'BIN2'], stby: ['STBY'],
  encL: ['ENC_LA', 'ENC_LB'], encR: ['ENC_RA', 'ENC_RB'], i2c: ['SDA', 'SCL'],
  enable: ['XSHUT_L90', 'XSHUT_L45', 'XSHUT_F', 'XSHUT_R45', 'XSHUT_R90'], batt: ['VBAT_SENSE'], button: ['BTN'],
};
const pick = { mod: 'board', pin: 'i2c', cable: '' };
const Y = 0.352;

export function buildDrawings(stage) {
  const svg = Object.fromEntries($$('svg.over').map((s) => [s.dataset.over, s]));
  const outs = Object.fromEntries($$('[data-dist]').map((o) => [o.dataset.dist, o]));
  const P = (p, part = null) => stage.project(part, p);
  const f = (n) => n.toFixed(1);
  const line = (a, b, cls = '') => `<path class="${cls}" d="M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}"/>`;
  const text = (x, y, t, cls = '', anchor = 'middle') => `<text class="${cls}" x="${f(x)}" y="${f(y)}" text-anchor="${anchor}">${t}</text>`;

  // A dimension: extension lines from the part, then the measured line growing from its middle.
  function dimension(a, b, off, k, label, place) {
    if (k <= 0) return '';
    const A = P(a), B = P(b), A2 = P(a.map((v, i) => v + off[i])), B2 = P(b.map((v, i) => v + off[i]));
    const m = [(A2[0] + B2[0]) / 2, (A2[1] + B2[1]) / 2], e = Math.min(1, k * 2), g = Math.max(0, k * 2 - 1);
    const L = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
    const a3 = L(m, A2, g), b3 = L(m, B2, g);
    const dx = B2[0] - A2[0], dy = B2[1] - A2[1], n = Math.hypot(dx, dy) || 1, tx = (dx / n) * 9, ty = (dy / n) * 9, w = 3.2;
    const head = (q, s) => `<path class="fill" d="M${f(q[0])} ${f(q[1])}L${f(q[0] + s * tx - (ty / 9) * w)} ${f(q[1] + s * ty + (tx / 9) * w)}L${f(q[0] + s * tx + (ty / 9) * w)} ${f(q[1] + s * ty - (tx / 9) * w)}Z"/>`;
    return line(A, L(A, A2, e * 1.08), 'faint') + line(B, L(B, B2, e * 1.08), 'faint') + (g > 0 ? line(a3, b3) + head(a3, 1) + head(b3, -1) : '') +
      (g > 0.5 ? `<g opacity="${f(g * 2 - 1)}">${text(m[0] + place[0], m[1] + place[1], label, 'num', place[2])}</g>` : '');
  }
  const ring = (r, k, cls) => {
    let d = ''; const n = 96, end = Math.round(n * k);
    for (let i = 0; i <= end; i++) { const a = (i / n) * Math.PI * 2 - Math.PI / 2; const q = P([Math.cos(a) * r, 0.01, Math.sin(a) * r].map((v, j) => v)); d += (i ? 'L' : 'M') + f(q[0]) + ' ' + f(q[1]); }
    return `<path class="${cls}" d="${d}"/>`;
  };

  function body() {
    let o = dimension([-0.476, 0.02, -0.55], [0.476, 0.02, -0.55], [0, 0, -0.42], view.dimW, '95.2 mm', [0, 24, 'middle']);
    o += dimension([-0.44, 0.02, -0.707], [-0.44, 0.02, 0.495], [-0.3, 0, 0], view.dimL, '120.2 mm', innerWidth < 800 ? [-4, -16, 'middle'] : [14, -8, 'start']);
    o += dimension([0.3, 0, -0.707], [0.3, 0.444, -0.707], [0, 0, -0.14], view.dimH, '44.4 mm', innerWidth < 800 ? [0, -52, 'middle'] : [-14, 6, 'end']);
    if (view.turn > 0) {
      const k = view.turn, c = P([0, 0.01, 0]);
      // Rings are drawn in the robot's frame; a full circle looks the same however far it has turned.
      o += ring(0.84, k, 'dash') + ring(0.72, k, 'green');
      const big = P([0, 0.01, -0.84]), r = Math.abs(big[1] - c[1]) || Math.hypot(big[0] - c[0], big[1] - c[1]);
      if (k > 0.9) {
        const R = Math.hypot(big[0] - c[0], big[1] - c[1]);
        o += text(c[0], c[1] - R - 12, 'limit 84 mm', 'num') + text(c[0], c[1] + R + 34, 'robot 72 mm', 'num greentext');
      }
    }
    return o;
  }

  function brain() {
    let o = '';
    if (view.board > 0) {
      const b = MODS[pick.mod] || [-31, -50, 31, 39.4];
      const c = [[b[0], b[1]], [b[2], b[1]], [b[2], b[3]], [b[0], b[3]]].map(([x, z]) => P([x / 100, Y + (pick.mod === 'board' ? 0 : 0.03), z / 100], 'pcb'));
      o += `<path class="outline" opacity="${f(view.board)}" d="M${c.map((q) => f(q[0]) + ' ' + f(q[1])).join('L')}Z"/>`;
    }
    if (view.pins > 0) {
      const nets = PIN_NETS[pick.pin], q = (x, z) => P([x / 100, Y, z / 100], 'pcb');
      const k = Math.abs(q(10, 0)[0] - q(0, 0)[0]) / 10; // pixels per mm
      o += `<g opacity="${f(view.pins)}">`;
      for (const n of nets) {
        for (const [x1, z1, x2, z2, top] of TRACKS[n]) o += `<path class="track${top ? '' : ' back'}" style="stroke-width:${f(Math.max(2, k * 0.5))}px" d="M${q(x1, z1).map(f).join(' ')}L${q(x2, z2).map(f).join(' ')}"/>`;
        for (const [x, z] of PADS[n]) { const c = q(x, z); o += `<circle class="pad" cx="${f(c[0])}" cy="${f(c[1])}" r="${f(Math.max(3, k * 0.9))}"/>`; }
      }
      for (const [g, x, z, net] of PINS) {
        const c = q(x, z), on = nets.includes(net);
        if (!on) o += `<circle class="pin" cx="${f(c[0])}" cy="${f(c[1])}" r="${f(Math.max(1.6, k * 0.5))}"/>`;
        else o += text(c[0] + (x < 0 ? 1 : -1) * k * 2.2, c[1] + 5, g, 'num gpio', x < 0 ? 'start' : 'end');
      }
      o += '</g>';
    }
    return o;
  }

  // The map: every wall found so far, drawn as the robot would keep it in memory.
  const map = $('#map'), C = 10, mapX = (x) => (x / 1.8 + 0.5) * C, mapY = (z) => (z / 1.8 + 7.5) * C;
  map.innerHTML = `<rect width="80" height="80"/>` + course.walls.map((w) => { const h = w.w > w.d, x = mapX(w.x), y = mapY(w.z); return `<path d="M${h ? x - 5 : x} ${h ? y : y - 5}${h ? 'h10' : 'v10'}"/>`; }).join('') + '<polyline/><g><path d="M-2.6 3V-1.4L-1.2-3.4H1.2L2.6-1.4V3Z"/></g>';
  const mapWalls = [...map.querySelectorAll(':scope>path')], mapWay = map.querySelector('polyline'), mapBot = map.querySelector('g'), counts = $$('[data-found]');
  let known = -1;
  const way = Array.from({ length: 301 }, (_, i) => { const p = course.pose(i / 300); return f(mapX(p.x)) + ',' + f(mapY(p.z)); });

  function sight() {
    let o = '';
    SENSORS.forEach((s, i) => {
      const d = stage.sense[i] * Math.min(1, view.beam), mm = Math.round(d * 100);
      outs[s.key].textContent = view.beam > 0.02 ? `${mm} mm` : '0 mm';
      if (view.beam < 0.05 || view.hh > 3.2) return;
      const e = P([s.p[0] + s.d[0] * d, s.p[1], s.p[2] + s.d[1] * d]), c = P(s.p);
      const m = [c[0] + (e[0] - c[0]) * 0.6, c[1] + (e[1] - c[1]) * 0.6];
      o += `<circle class="hit" cx="${f(e[0])}" cy="${f(e[1])}" r="4"/>`;
      if (Math.hypot(e[0] - c[0], e[1] - c[1]) > 60) o += text(m[0], m[1] - 8, mm, 'num small');
    });
    const p = course.pose(view.drive);
    let n = 0;
    course.walls.forEach((w, i) => { const on = view.beam > 0.5 || view.drive > 0.01 ? w.seen <= view.drive : false; if (on) n++; mapWalls[i].style.opacity = on ? 1 : 0; });
    if (n !== known) { known = n; counts.forEach((c) => { c.textContent = n; }); }
    mapWay.setAttribute('points', way.slice(0, Math.round(view.drive * 300) + 1).join(' '));
    mapBot.setAttribute('transform', `translate(${f(mapX(p.x))} ${f(mapY(p.z))}) rotate(${f((-p.yaw * 180) / Math.PI)})`);
    return o;
  }

  const active = { body: [12.3, 16], brain: [16.8, 20.1], sight: [20.9, 24.3] };
  const draw = { body, brain, sight };
  return {
    update(t) {
      for (const k in draw) {
        const on = t > active[k][0] && t < active[k][1];
        if (on) { svg[k].innerHTML = draw[k](); svg[k].style.top = `${-svg[k].parentElement.getBoundingClientRect().top}px`; }
        else if (svg[k].firstChild) svg[k].innerHTML = '';
      }
    },
  };
}

// Lists that light something up in the model. Works by click, tap or keyboard; on a mouse, also by pointing at the model.
export function buildPickers(stage) {
  const choose = (list, key) => {
    const ul = $(`[data-picker="${list}"]`), out = ul.parentElement.querySelector('.pick-out');
    if (list === 'cable' && pick.cable === key) key = '';
    if (pick[list] === key && out.innerHTML) return;
    pick[list] = key;
    for (const b of ul.querySelectorAll('button')) {
      const on = b.dataset.k === key;
      b.setAttribute('aria-pressed', on);
      if (on) { out.innerHTML = b.parentElement.querySelector('.info').innerHTML; if (ul.scrollWidth > ul.clientWidth + 4) ul.scrollTo({ left: b.parentElement.offsetLeft - 20, behavior: 'smooth' }); }
    }
    if (!key) out.innerHTML = out.dataset.empty || '';
    if (list === 'mod') {
      const m = MODS[key];
      if (m) gsap.to(fx, { x: (m[0] + m[2]) / 200, z: (m[1] + m[3]) / 200, r: Math.hypot(m[2] - m[0], m[3] - m[1]) / 200, on: 1, duration: 0.45, ease: 'power2.out', overwrite: 'auto' });
      else gsap.to(fx, { on: 0, duration: 0.4, ease: 'power2.out', overwrite: 'auto' });
    }
    if (list === 'cable') { if (key) fx.cable = +key; gsap.to(fx, { pick: key ? 1 : 0, duration: 0.3, overwrite: 'auto' }); }
    if (list === 'pin') fx.r += 1e-7; // redraw the tracks
  };
  $$('[data-picker]').forEach((ul) => {
    ul.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) choose(ul.dataset.picker, b.dataset.k); });
    if (matchMedia('(hover: hover)').matches && ul.dataset.picker !== 'cable') ul.addEventListener('pointerover', (e) => { const b = e.target.closest('button'); if (b) choose(ul.dataset.picker, b.dataset.k); });
  });
  choose('mod', 'board'); choose('pin', 'i2c');
  $('[data-picker="cable"]').parentElement.querySelector('.pick-out').innerHTML = $('[data-picker="cable"]').parentElement.querySelector('.pick-out').dataset.empty;

  // Pointing at the board itself.
  const brain = $('#brain .stage');
  const at = (e, el) => { const r = el.getBoundingClientRect(); return [e.clientX, e.clientY]; };
  const moduleAt = (e) => {
    if (view.board < 0.9 || e.target.closest('.panel')) return;
    const [x, z] = stage.unproject(...at(e, brain), 0.37).map((v) => v * 100);
    const hit = Object.keys(MODS).find((k) => MODS[k] && x > MODS[k][0] && x < MODS[k][2] && z > MODS[k][1] && z < MODS[k][3]);
    if (hit) choose('mod', hit); else if (e.type === 'click') choose('mod', 'board');
    brain.style.cursor = hit ? 'pointer' : '';
  };
  brain.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') moduleAt(e); });
  brain.addEventListener('click', moduleAt);

  // Tapping a cable: the nearest wire on screen, within a finger's width.
  $('#wiring .stage').addEventListener('click', (e) => {
    if (view.cables < 0.9 || e.target.closest('.panel')) return;
    let best = 24, hit = '';
    for (const [c, , q] of WIRES) for (let i = 0; i < q.length; i += 3) {
      const [x, y] = stage.project('cables', [q[i] / 100, q[i + 1] / 100, q[i + 2] / 100]);
      const d = Math.hypot(x - e.clientX, y - e.clientY);
      if (d < best) { best = d; hit = String(c); }
    }
    if (hit !== pick.cable) choose('cable', hit);
  });
}
