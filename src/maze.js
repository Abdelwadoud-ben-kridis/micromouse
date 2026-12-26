import { drive } from './physics.js';
// A 16 x 16 maze solved with flood fill. Pure logic first, drawing and buttons below.
const N = 16, DIRS = [[0, 1], [1, 0], [0, -1], [-1, 0]]; // north, east, south, west
const id = (x, y) => y * N + x, inside = (x, y) => x >= 0 && y >= 0 && x < N && y < N;
const GOAL = [id(7, 7), id(8, 7), id(7, 8), id(8, 8)];

export function makeMaze(rand = Math.random) {
  const w = new Uint8Array(N * N).fill(15); // one bit per wall
  const open = (x, y, d) => { const [dx, dy] = DIRS[d]; w[id(x, y)] &= ~(1 << d); w[id(x + dx, y + dy)] &= ~(1 << ((d + 2) % 4)); };
  // The goal is one open 2 x 2 room; the paths grow out of it and end up everywhere.
  open(7, 7, 0); open(7, 7, 1); open(8, 8, 2); open(8, 8, 3);
  const seen = new Set(GOAL), door = [[7, 7, 2], [8, 7, 1], [8, 8, 0], [7, 8, 3]][Math.floor(rand() * 4)];
  open(...door);
  const first = [door[0] + DIRS[door[2]][0], door[1] + DIRS[door[2]][1]];
  const stack = [first]; seen.add(id(...first));
  while (stack.length) {
    const [x, y] = stack[stack.length - 1];
    const go = [0, 1, 2, 3].filter((d) => { const a = x + DIRS[d][0], b = y + DIRS[d][1]; return inside(a, b) && !seen.has(id(a, b)); });
    if (!go.length) { stack.pop(); continue; }
    const d = go[Math.floor(rand() * go.length)], a = x + DIRS[d][0], b = y + DIRS[d][1];
    open(x, y, d); seen.add(id(a, b)); stack.push([a, b]);
  }
  // The start cell opens to the north only. Then a few extra gaps, so there is more than one route.
  for (let k = 0, tries = 0; k < 16 && tries < 500; tries++) {
    const x = Math.floor(rand() * N), y = Math.floor(rand() * N), d = Math.floor(rand() * 4), a = x + DIRS[d][0], b = y + DIRS[d][1];
    if (!inside(a, b) || !(w[id(x, y)] & (1 << d)) || [id(x, y), id(a, b)].some((c) => GOAL.includes(c) || c === 0)) continue;
    open(x, y, d); k++;
  }
  return w;
}

// Pour from the targets outwards through every gap we may use; each cell gets its number of steps.
export function flood(targets, blocked) {
  const dist = new Int16Array(N * N).fill(-1), q = [...targets];
  q.forEach((c) => { dist[c] = 0; });
  for (let i = 0; i < q.length; i++) {
    const c = q[i], x = c % N, y = (c / N) | 0;
    for (let d = 0; d < 4; d++) {
      const a = x + DIRS[d][0], b = y + DIRS[d][1];
      if (!inside(a, b) || blocked(c, d) || dist[id(a, b)] >= 0) continue;
      dist[id(a, b)] = dist[c] + 1; q.push(id(a, b));
    }
  }
  return dist;
}

// Seconds for a straight of n cells, from standstill to standstill, using the same simulation as the physics section.
const TURN = 0.25, RUN = Array.from({ length: N }, (_, n) => (n ? drive(7.4, 0.7, 1, n * 0.18).t : 0));

