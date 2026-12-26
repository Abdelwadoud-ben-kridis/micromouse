import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { boxes, createScene, fx, parts, ROWS, view } from './scene.js';
import { course } from './course.js';
import { buildDrawings, buildPickers } from './drawings.js';
import { startPower } from './power.js';
import { linkNav, startNav } from './nav.js';
import { startPhysics } from './physics.js';
import { startMaze } from './maze.js';
import { countCost, startCost } from './cost.js';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

const html = document.documentElement;
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];

// Each section starts on its own, so a fault in one can never stop the others.
for (const start of [startNav, startPower, startPhysics, startMaze, startCost]) { try { start(); } catch (e) { console.error(e); } }

if (html.classList.contains('live')) startLive().catch((e) => { console.warn('3D view unavailable, showing the still renders.', e); goStill(); });
else goStill();

// Changing the motion setting switches versions cleanly.
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', () => location.reload());

// ---------------------------------------------------------------- stills
function goStill() {
  ScrollTrigger.getAll().forEach((t) => t.kill());
  html.classList.remove('live', 'ready');
  html.classList.add('still');
  $$('.picker button').forEach((b) => { b.disabled = true; });
  $$('.panel, .hero-pin').forEach((el) => { el.style.opacity = ''; });
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('seen'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
  $$('.plate').forEach((p) => io.observe(p));
}

// ---------------------------------------------------------------- live
// Where each step's leader line points: part group and a point on it, in units of 100 mm.
const ANCHORS = {
  1: ['hatch', [0.12, 0.22, 0.49]],
  2: ['lid', [-0.36, 0.4, 0.1]],
  3: ['pcb', [0.27, 0.352, -0.45]],
  4: ['cables', [0.12, 0.25, -0.42]],
  5: ['battery', [0.0, 0.29, 0.3]],
  6: ['wheelL', [-0.45, 0.24, 0.0]],
  7: ['tofF', [0.0, 0.25, -0.69]],
  8: ['tub', [0.475, 0.2, 0.3]],
};
// The final drawing is seen from another side, so some parts are pointed at elsewhere.
const FINAL_ANCHORS = { ...ANCHORS, 2: ['lid', [0.12, 0.38, -0.6]], 3: ['pcb', [0.3, 0.35, -0.42]], 8: ['tub', [0.02, 0.13, -0.707]] };
const OVERVIEW = 9;
const FIRST = 1.9;                       // timeline time at which step 1 starts
const at = (step) => FIRST + (step - 1);
const END = at(OVERVIEW) + 1.5;            // 11.4, where the body section takes over

async function startLive() {
  const lite = matchMedia('(pointer: coarse)').matches || Math.min(screen.width, innerWidth) < 800;
  const stage = createScene($('#scene'), { lite });

  // Progress is drawn as a dimension line that fills in.
  const bar = $('.load'), fill = $('.load-line i'), num = $('.load b');
  await stage.load((p) => {
    const n = Math.round(p * 100);
    fill.style.transform = `scaleX(${p})`; num.textContent = n; bar.setAttribute('aria-valuenow', n);
  });
  html.classList.add('ready');
  bar.setAttribute('aria-hidden', 'true');

  stage.resize();
  const tl = buildTeardown();
  const intro = buildIntro();
  const overlay = buildOverlay(stage);

  // Scroll position -> timeline time. Each section owns a stretch of the timeline (data-time="start,end");
  // while one section scrolls off and the next scrolls on, time runs across the gap between them.
  const main = $('main');
  let track = [];
  const measure = () => {
    const vh = $('.stage').clientHeight, top0 = main.getBoundingClientRect().top + scrollY;
    track = [[top0, 0]];
    for (const el of $$('[data-time]')) {
      const [t0, t1] = el.dataset.time.split(',').map(Number), r = el.getBoundingClientRect(), y = r.top + scrollY;
      if (el.id !== 'teardown') track.push([y - (el.previousElementSibling.classList.contains('flat') ? vh : 0), t0]);
      track.push([y + r.height - vh, t1]);
    }
  };
  const lerpTable = (x, i, o) => {
    let k = 1; while (k < track.length - 1 && track[k][i] < x) k++;
    const a = track[k - 1], b = track[k];
    return a[o] + (b[o] - a[o]) * gsap.utils.clamp(0, 1, (x - a[i]) / (b[i] - a[i] || 1));
  };
  const timeAt = (y) => lerpTable(y, 0, 1), scrollFor = (t) => lerpTable(t, 1, 0);
  measure();

  const play = { t: 0 };
  const follow = (y, now) => gsap.to(play, { t: timeAt(y), duration: now ? 0 : 0.7, ease: 'power3', overwrite: true, onUpdate: () => tl.time(play.t) });
  const st = ScrollTrigger.create({
    trigger: main, start: 'top top', end: 'bottom bottom',
    onRefresh: () => { measure(); follow(scrollY, true); },
    onUpdate: (s) => { if (s.scroll() > 20) intro.timeScale(3); follow(s.scroll()); },
  });
  const go = (step) => window.scrollTo({ top: scrollFor(at(step) + (step === OVERVIEW ? 1.4 : 0.62)), behavior: 'smooth' });
  $$('[data-go]').forEach((b) => b.addEventListener('click', () => go(+b.dataset.go)));
  for (const a of $$('a[href="#teardown"]')) a.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({ top: scrollFor(1.25), behavior: 'smooth' });
    $('#teardown').setAttribute('tabindex', '-1'); $('#teardown').focus({ preventScroll: true });
  });

  // The canvas rests whenever a flat section covers the whole window.
  const flats = $$('.flat'), closing = $('#closing');
  let covered = false, turning = false;
  const look = () => {
    const H = innerHeight;
    covered = flats.some((f) => { const r = f.getBoundingClientRect(); return r.top <= 0 && r.bottom >= H; });
    const c = closing.getBoundingClientRect();
    turning = c.top < H && c.bottom > 0;
  };
  addEventListener('scroll', look, { passive: true }); look();

  let w = innerWidth, h = $('#scene').clientHeight;
  addEventListener('resize', () => {
    if (innerWidth === w && $('#scene').clientHeight === h) return;
    w = innerWidth; h = $('#scene').clientHeight;
    stage.resize(); ScrollTrigger.refresh(); look();
  });
  document.fonts.ready.then(() => stage.resize());

  const drawings = buildDrawings(stage);
  buildPickers(stage);
  gsap.ticker.add((_, dt) => {
    if (covered) return;
    if (turning && tl.time() > 40.2) { if (!held) view.spin += Math.min(dt, 50) * 0.012; }
    else if (view.spin) { // ease back to where the timeline expects the camera
      const rest = Math.round(view.spin / 360) * 360 - view.spin;
      view.spin = Math.abs(rest) < 0.1 ? 0 : view.spin + rest * Math.min(1, dt * 0.008);
    }
    if (view.count < 9 || tl.time() > 36.2) fx.raise = 0;
    if (view.flow > 0.01) fx.phase = (fx.phase + Math.min(dt, 50) * 0.0011) % 1000;
    if (stage.render()) { overlay.update(tl.time()); drawings.update(tl.time()); countCost(view.count); }
  });
  // At the end the robot can be turned by hand: drag it, or use the arrow keys.
  let held = false, px = 0;
  const grip = $('.close-view');
  grip.addEventListener('pointerdown', (e) => { if (e.button) return; held = true; px = e.clientX; grip.setPointerCapture(e.pointerId); });
  grip.addEventListener('pointermove', (e) => { if (held) { view.spin += (e.clientX - px) * 0.45; px = e.clientX; } });
  for (const n of ['pointerup', 'pointercancel']) grip.addEventListener(n, () => { held = false; });
  grip.addEventListener('keydown', (e) => { const d = { ArrowLeft: -12, ArrowRight: 12 }[e.key]; if (d) { e.preventDefault(); gsap.to(view, { spin: view.spin + d, duration: 0.25, overwrite: 'auto' }); } });

  // Pointing at a price lifts that part.
  $$('#cost tbody tr').forEach((tr, i) => {
    const lift = (on) => { if (on && view.count >= 9) { if (fx.row !== i) fx.raise = 0; fx.row = i; } else if (on || fx.row !== i) return; gsap.to(fx, { raise: on ? 1 : 0, duration: 0.3, ease: 'power2.out', overwrite: true }); };
    tr.addEventListener('pointerenter', () => lift(true)); tr.addEventListener('pointerleave', () => lift(false));
    tr.addEventListener('focusin', () => lift(true)); tr.addEventListener('focusout', () => lift(false));
  });

  const jumpTo = (t, el) => {
    if (t !== 0) intro.progress(1);
    const y = el ? el.getBoundingClientRect().top + scrollY : scrollFor(t);
    window.scrollTo({ top: y, behavior: 'instant' });
    follow(y, true); tl.time(timeAt(y)); look();
  };
  linkNav(jumpTo);
  if (location.search.includes('debug')) window.__mm = { go: (t) => { intro.progress(1); window.scrollTo(0, scrollFor(t)); follow(scrollFor(t), true); tl.time(t); look(); }, stage, tl, intro, st, view, fx, parts, timeAt };
}

