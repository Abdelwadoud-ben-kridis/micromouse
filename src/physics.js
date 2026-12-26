// The simulation behind the sliders. Formulas and constants come from the project's own calculations.
export const topSpeed = (V) => (1.068 * (V - 0.45)) / 12 - 0.007;
const push = (V, v) => 7.28 * ((V - 0.45) / 12 - v / 1.068);
export const gripLimit = (mu) => (9.81 * mu) / (1 + 0.62 * mu);
export const cornerSpeed = (mu) => Math.sqrt(0.883 * mu);
// Braking is a little gentler than the grip limit, set so that 0.6 m/s takes 45 mm to stop at a grip of 0.7.
const BRAKE = 0.36 / (2 * 0.045) / gripLimit(0.7);

export function drive(V, mu, target, length = 0.9) {
  const g = gripLimit(mu), stop = g * BRAKE, cap = Math.min(target, topSpeed(V)), dt = 5e-4;
  const pts = [[0, 0, 0]];
  let x = 0, v = 0, t = 0, n = 0, max = 0;
  while (x < length && t < 30) {
    let a = Math.min((push(V, v) - 0.05) / 0.55, g);
    const braking = (v * v) / (2 * stop) >= length - x;
    if (braking) a = -stop;
    v = braking ? v + a * dt : Math.min(cap, v + a * dt);
    if (v <= 0) break;
    x += v * dt; t += dt; max = Math.max(max, v);
    if (++n % 8 === 0) pts.push([x, v, t]);
  }
  pts.push([length, 0, t]);
  return { pts, t, max, wheelspin: (push(V, 0) - 0.05) / 0.55 > g };
}

export function startPhysics() {
  const $ = (id) => document.getElementById(id);
  const ins = { V: $('p-v'), mu: $('p-mu'), t: $('p-t') }, chart = $('p-chart'), corner = $('p-corner');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let run, W = 0, raf = 0, t0 = 0, begun = false;
  const f = (n) => n.toFixed(1), H = 300, L = 46, R = 6, TOP = 74, BOT = 34;
  // The robot goes from the centre of one cell to the centre of the fifth cell after it.
  const X = (x) => L + ((x + 0.09) / 1.08) * (W - L - R), Y = (v) => H - BOT - (v / 0.8) * (H - BOT - TOP);

  function draw() {
    const V = +ins.V.value, mu = +ins.mu.value, target = +ins.t.value;
    $('p-v-o').textContent = `${V.toFixed(1)} V`; $('p-mu-o').textContent = mu.toFixed(2); $('p-t-o').textContent = `${target.toFixed(2)} m/s`;
    run = drive(V, mu, target);
    W = chart.clientWidth;
    if (!W) return;
    let s = '';
    for (let i = 0; i <= 5; i++) s += `<path class="cellwall faintwall" d="M${f(X(i * 0.18 + 0.09))} 8V56"/><path class="grid" d="M${f(X(i * 0.18))} ${TOP}V${H - BOT}"/><text x="${f(X(i * 0.18))}" y="${H - 12}" text-anchor="middle">${i * 18}${i === 5 ? ' cm' : ''}</text>`;
    for (const v of [0, 0.2, 0.4, 0.6, 0.8]) s += `<path class="grid" d="M${L} ${f(Y(v))}H${W - R}"/><text x="${L - 8}" y="${f(Y(v) + 5)}" text-anchor="end">${v}</text>`;
    s += `<path class="cellwall" d="M${L} 8H${W - R}V56H${L}Z"/><text x="${L}" y="${TOP - 4}" class="ax">m/s</text>`;
    const d = 'M' + run.pts.map((p) => `${f(X(p[0]))} ${f(Y(p[1]))}`).join('L');
    s += `<path class="ghost" d="${d}"/><path class="curve" id="p-curve"/><g id="p-bot"><path d="M-12 -11H4L12 -5V5L4 11H-12Z"/></g><circle id="p-dot" r="5"/>`;
    chart.innerHTML = `<svg width="${W}" height="${H}" role="img" aria-label="Speed curve. Highest speed ${run.max.toFixed(2)} metres per second, 90 centimetres in ${run.t.toFixed(2)} seconds.">${s}</svg>`;
    $('r-top').textContent = `${run.max.toFixed(2)} m/s`;
    $('r-time').textContent = `${run.t.toFixed(2)} s`;
    $('r-lim').textContent = run.wheelspin ? 'Tyre grip' : 'Motor power';

    // The 90 mm curve, seen from above. Faster than the grip allows and it slides wide.
    const vmax = cornerSpeed(mu), v = Math.min(target, topSpeed(V)), over = Math.max(0, v / vmax - 1);
    const slide = over ? Math.min(60, 26 + over * 160) : 0;
    corner.innerHTML = `<svg viewBox="0 0 220 220" role="img" aria-label="${over ? 'The robot slides out of the curve' : 'The robot stays on the curve'}"><path class="grid" d="M30 30H190V190H30Z"/><path class="thin" d="M40 180A130 130 0 0 1 170 50"/><path class="${over ? 'slip' : 'curve'}" d="${over ? `M40 180Q${40 - slide * 0.1} 100 ${92 - slide * 0.7} ${76 - slide * 0.8}` : 'M40 180A130 130 0 0 1 170 50'}"/><text x="112" y="150">90 mm</text><text x="112" y="170">radius</text></svg>`;
    $('p-corner-say').innerHTML = `At this grip, the fastest it can take a 90 mm curve is <b>${vmax.toFixed(2)} m/s</b>. ${over ? `At ${v.toFixed(2)} m/s <b class="bad">it slides</b>.` : `At ${v.toFixed(2)} m/s <b class="good">it holds</b>.`}`;
    if (begun) start(); else place(still ? run.t : 0);
  }
  function place(t) {
    const p = run.pts; let i = p.findIndex((q) => q[2] >= t); if (i < 0) i = p.length - 1;
    const c = document.getElementById('p-curve'); if (!c) return;
    c.setAttribute('d', 'M' + p.slice(0, i + 1).map((q) => `${f(X(q[0]))} ${f(Y(q[1]))}`).join('L'));
    document.getElementById('p-bot').setAttribute('transform', `translate(${f(X(p[i][0]))} 32)`);
    const dot = document.getElementById('p-dot'); dot.setAttribute('cx', X(p[i][0])); dot.setAttribute('cy', Y(p[i][1]));
  }
  function start() {
    cancelAnimationFrame(raf);
    if (still) return place(run.t);
    t0 = performance.now();
    const tick = () => { const t = (performance.now() - t0) / 1000; place(Math.min(t, run.t)); if (t < run.t) raf = requestAnimationFrame(tick); };
    tick();
  }
  for (const i of Object.values(ins)) i.addEventListener('input', draw);
  $('p-go').addEventListener('click', start);
  let w = 0;
  new ResizeObserver(() => { if (chart.clientWidth !== w) { w = chart.clientWidth; draw(); } }).observe(chart);
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { begun = true; io.disconnect(); start(); } }, { threshold: 0.6 }).observe(chart);
  draw();

  let gyro = false;
  $('gyro').addEventListener('click', (e) => {
    gyro = !gyro;
    e.target.textContent = gyro ? 'Turn the gyro off' : 'Turn the gyro on'; e.target.setAttribute('aria-pressed', gyro);
    $('drift-path').style.d = `path("M14 40Q160 40 310 ${gyro ? 40 : 76}")`; $('drift-path').setAttribute('d', `M14 40Q160 40 310 ${gyro ? 40 : 76}`);
    $('drift-say').textContent = gyro ? 'gyro on: stays straight' : 'gyro off: about 7° per metre';
  });
}