// Quickest route from the start (facing north) to the centre: Dijkstra's method over cell and heading.
// Each move is a turn on the spot, if needed, then one straight. blocked() decides which walls count.
export function quickest(blocked) {
  const cost = new Float64Array(N * N * 4).fill(Infinity), prev = new Int32Array(N * N * 4).fill(-1), heap = [];
  const push = (c, s) => { let i = heap.push([c, s]) - 1; while (i) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => {
    const top = heap[0], end = heap.pop();
    if (heap.length) { heap[0] = end; for (let i = 0; ;) { let k = 2 * i + 1; if (k >= heap.length) break; if (k + 1 < heap.length && heap[k + 1][0] < heap[k][0]) k++; if (heap[i][0] <= heap[k][0]) break; [heap[i], heap[k]] = [heap[k], heap[i]]; i = k; } }
    return top;
  };
  cost[0] = 0; push(0, 0);
  while (heap.length) {
    const [t, s] = pop(), c = s >> 2, dir = s & 3;
    if (t > cost[s]) continue;
    if (GOAL.includes(c)) {
      const cells = [c]; let turns = 0;
      for (let q = s; prev[q] >= 0; q = prev[q]) {
        const from = prev[q] >> 2, d = q & 3, back = DIRS[d][0] + DIRS[d][1] * N;
        for (let k = q >> 2; k !== from;) { k -= back; cells.unshift(k); }
        if ((prev[q] & 3) !== d) turns++;
      }
      return { cells, turns, time: t };
    }
    for (let d = 0; d < 4; d++) {
      const spin = Math.min((d - dir + 4) % 4, (dir - d + 4) % 4) * TURN;
      for (let k = c, n = 1; !blocked(k, d); n++) {
        k += DIRS[d][0] + DIRS[d][1] * N;
        const v = t + spin + RUN[n], q = k * 4 + d;
        if (v < cost[q] - 1e-9) { cost[q] = v; prev[q] = s; push(v, q); }
        if (GOAL.includes(k)) break;
      }
    }
  }
  return null;
}

export class Mouse {
  constructor(maze) {
    this.maze = maze; this.known = new Uint8Array(N * N); this.seen = new Uint8Array(N * N);
    for (let i = 0; i < N; i++) { this.known[id(i, 0)] |= 4; this.known[id(i, N - 1)] |= 1; this.known[id(0, i)] |= 8; this.known[id(N - 1, i)] |= 2; } // the outer walls
    this.pos = 0; this.dir = 0; this.phase = 'out'; this.moves = 0; this.path = []; this.targets = GOAL; this.look();
  }
  // Read the walls of this cell, then pour again.
  look() {
    const c = this.pos, x = c % N, y = (c / N) | 0; this.seen[c] = 1;
    for (let d = 0; d < 4; d++) if (this.maze[c] & (1 << d)) {
      this.known[c] |= 1 << d; const a = x + DIRS[d][0], b = y + DIRS[d][1];
      if (inside(a, b)) this.known[id(a, b)] |= 1 << ((d + 2) % 4);
    }
    this.plan(); this.pour();
  }
  // Decide where to go next. Unknown walls are taken as open, so the route found here can never be
  // slower than the real best one. Once every cell on it has been visited, it is the real best one.
  plan() {
    if (this.phase === 'out' && GOAL.includes(this.pos)) { this.phase = 'search'; this.found = this.moves; }
    if (this.phase === 'search') {
      this.route = quickest((c, d) => this.known[c] & (1 << d));
      this.targets = this.route.cells.filter((c) => !this.seen[c] && !GOAL.includes(c));
      if (!this.targets.length) { this.phase = 'back'; this.targets = [0]; }
    }
    if (this.phase === 'back' && this.pos === 0) { this.phase = 'fast'; this.explored = this.moves; this.moves = 0; this.path = [0]; this.dir = 0; this.targets = GOAL; }
  }
  pour() { this.dist = flood(this.targets, (c, d) => this.known[c] & (1 << d)); }
  step() {
    if (this.phase === 'done') return false;
    if (this.phase === 'fast') {
      const next = this.route.cells[++this.moves];
      this.dir = DIRS.findIndex(([dx, dy]) => dx + dy * N === next - this.pos);
      this.pos = next; this.path.push(next);
      if (this.moves === this.route.cells.length - 1) this.phase = 'done';
      return true;
    }
    const c = this.pos;
    let best = -1, bd = 1e9;
    for (const d of [this.dir, (this.dir + 1) % 4, (this.dir + 3) % 4, (this.dir + 2) % 4]) { // straight on if equal
      if (this.known[c] & (1 << d)) continue;
      const v = this.dist[c + DIRS[d][0] + DIRS[d][1] * N];
      if (v >= 0 && v < bd) { bd = v; best = d; }
    }
    this.dir = best; this.pos = c + DIRS[best][0] + DIRS[best][1] * N; this.moves++;
    this.look();
    return true;
  }
}

export function startMaze() {
  const $ = (i) => document.getElementById(i), cv = $('m-canvas'), g = cv.getContext('2d'), say = $('m-say'), run = $('m-run');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let m, from = 0, fromDir = 0, a = 1, playing = false, raf = 0, last = 0, S = 0;
  const speed = () => +$('m-speed').value;
  const tell = () => {
    const n = m.moves, turns = m.route ? m.route.turns : 0;
    say.textContent = { out: n ? `Exploring. ${n} ${n === 1 ? 'cell' : 'cells'} travelled, looking for the centre.` : 'The mouse knows nothing about the maze yet, so it pretends there are no inner walls.',
      search: `Centre found after ${m.found} cells. Now it checks every place where a quicker route could still hide. The numbers count to the nearest one.`,
      back: 'Nothing quicker is left to find. It drives back to the start.',
      fast: 'Fast run, on the quickest route in the maze.',
      done: `Done. ${m.path.length - 1} cells and ${turns} ${turns === 1 ? 'turn' : 'turns'}. No route in this maze is quicker, counting the time lost in turns.` }[m.phase];
  };
  function draw() {
    const w = cv.clientWidth, r = Math.min(devicePixelRatio || 1, 2);
    if (!w) return;
    if (cv.width !== Math.round(w * r)) cv.width = cv.height = Math.round(w * r);
    S = (w - 6) / N;
    g.setTransform(r, 0, 0, r, 0, 0); g.clearRect(0, 0, w, w); g.translate(3, 3);
    const px = (x) => x * S, py = (y) => (N - y) * S; // y counts up from the bottom
    const max = Math.max(...m.dist);
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `${Math.max(9, Math.min(13, S * 0.36))}px "Atkinson Mono", monospace`;
    for (let c = 0; c < N * N; c++) {
      const x = c % N, y = (c / N) | 0, v = m.dist[c];
      const goal = GOAL.includes(c);
      if (goal) { g.fillStyle = '#1d5a37'; g.fillRect(px(x), py(y + 1), S, S); }
      else if (m.seen[c]) { g.fillStyle = `rgba(80,184,122,${0.2 - 0.12 * (v < 0 ? 1 : v / max)})`; g.fillRect(px(x), py(y + 1), S, S); }
      if (v >= 0) { g.fillStyle = m.seen[c] || goal ? '#ece6da' : '#a09a8d'; g.fillText(v, px(x + 0.5), py(y + 0.5) + 0.5); }
    }
    // Real walls faintly, discovered walls clearly.
    g.lineCap = 'round';
    const wall = (get, col, lw) => {
      g.strokeStyle = col; g.lineWidth = lw; g.beginPath();
      for (let c = 0; c < N * N; c++) {
        const x = c % N, y = (c / N) | 0, w = get(c);
        if (w & 1) { g.moveTo(px(x), py(y + 1)); g.lineTo(px(x + 1), py(y + 1)); }
        if (w & 2) { g.moveTo(px(x + 1), py(y)); g.lineTo(px(x + 1), py(y + 1)); }
        if (y === 0 && w & 4) { g.moveTo(px(x), py(0)); g.lineTo(px(x + 1), py(0)); }
        if (x === 0 && w & 8) { g.moveTo(px(0), py(y)); g.lineTo(px(0), py(y + 1)); }
      }
      g.stroke();
    };
    wall((c) => m.maze[c], '#3b3932', 1.5); wall((c) => m.known[c], '#ece6da', 2.2);
    g.strokeStyle = '#ece6da'; g.lineWidth = 2.2; g.strokeRect(0, 0, N * S, N * S);
    if (m.path.length > 1) {
      g.strokeStyle = '#d9a04e'; g.lineWidth = Math.max(3, S * 0.16); g.lineJoin = 'round'; g.beginPath();
      m.path.forEach((c, i) => { let x = (c % N) + 0.5, y = ((c / N) | 0) + 0.5; if (i === m.path.length - 1 && a < 1) { x = (from % N) + 0.5 + (x - (from % N) - 0.5) * a; y = ((from / N) | 0) + 0.5 + (y - ((from / N) | 0) - 0.5) * a; } g[i ? 'lineTo' : 'moveTo'](px(x), py(y)); });
      g.stroke();
    }
    const X = (from % N) + ((m.pos % N) - (from % N)) * a + 0.5, Y0 = (from / N) | 0, Y = Y0 + (((m.pos / N) | 0) - Y0) * a + 0.5;
    let turn = ((m.dir - fromDir + 6) % 4) - 2; const ang = (fromDir + turn * Math.min(1, a * 2)) * (Math.PI / 2);
    g.save(); g.translate(px(X), py(Y)); g.rotate(ang);
    g.fillStyle = '#0a0a09'; g.strokeStyle = '#ece6da'; g.lineWidth = 1.6; g.beginPath();
    const u = S * 0.3; g.moveTo(-u * 0.9, u * 1.05); g.lineTo(-u * 0.9, -u * 0.3); g.lineTo(-u * 0.4, -u * 1.1); g.lineTo(u * 0.4, -u * 1.1); g.lineTo(u * 0.9, -u * 0.3); g.lineTo(u * 0.9, u * 1.05); g.closePath(); g.fill(); g.stroke();
    g.fillStyle = '#50b87a'; g.fillRect(-u * 0.5, -u * 0.35, u, u * 0.95); g.restore();
  }
  function advance() { from = m.pos; fromDir = m.dir; const ph = m.phase; const ok = m.step(); a = still ? 1 : 0; if (ok && (m.phase !== ph || !playing || m.moves % 5 === 0)) tell(); return ok; }
  function frame(t) {
    const dt = Math.min(100, t - last) / 1000; last = t;
    a += dt * speed() * (m.phase === 'fast' ? 1.6 : 1);
    while (a >= 1 && playing) { const over = a - 1; if (m.phase === 'done') { stop(); a = 1; break; } advance(); a = still ? 1 : over; if (still) break; }
    if (a > 1) a = 1;
    draw();
    if (playing || a < 1) raf = requestAnimationFrame(frame); else raf = 0;
  }
  const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } };
  const label = () => { run.textContent = playing ? 'Pause' : m.phase === 'done' ? 'Run again' : 'Run'; };
  const stop = () => { playing = false; label(); };
  const reset = (maze) => { playing = false; m = new Mouse(maze); from = 0; fromDir = 0; a = 1; label(); tell(); draw(); };
  run.addEventListener('click', () => { if (m.phase === 'done') reset(m.maze); playing = !playing; label(); if (playing) wake(); });
  $('m-step').addEventListener('click', () => { if (playing) stop(); if (m.phase === 'done') return; a = 1; advance(); label(); wake(); });
  $('m-new').addEventListener('click', () => reset(makeMaze()));
  $('m-speed').addEventListener('input', () => { $('m-speed-o').textContent = `${speed()} cells per second`; });
  new ResizeObserver(draw).observe(cv);
  document.fonts.ready.then(draw);
  // Rest while off screen.
  new IntersectionObserver((es) => { const e = es[es.length - 1]; if (!e.isIntersecting && raf) { cancelAnimationFrame(raf); raf = 0; } else if (e.isIntersecting && playing) wake(); }).observe(cv);
  // The same first maze for everyone; "New maze" makes random ones.
  let seed = 490; reset(makeMaze(() => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }));
}