// Light sweeps across, then the robot drives one cell forward and the floor lights up under it.
function buildIntro() {
  return gsap.timeline()
    .to(view, { sweepOn: 1, duration: 0.7, ease: 'sine.out' }, 0.1)
    .to(view, { sweep: 1, duration: 2.1, ease: 'sine.inOut' }, 0.1)
    .to(view, { sweepOn: 0, duration: 0.8, ease: 'sine.in' }, 1.5)
    .to(view, { light: 1, duration: 1.7, ease: 'sine.inOut' }, 1.2)
    .to(view, { reveal: 9, duration: 3, ease: 'power1.inOut' }, 1.9)
    .to(view, { robotZ: 0, duration: 2.1, ease: 'power2.inOut' }, 2.0);
}

// Parts that travel together with another one.
const WITH = { pcb: ['esp', 'mpu', 'drv'], motorL: ['capL'], motorR: ['capR'] };

// One scrubbed timeline. Every part starts at 0,0,0 and only this timeline moves it,
// so scrolling back to the top puts each one exactly where it was.
function buildTeardown() {
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.inOut', duration: 0.6 } });
  const move = (key, to, t, duration = 0.6) => [key, ...(WITH[key] || [])].forEach((k) => tl.to(parts[k].position, { ...to, duration }, t));
  const cam = (to, t, duration = 0.75) => tl.to(view, { ...to, duration, ease: 'sine.inOut' }, t);

  tl.to('.hero-pin', { opacity: 0, duration: 0.4, ease: 'none' }, 0.04);

  // From the opening shot to the workbench.
  cam({ region: 1, az: 62, el: 24, ty: 0.22, hw: 0.95, hh: 0.8 }, 0.1, 1.1);
  tl.to(view, { lift: 1.0, duration: 0.8 }, 1.0);

  // 1. Hatch: straight back.
  cam({ az: 146, el: 20, tz: 0.35, hw: 1.0, hh: 0.8 }, at(1) - 0.15);
  move('hatch', { z: 0.62 }, at(1) + 0.15);

  // 2. Lid: six screws drop out, then it lifts. Colour arrives with it.
  cam({ az: 214, el: 30, tz: 0, ty: 0.5, hw: 1.05, hh: 1.15 }, at(2) - 0.15);
  move('bodyScrews', { y: -0.5 }, at(2), 0.4);
  move('lid', { y: 1.0 }, at(2) + 0.2, 0.6);
  tl.to(view, { open: 1, duration: 0.7, ease: 'sine.inOut' }, at(2) + 0.2);

  // 3. Circuit board.
  cam({ az: 318, el: 42, ty: 0.75, hw: 0.95, hh: 0.8 }, at(3) - 0.15);
  move('pcb', { y: 0.7 }, at(3) + 0.1);
  move('lid', { y: 2.6 }, at(3) - 0.05);

  // 4. Cables, with the 5 V converter.
  cam({ az: 382, el: 40, ty: 0.5, hw: 0.95, hh: 0.8 }, at(4) - 0.15);
  move('pcb', { y: 1.9 }, at(4) - 0.05);
  move('lid', { y: 3.6 }, at(4) - 0.05);
  move('cables', { y: 0.66 }, at(4) + 0.15);
  move('buck', { y: 0.26 }, at(4) + 0.2);

  // 5. Battery: shield up, battery out through the hatch opening.
  cam({ az: 506, el: 30, ty: 0.32, tz: 0.55, hw: 1.15, hh: 0.9 }, at(5) - 0.15);
  move('cables', { y: 1.7 }, at(5) - 0.1);
  move('buck', { y: 1.35 }, at(5) - 0.1);
  move('pcb', { y: 2.7 }, at(5) - 0.05);
  move('hatch', { z: 1.45 }, at(5));
  move('shield', { y: 0.38 }, at(5) + 0.1, 0.4);
  move('battery', { z: 0.72 }, at(5) + 0.25, 0.55);

  // 6. Motors and wheels: wheels off sideways, motors straight up.
  cam({ az: 574, el: 30, tz: 0, ty: 0.32, hw: 1.2, hh: 0.8 }, at(6) - 0.15);
  move('wheelL', { x: -0.42 }, at(6) + 0.1, 0.45);
  move('wheelR', { x: 0.42 }, at(6) + 0.1, 0.45);
  move('motorL', { y: 0.36 }, at(6) + 0.25, 0.5);
  move('motorR', { y: 0.36 }, at(6) + 0.25, 0.5);
  move('shield', { y: 2.2 }, at(6) - 0.1);
  move('buck', { y: 2.4 }, at(6) - 0.1);
  move('cables', { y: 2.4 }, at(6) - 0.1);

  // 7. Sensors: up out of their slots, then outward the way each one looks.
  cam({ az: 690, el: 30, tz: -0.35, ty: 0.35, hw: 1.05, hh: 0.75 }, at(7) - 0.15);
  const out = { tofF: [0, -1], tofL45: [-0.71, -0.71], tofR45: [0.71, -0.71], tofL90: [-1, 0], tofR90: [1, 0] };
  for (const k in out) {
    move(k, { y: 0.22 }, at(7) + 0.05, 0.32);
    move(k, { x: out[k][0] * 0.34, z: out[k][1] * 0.34 }, at(7) + 0.33, 0.42);
  }

  // 8. Tub: everything else rises out of the picture and the lower shell is left. Skids drop away from it.
  for (const k of ['wheelL', 'wheelR', 'motorL', 'motorR', 'battery', 'hatch', ...Object.keys(out)]) move(k, { y: 1.9 }, at(8) - 0.12, 0.62);
  cam({ az: 762, el: 10, tz: 0, ty: 0.1, hw: 1.15, hh: 0.75 }, at(8) - 0.15);
  move('skids', { y: -0.24 }, at(8) + 0.15);
  move('bodyScrews', { y: -0.62 }, at(8));

  // 9. The whole exploded drawing.
  const o = at(9) - 0.1;
  cam({ az: 758, el: 16, tz: 0.12, ty: 1.28, hw: 1.55, hh: 2.12 }, o, 0.9);
  move('lid', { y: 2.75 }, o, 0.8);
  move('pcb', { y: 2.1 }, o, 0.8);
  move('cables', { y: 1.5 }, o, 0.8);
  move('buck', { y: 1.32 }, o, 0.8);
  move('shield', { y: 1.12 }, o, 0.8);
  move('battery', { y: 0.75, z: 0.5 }, o, 0.8);
  move('hatch', { y: 0, z: 1.1 }, o, 0.8);
  for (const k of ['wheelL', 'wheelR']) move(k, { y: 0 }, o, 0.8);
  for (const k of ['motorL', 'motorR']) move(k, { y: 0.36 }, o, 0.8);
  for (const k in out) move(k, { y: 0.22 }, o, 0.8);

  moreSections(tl, move, cam, out);

  // Text panels: plain fades, never two at once.
  $$('#teardown .panel').forEach((el) => {
    const s = +el.dataset.step;
    const a = s === 0 ? 0.6 : at(s) + 0.08, b = s === 0 ? at(1) - 0.2 : at(s) + 0.88;
    tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: 'none', immediateRender: false }, a);
    if (s !== OVERVIEW) tl.to(el, { opacity: 0, duration: 0.12, ease: 'none' }, b - 0.12);
    else tl.to(el, { opacity: 0, duration: 0.15, ease: 'none' }, END);
  });
  $$('.panel[data-show]').forEach((el) => {
    const [a, b] = el.dataset.show.split(',').map(Number);
    tl.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.14, ease: 'none', immediateRender: false }, a);
    if (b) tl.to(el, { opacity: 0, duration: 0.12, ease: 'none' }, b - 0.12);
  });
  tl.fromTo('.mapbox', { opacity: 0 }, { opacity: 1, duration: 0.15, ease: 'none' }, 21.1).to('.mapbox', { opacity: 0, duration: 0.12, ease: 'none' }, 22.95);
  $$('.live [data-in]').forEach((el) => tl.fromTo(el, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.3, ease: 'none', immediateRender: true }, +el.dataset.in));
  tl.set({}, {}, 40.8);
  return tl;
}

