// The power path as a working schematic: battery, fuse, diode, switch, then two branches.
const NODES = {
  battery: { at: [70, 130], tall: [70, 60], name: 'Battery', val: '7.4 V, 8.4 V full', say: 'Two LiPo cells in series, 7.4 V and 850 mAh. Freshly charged it gives 8.4 V.' },
  fuse: { at: [240, 130], tall: [70, 180], name: 'Fuse', val: '2 A, fast', say: 'If too much current flows, the wire inside melts and cuts the power. Fast means it reacts quickly.' },
  diode: { at: [400, 130], tall: [70, 300], name: 'Diode', val: '1N5822', say: 'Lets current through one way only, so a battery connected backwards does no harm.' },
  switch: { at: [560, 130], tall: [70, 420], name: 'Switch', val: '', say: 'The power switch on top of the lid.' },
  driver: { at: [810, 70], tall: [70, 600], name: 'Motor driver', val: 'TB6612FNG', say: 'Takes battery power directly and passes it on to the motors, as fast or as slow as the ESP32 asks.' },
  motors: { at: [1040, 70], tall: [70, 750], name: 'Motors', val: '2 × N20', say: 'Two geared motors, one for each wheel.' },
  buck: { at: [740, 300], tall: [240, 600], name: 'Converter', val: 'MP1584, 5.0 V out', say: 'Turns the changing battery voltage into a steady 5.0 V.' },
  esp: { at: [920, 300], tall: [240, 750], name: 'ESP32', val: '3.3 V out', say: 'Runs from 5.0 V. The ESP32 board then supplies 3.3 V to the sensors.' },
  tof: { at: [1090, 300], tall: [240, 900], name: 'Sensors', val: '5 × VL53L0X', say: 'The five distance sensors run from the 3.3 V that the ESP32 board supplies.' },
};
const LINKS = [
  ['battery', 'fuse', 'vb'], ['fuse', 'diode', 'vb'], ['diode', 'switch', 'vb'], ['switch', 'driver', 'vb'], ['driver', 'motors', 'vb'],
  ['switch', 'buck', 'vb'], ['buck', 'esp', 'v5'], ['esp', 'tof', 'v3'],
];
const SYMBOLS = {
  battery: '<path d="M-6 -20V20M6 -10V10M18 -20V20M-18 -10V10"/><text class="pol" x="34" y="-14">+</text><text class="pol" x="-34" y="-14">-</text>',
  fuse: '<path class="box" d="M-26 -10H26V10H-26Z"/><path d="M-26 0C-13 -9 13 9 26 0"/>',
  diode: '<path class="box" d="M-14 -15L14 0L-14 15Z"/><path d="M14 -15V15"/>',
  switch: '<circle cx="-20" r="4"/><circle cx="20" r="4"/><path class="lever" d="M-17 0H18"/>',
  driver: '<path class="box" d="M-28 -22H28V22H-28Z"/><path d="M-28 -12h-7M-28 0h-7M-28 12h-7M28 -12h7M28 0h7M28 12h7"/>',
  motors: '<circle class="box" cx="-19" r="17"/><circle class="box" cx="19" r="17"/><text x="-19" y="6">M</text><text x="19" y="6">M</text>',
  buck: '<path class="box" d="M-24 -20H24V20H-24Z"/><path d="M-14 -7H0V8H14"/>',
  esp: '<path class="box" d="M-26 -24H26V24H-26Z"/><path class="box" d="M-15 -15H15V9H-15Z"/>',
  tof: '<path class="box" d="M-22 -14H22V14H-22Z"/><circle cx="-8" r="3.5"/><circle cx="8" r="3.5"/>',
};

