// The maze in "How it sees": 8 x 8 cells, one drive through it, and which walls the lasers find on the way.
// Everything is worked out from how far along the drive the robot is (0 to 1), so scrolling back undoes it exactly.
export const CELL = 1.8, SIZE = 8;   // one cell is 18 cm; 1 unit is 100 mm
const T = 0.12;                      // walls are 12 mm thick
const SEED = 2174;

const D = Math.SQRT1_2;
export const SENSORS = [
  { key: 'F', p: [0, 0.235, -0.7], d: [0, -1] },
  { key: 'L45', p: [-0.237, 0.235, -0.582], d: [-D, -D] },
  { key: 'R45', p: [0.237, 0.235, -0.582], d: [D, -D] },
  { key: 'L90', p: [-0.353, 0.235, -0.356], d: [-1, 0] },
  { key: 'R90', p: [0.353, 0.235, -0.356], d: [1, 0] },
];
const DIR = [[0, 1], [-1, 0], [0, -1], [1, 0]]; // north, west, south, east: each is a quarter turn to the left

export function build(seed) {
  let a = seed * 7919 + 13;
  const rnd = () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const N = SIZE, inside = (c, r) => c >= 0 && r >= 0 && c < N && r < N;
  const open = new Set(), key = (c, r, d) => (d === 0 ? `h${c},${r + 1}` : d === 2 ? `h${c},${r}` : d === 1 ? `v${c},${r}` : `v${c + 1},${r}`);
  // Carve corridors, then open a few extra walls so there are loops.
  const seen = new Set(['0,0']), stack = [[0, 0]];
  while (stack.length) {
    const [c, r] = stack[stack.length - 1];
    const go = [0, 1, 2, 3].filter((d) => { const x = c + DIR[d][0], y = r + DIR[d][1]; return inside(x, y) && !seen.has(x + ',' + y); });
    if (!go.length) { stack.pop(); continue; }
    const d = go[Math.floor(rnd() * go.length)], x = c + DIR[d][0], y = r + DIR[d][1];
    open.add(key(c, r, d)); seen.add(x + ',' + y); stack.push([x, y]);
  }
  for (let i = 0; i < 5; i++) { const c = 1 + Math.floor(rnd() * (N - 2)), r = 1 + Math.floor(rnd() * (N - 2)); open.add(key(c, r, Math.floor(rnd() * 4))); }
  // Drive from the bottom left corner, facing north, to the centre by the shortest way.
  const from = { '0,0': null }, q = [[0, 0]];
  while (q.length) { const [c, r] = q.shift(); for (let d = 0; d < 4; d++) { const x = c + DIR[d][0], y = r + DIR[d][1]; if (inside(x, y) && open.has(key(c, r, d)) && !(x + ',' + y in from)) { from[x + ',' + y] = [c, r, d]; q.push([x, y]); } } }
  const goal = [4, 4], moves = [];
  for (let k = goal.join(); from[k]; k = from[k][0] + ',' + from[k][1]) moves.unshift(from[k][2]);
  // Pieces of the drive: half cells, straights, 90 mm curves, and a last turn on the spot to face north.
  const segs = []; let x = 0, z = 0, h = moves[0], yaw = 0, dist = 0;
  const dirOf = (d) => [DIR[d][0], -DIR[d][1]];
  const line = (L) => { segs.push({ t: 'line', x, z, yaw, L, d: dirOf(h), dist, w: L }); const v = dirOf(h); x += v[0] * L; z += v[1] * L; dist += L; };
  if (h !== 0) return null; // the robot already faces north when the section begins
  line(CELL / 2);
  for (let i = 1; i < moves.length; i++) {
    const turn = (moves[i] - h + 4) % 4;
    if (!turn) { line(CELL); continue; }
    if (turn === 2) return null;
    const s = turn === 1 ? 1 : -1, v = dirOf(h), n = dirOf(moves[i]), R = CELL / 2, L = (R * Math.PI) / 2;
    segs.push({ t: 'arc', x, z, yaw, L, s, v, n, R, dist, w: L * 1.15 });
    x += (v[0] + n[0]) * R; z += (v[1] + n[1]) * R; yaw += (s * Math.PI) / 2; h = moves[i]; dist += L;
  }
  line(CELL / 2);
  const rest = Math.round(yaw / (Math.PI / 2)) % 4, by = rest > 2 ? 4 - rest : rest < -2 ? -4 - rest : -rest;
  if (by) segs.push({ t: 'spin', x, z, yaw, by: (by * Math.PI) / 2, dist, L: 0, w: Math.abs(by) * 1.1 });
  let sum = 0; for (const g of segs) { g.a = sum; sum += g.w; } for (const g of segs) { g.a /= sum; g.w /= sum; }

  const pose = (u) => {
    u = Math.max(0, Math.min(1, u));
    let i = segs.length - 1; while (i > 0 && segs[i].a > u) i--;
    const g = segs[i], k = Math.min(1, (u - g.a) / g.w);
    if (g.t === 'line') return { x: g.x + g.d[0] * g.L * k, z: g.z + g.d[1] * g.L * k, yaw: g.yaw, dist: g.dist + g.L * k };
    if (g.t === 'spin') { const e = k * k * (3 - 2 * k); return { x: g.x, z: g.z, yaw: g.yaw + g.by * e, dist: g.dist }; }
    const t = (k * Math.PI) / 2, S = Math.sin(t) * g.R, C = (1 - Math.cos(t)) * g.R;
    return { x: g.x + g.v[0] * S + g.n[0] * C, z: g.z + g.v[1] * S + g.n[1] * C, yaw: g.yaw + g.s * t, dist: g.dist + g.L * k };
  };

  // A softened version of the drive for the camera, so it glides through corners.
  const soft = [];
  for (let i = 0; i <= 400; i++) { let X = 0, Z = 0; for (let k = -12; k <= 12; k++) { const p = pose((i + k * 1.6) / 400); X += p.x / 25; Z += p.z / 25; } soft.push([X, Z]); }
  const [ox, oz] = soft[0];
  soft.forEach((p, i) => { const k = Math.max(0, 1 - i / 40); p[0] -= ox * k; p[1] -= oz * k; }); // begins exactly on the robot
  const smooth = (u) => { const f = Math.max(0, Math.min(1, u)) * 400, i = Math.min(399, Math.floor(f)), k = f - i; return { x: soft[i][0] + (soft[i + 1][0] - soft[i][0]) * k, z: soft[i][1] + (soft[i + 1][1] - soft[i][1]) * k }; };

  // Walls and posts as boxes on the floor.
  const walls = [], posts = [];
  for (let i = 0; i <= N; i++) for (let j = 0; j < N; j++) {
    if (!open.has(`h${j},${i}`)) walls.push({ x: j * CELL, z: -(i - 0.5) * CELL, w: CELL - T, d: T, ends: [[j, i], [j + 1, i]] });
    if (!open.has(`v${i},${j}`)) walls.push({ x: (i - 0.5) * CELL, z: -j * CELL, w: T, d: CELL - T, ends: [[i, j], [i, j + 1]] });
  }
  for (let i = 0; i <= N; i++) for (let j = 0; j <= N; j++) posts.push({ x: (i - 0.5) * CELL, z: -(j - 0.5) * CELL, w: T, d: T, seen: 9, at: i + ',' + j });
  const boxes = walls.concat(posts);

  // Straight-line distance from a sensor to the first wall, with the robot at a given pose.
  const cast = (s, p) => {
    const c = Math.cos(p.yaw), n = Math.sin(p.yaw);
    const o = [p.x + s.p[0] * c + s.p[2] * n, p.z - s.p[0] * n + s.p[2] * c], v = [s.d[0] * c + s.d[1] * n, -s.d[0] * n + s.d[1] * c];
    let best = Infinity, hit = null;
    for (const b of boxes) {
      let t0 = 0, t1 = Infinity;
      for (const [q, m, e, f] of [[o[0], v[0], b.x, b.w / 2], [o[1], v[1], b.z, b.d / 2]]) {
        if (Math.abs(m) < 1e-6) { if (Math.abs(q - e) > f) t1 = -1; continue; }
        const l = (e - f - q) / m, r = (e + f - q) / m;
        t0 = Math.max(t0, Math.min(l, r)); t1 = Math.min(t1, Math.max(l, r));
      }
      if (t1 >= t0 && t0 > 0 && t0 < best) { best = t0; hit = b; }
    }
    return { d: best, hit };
  };

  // When each wall is first touched by a laser.
  for (const w of walls) w.seen = 9;
  for (let i = 0; i <= 900; i++) { const u = i / 900, p = pose(u); for (const s of SENSORS) { const { hit } = cast(s, p); if (hit && hit.ends && hit.seen > 1) hit.seen = u; } }
  const at = Object.fromEntries(posts.map((p) => [p.at, p]));
  for (const w of walls) for (const e of w.ends) { const p = at[e.join()]; p.seen = Math.min(p.seen, w.seen); }
  return { moves, segs, pose, smooth, cast, walls, posts, length: dist, end: pose(1), mid: [(N - 1) / 2 * CELL, -(N - 1) / 2 * CELL] };
}

export const course = build(SEED);