// Sections 3 to 6 and 12. Section times match data-time in index.html.
function moreSections(tl, move, cam, out) {
  const show = (to, t, duration = 0.6, ease = 'sine.inOut') => tl.to(view, { ...to, duration, ease }, t);
  const all = Object.keys(parts);
  const home = (t, d) => all.forEach((k) => move(k, { x: 0, y: 0, z: 0 }, t, d));

  // 3. The body. Everything comes back together, then gets measured.
  home(11.45, 0.8);
  show({ lift: 0, open: 0 }, 11.5, 0.8);
  cam({ az: 752, el: 58, tx: 0, ty: 0.15, tz: -0.08, hw: 0.95, hh: 0.92 }, 11.45, 0.9);
  show({ dimW: 1 }, 12.45, 0.4); show({ dimL: 1 }, 12.6, 0.4);
  show({ dimW: 0, dimL: 0 }, 13.2, 0.15, 'none');
  cam({ az: 810, el: 5, ty: 0.24, hw: 0.92, hh: 0.55 }, 13.25, 0.6);
  show({ dimH: 1 }, 13.8, 0.35);
  show({ dimH: 0 }, 14.35, 0.12, 'none');
  cam({ az: 900, el: 80, ty: 0, tz: 0, hw: 1.0, hh: 1.0 }, 14.4, 0.6);
  show({ turn: 1 }, 14.9, 0.25);
  show({ yaw: Math.PI * 2 }, 15.0, 0.75, 'power1.inOut');
  show({ turn: 0 }, 15.8, 0.12, 'none');

  // 4. The brain. The lid slides away, the rest sinks out of sight, the board stays.
  tl.set(view, { yaw: 0 }, 15.95);
  move('lid', { y: 0.9 }, 15.95, 0.35);
  move('lid', { z: 7 }, 16.2, 0.6);
  show({ floor: 0, open: 1 }, 16.0, 0.4);
  all.filter((k) => !['lid', 'pcb', ...WITH.pcb].includes(k)).forEach((k) => move(k, { y: -5 }, 16.25, 0.75));
  cam({ az: 892, el: 62, ty: 0.36, tz: -0.05, hw: 0.42, hh: 0.5 }, 16.1, 0.9);
  show({ board: 1 }, 16.9, 0.2);
  show({ board: 0 }, 18.25, 0.15);
  cam({ az: 900, el: 84, tz: -0.06, hw: 0.42, hh: 0.52 }, 18.2, 0.5);
  show({ pins: 1 }, 18.6, 0.2);
  show({ pins: 0 }, 19.95, 0.12, 'none');

  // 5. How it sees. Robot whole again, a dark maze rises, then it drives 22 cells and the lasers find the walls.
  const [mx, mz] = course.mid, { x: ex, z: ez } = course.end;
  home(20.0, 0.75);
  show({ floor: 1, open: 0 }, 20.3, 0.5);
  cam({ az: 922, el: 50, tx: 0, ty: 0.1, tz: -0.75, hw: 1.75, hh: 1.75 }, 20.0, 1.0);
  show({ walls: 1 }, 20.55, 0.45, 'power2.inOut');
  show({ beam: 1 }, 21.05, 0.2, 'power1.out');
  tl.set(view, { follow: 1 }, 21.0);
  show({ hw: 2.5, hh: 2.35, el: 56, tz: -0.5 }, 21.25, 0.5);
  tl.to(view, { drive: 1, duration: 1.85, ease: 'sine.inOut' }, 21.25);
  // Then the camera rises until the whole maze is in view: lit walls are known, dark ones are not.
  show({ follow: 0, tx: mx, tz: mz + (innerWidth < 800 ? -1.3 : 0.4), hw: 7.5, hh: 7.3, el: 66, az: 900 }, 23.05, 0.5);
  show({ beam: 0 }, 24.05, 0.15);

  // 6. Wiring. Lid and board lift off, wires grow from the board plugs outwards.
  show({ walls: 0 }, 24.1, 0.35);
  tl.set(view, { wires: 0 }, 24.15);
  move('lid', { y: 4.4 }, 24.3, 0.7);
  move('pcb', { y: 4.0 }, 24.4, 0.65);
  show({ open: 1, floor: 0.4 }, 24.4, 0.6);
  // The robot is still in the middle of the maze; the camera meets it there.
  cam({ az: 1104, el: 44, tx: ex, ty: 0.18, tz: ez - 0.06, hw: 0.72, hh: 0.62 }, 24.1, 0.95);
  tl.to(view, { wires: 1, duration: 1.6, ease: 'sine.inOut' }, 25.1);
  show({ cables: 1 }, 26.6, 0.15);
  show({ cables: 0 }, 27.6, 0.1);

  // 7. Power. Same open robot; the wires go dark and the current shows.
  cam({ az: 1128, el: 50, tz: ez - 0.14, ty: 0.18, hw: 0.68, hh: 0.62 }, 27.65, 0.8);
  show({ flow: 1, floor: 0 }, 27.8, 0.4);
  cam({ az: 1150, el: 56 }, 28.5, 1.2);
  show({ flow: 0 }, 29.9, 0.1);

  // Behind the flat sections: the robot is put away and the parts wait beyond the edge of the light.
  const gone = 30.8;
  all.forEach((k) => tl.set(parts[k].position, { x: 0, y: -5, z: 0 }, gone));
  tl.set(view, { shade: 0, drive: 0, robotZ: 0, open: 0, floor: 1, tz: 0.02, tx: 0.06, ty: 0.05, az: 1260, el: 52, hw: 1.42, hh: 1.12 }, gone);

  // 11. Parts and cost. Everything that was bought slides in and is laid out, in the order of the list.
  const lay = {
    motorL: [-0.98, -0.86], motorR: [-0.42, -0.86], wheelL: [0.08, -0.86], wheelR: [0.4, -0.86],
    esp: [-0.98, -0.12], drv: [-0.5, -0.12], mpu: [-0.12, -0.12],
    tofL90: [-1.12, 0.42], tofL45: [-0.76, 0.42], tofF: [-0.4, 0.42], tofR45: [-0.04, 0.42], tofR90: [0.32, 0.42],
    buck: [-1.05, 0.9], battery: [-0.45, 0.92], cables: [0.92, 0.06],
  };
  const rows = ROWS;
  const FIRST_ROW = 32.3, EACH = 0.36;
  rows.forEach((keys, i) => keys.forEach((k, n) => {
    const b = boxes[k], x = lay[k][0] - (b.min.x + b.max.x) / 2, z = lay[k][1] - (b.min.z + b.max.z) / 2, t = FIRST_ROW + i * EACH + n * 0.03;
    tl.set(parts[k].position, { x, y: 0.004 - b.min.y, z: z - 6.5 }, gone + 0.05);
    tl.to(parts[k].position, { z, duration: 0.42, ease: 'power3.out' }, t);
  }));
  tl.to(view, { count: rows.length, duration: rows.length * EACH, ease: 'none' }, FIRST_ROW + 0.12);

  // 12. Closing. The same parts rise, line up over the printed body, and the robot closes.
  const up = { tofL90: [-0.34, 0.75, 0], tofR90: [0.34, 0.75, 0], tofL45: [-0.24, 0.75, -0.24], tofR45: [0.24, 0.75, -0.24], tofF: [0, 0.75, -0.34],
    motorL: [0, 0.8, 0], motorR: [0, 0.8, 0], wheelL: [-0.5, 0, 0], wheelR: [0.5, 0, 0], battery: [0, 0.75, 0.6], buck: [0, 1.0, 0], cables: [0, 1.35, 0], esp: [0, 2.05, 0], drv: [0, 2.05, 0], mpu: [0, 2.05, 0] };
  cam({ az: 1330, el: 20, tx: 0, tz: 0, ty: 1.42, hw: 1.3, hh: 1.95 }, 36.25, 1.1);
  show({ shade: 1 }, 36.9, 0.5);
  Object.keys(up).forEach((k, i) => { const [x, y, z] = up[k]; tl.to(parts[k].position, { y, duration: 0.7, ease: 'power2.inOut' }, 36.4 + i * 0.02); tl.to(parts[k].position, { x, z, duration: 0.8, ease: 'power2.inOut' }, 36.55 + i * 0.02); });
  for (const k of ['tub', 'skids']) tl.fromTo(parts[k].position, { y: -1.6 }, { y: 0, duration: 0.8, ease: 'power2.out', immediateRender: false }, 36.5);
  for (const [k, y] of [['capL', 1.0], ['capR', 1.0], ['shield', 1.55], ['pcb', 1.85], ['lid', 2.7]]) tl.fromTo(parts[k].position, { y: y + 3 }, { y, duration: 0.8, ease: 'power2.out', immediateRender: false }, 36.6);
  tl.fromTo(parts.hatch.position, { y: 0, z: 5 }, { z: 1.2, duration: 0.8, ease: 'power2.out', immediateRender: false }, 36.6);
  show({ open: 1 }, 36.5, 0.6);
  // Down into place, from the inside out.
  const order = [['motorL', 'motorR'], ['capL', 'capR'], ['wheelL', 'wheelR'], ['tofL90', 'tofL45', 'tofF', 'tofR45', 'tofR90'], ['buck'], ['cables'], ['battery'], ['shield'], ['pcb', 'esp', 'mpu', 'drv'], ['hatch'], ['lid']];
  order.forEach((keys, i) => keys.forEach((k) => tl.to(parts[k].position, { x: 0, y: 0, z: 0, duration: 0.5, ease: 'power2.inOut' }, 37.7 + i * 0.16)));
  tl.fromTo(parts.bodyScrews.position, { y: -0.7 }, { y: 0, duration: 0.3, immediateRender: false }, 39.45);
  // Closed again: the colour goes, light sweeps over the black shell, the maze lights up.
  cam({ az: 1474, el: 13, ty: 0.2, hw: 0.82, hh: 0.4 }, 38.7, 1.5);
  show({ region: 2 }, innerWidth < 800 ? 36.2 : 38.9, 1.2);
  show({ open: 0 }, 39.1, 0.6);
  tl.fromTo(view, { sweep: -1, sweepOn: 0 }, { sweepOn: 1, duration: 0.2, ease: 'sine.out', immediateRender: false }, 39.5);
  tl.to(view, { sweep: 1, duration: 0.8, ease: 'sine.inOut' }, 39.5);
  tl.to(view, { sweepOn: 0, duration: 0.25, ease: 'sine.in' }, 40.1);
}