export function startPower() {
  document.documentElement.classList.add('js');
  const root = document.getElementById('circuit'), out = document.getElementById('circuit-out');
  const first = out.textContent;
  let on = true, flipped = false, tall = null;
  function build() {
    const t = innerWidth < 800;
    if (t === tall) return;
    tall = t;
    const pos = (k) => (t ? NODES[k].tall : NODES[k].at);
    let paths = '';
    for (const [a, b, v] of LINKS) {
      const [x1, y1] = pos(a), [x2, y2] = pos(b);
      // The branches leave the main line after the switch.
      const split = a === 'switch' && (t ? x1 !== x2 : true);
      const d = !split ? `M${x1} ${y1}L${x2} ${y2}` : t ? `M${x1} ${y1}V510H${x2}V${y2}` : `M${x1} ${y1}H660V${y2}H${x2}`;
      paths += `<path class="wire" d="${d}"/><path class="flow ${v}" data-from="${a}" d="${d}"/>`;
    }
    const box = t ? [360, 960] : [1160, 370];
    let nodes = '';
    for (const k in NODES) {
      const [x, y] = pos(k), side = t && y < 500;
      const tx = side ? 60 : 0, a = side ? 'start' : 'middle';
      const turn = t && ['battery', 'fuse', 'diode', 'switch'].includes(k) ? 'rotate(90)' : '';
      nodes += `<g class="node" data-node="${k}" tabindex="0" role="button" aria-label="${NODES[k].name}, ${NODES[k].val}" transform="translate(${x} ${y})"><rect class="hit" x="${side ? -45 : -62}" y="-44" width="${side ? 270 : 124}" height="${side ? 88 : 118}"/><circle class="mask" r="31"/>${t && !side ? '<rect class="gap" x="-60" y="26" width="120" height="50"/>' : ''}<g class="sym" ${turn && `transform="${turn}"`}>${SYMBOLS[k]}</g><text class="nm" x="${tx}" y="${side ? -3 : 46}" text-anchor="${a}">${NODES[k].name}</text><text class="vl" x="${tx}" y="${side ? 18 : 67}" text-anchor="${a}">${NODES[k].val}</text></g>`;
    }
    root.innerHTML = `<svg viewBox="0 0 ${box[0]} ${box[1]}" role="group" aria-label="Power path from the battery to the motors and the electronics">${paths}${nodes}</svg>`;
    state();
  }
  function state() {
    const live = on && !flipped;
    root.classList.toggle('running', live);
    root.classList.toggle('open', !on);
    root.classList.toggle('flipped', flipped);
    const s = document.getElementById('sw'), f = document.getElementById('flip');
    s.textContent = on ? 'Switch off' : 'Switch on'; s.setAttribute('aria-pressed', on);
    f.textContent = flipped ? 'Turn it back' : 'Turn the battery round'; f.setAttribute('aria-pressed', flipped);
    out.classList.toggle('warn', flipped);
  }
  const pick = (k) => {
    root.querySelectorAll('.node').forEach((n) => n.classList.toggle('sel', n.dataset.node === k));
    out.classList.remove('warn');
    out.textContent = `${NODES[k].name}. ${NODES[k].say}`;
  };
  const toggle = () => { on = !on; state(); out.textContent = flipped ? 'Still nothing: the diode blocks a battery that is the wrong way round.' : on ? first : 'The switch is open. No current flows anywhere.'; };
  root.addEventListener('click', (e) => { const n = e.target.closest('.node'); if (n) { if (n.dataset.node === 'switch') toggle(); else pick(n.dataset.node); } });
  root.addEventListener('keydown', (e) => { const n = e.target.closest('.node'); if (n && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); if (n.dataset.node === 'switch') toggle(); else pick(n.dataset.node); } });
  document.getElementById('sw').addEventListener('click', toggle);
  document.getElementById('flip').addEventListener('click', () => { flipped = !flipped; state(); out.textContent = flipped ? 'The battery is backwards. The diode lets nothing through, so the electronics are safe.' : on ? first : 'The switch is open. No current flows anywhere.'; });
  build(); addEventListener('resize', build);
  new IntersectionObserver((es) => root.classList.toggle('away', !es[es.length - 1].isIntersecting)).observe(root);
}