// Leader line from the numbered balloon to the part, and the eight balloons of the final drawing.
function buildOverlay(stage) {
  const svg = $('.leaders'), leader = $('.leader'), tip = $('.tip'), lines = $('.overview-lines');
  const panels = $$('.panel').map((el) => ({ el, step: +el.dataset.step, balloon: el.querySelector('.balloon'), part: getComputedStyle(el).getPropertyValue('--part') }));
  const names = Object.fromEntries(panels.filter((p) => p.balloon).map((p) => [p.step, p.el.querySelector('h3').firstChild.textContent.trim()]));
  const marks = Object.keys(ANCHORS).map((k) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'mark'; b.textContent = k; b.dataset.go = k;
    b.setAttribute('aria-label', `Go back to part ${k}: ${names[k]}`);
    b.style.setProperty('--part', panels.find((p) => p.step === +k).part);
    $('.stage').append(b);
    const ns = 'http://www.w3.org/2000/svg';
    const path = lines.appendChild(document.createElementNS(ns, 'path')), dot = lines.appendChild(document.createElementNS(ns, 'circle'));
    dot.setAttribute('r', 3);
    return { k: +k, b, path, dot };
  });
  const clamp = gsap.utils.clamp;

  return {
    update(time) {
      const o = svg.getBoundingClientRect();
      let shown = 0;
      for (const p of panels) {
        const op = +p.el.style.opacity || 0;
        p.el.classList.toggle('on', op > 0.5);
        if (!p.balloon || op <= 0) continue;
        shown = op;
        const [part, pt] = ANCHORS[p.step];
        const [x, y] = stage.project(part, pt);
        const r = p.balloon.getBoundingClientRect();
        const cx = r.left - o.left + r.width / 2, cy = r.top - o.top + r.height / 2, R = r.width / 2;
        const narrow = innerWidth < 800;
        // A short straight shoulder, then a straight run to the part, as on a drawing.
        const sx = narrow ? cx : cx + R, sy = narrow ? cy - R : cy;
        const ex = narrow ? cx : sx + 28, ey = narrow ? sy - 14 : sy;
        // The line grows out of the balloon as the panel fades in.
        const L1 = Math.hypot(ex - sx, ey - sy), L2 = Math.hypot(x - ex, y - ey);
        leader.setAttribute('d', `M${sx} ${sy}L${ex} ${ey}L${x} ${y}`);
        leader.style.strokeDasharray = L1 + L2;
        leader.style.strokeDashoffset = (L1 + L2) * (1 - op);
        leader.style.stroke = tip.style.fill = p.part;
        tip.setAttribute('cx', x); tip.setAttribute('cy', y);
        tip.style.opacity = clamp(0, 1, op * 3 - 2);
      }
      leader.style.opacity = shown ? 1 : 0;
      if (!shown) tip.style.opacity = 0;

      const k = time > END ? clamp(0, 1, 1 - (time - END) / 0.1) : clamp(0, 1, (time - at(OVERVIEW) - 0.6) / 0.25);
      lines.style.opacity = k;
      if (k <= 0.02) { marks.forEach((m) => { m.b.style.visibility = 'hidden'; }); return; }
      const [W] = stage.size;
      const pts = marks.map((m) => { const [x, y] = stage.project(...FINAL_ANCHORS[m.k]); return { m, x, y }; });
      const left = innerWidth < 800 ? 26 : innerWidth * 0.4 + 26, right = W - (innerWidth < 800 ? 26 : 48);
      const mid = (left + right) / 2;
      // Balloons stand in a column on whichever side their part is nearer to, spaced so none overlap.
      const sides = [[], []];
      pts.sort((a, b) => a.x - b.x).forEach((p, i) => sides[i < 4 ? 0 : 1].push(p));
      sides.forEach((list, s) => {
        list.sort((a, b) => a.y - b.y);
        const GAP = 46, max = o.height * (innerWidth < 800 ? 0.52 : 0.95) - 20;
        list.forEach((p, i) => { p.by = Math.max(p.y, i ? list[i - 1].by + GAP : 26); });
        for (let i = list.length - 1; i >= 0; i--) list[i].by = Math.min(list[i].by, i === list.length - 1 ? max : list[i + 1].by - GAP);
        const xs = list.map((p) => p.x);
        const bx = s ? Math.min(right, Math.max(...xs, mid) + 110) : Math.max(left, Math.min(...xs, mid) - 110);
        for (const { m, x, y, by } of list) {
          m.b.style.visibility = 'visible'; m.b.style.opacity = k;
          m.b.style.transform = `translate(${bx}px,${by}px)`;
          m.path.setAttribute('d', `M${bx + (s ? -16 : 16)} ${by}L${bx + (s ? -30 : 30)} ${by}L${x} ${y}`);
          m.dot.setAttribute('cx', x); m.dot.setAttribute('cy', y);
        }
      });
    },
  };
}
