// The one shared 3D scene: robot, studio light, maze floor, camera.
import {
  Box3, BoxGeometry, InstancedBufferAttribute, InstancedMesh, Matrix4, BufferAttribute, BufferGeometry, CylinderGeometry, Fog, Color, DirectionalLight, Group, Mesh, MeshBasicMaterial, MeshStandardMaterial,
  NeutralToneMapping, NoBlending, OrthographicCamera, PCFShadowMap, PMREMGenerator, PerspectiveCamera, PlaneGeometry,
  Scene, ShaderMaterial, SpotLight, Vector2, Vector3, Vector4, WebGLRenderTarget, WebGLRenderer, DoubleSide,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/addons/loaders/DRACOLoader.js';
import { WIRES } from './data.js';
import { CELL, course, SENSORS } from './course.js';

const WHEEL_R = 0.17;           // 34 mm wheels
const FOV = 24;
const BG_CLOSED = new Color('#0a0a09');
const BG_OPEN = new Color('#0c1a12');

export const START_Z = CELL; // the robot starts one cell back

// Everything the timelines animate lives here. render() turns it into a picture.
export const view = {
  light: 0, sweep: -1, sweepOn: 0,   // studio light level; moving light position and strength
  robotZ: START_Z, reveal: 0,        // where the robot is; how far the grid has lit up
  open: 0,                           // 0 closed, 1 opened: tints the background PCB green
  lift: 0,                           // robot raised off the floor
  az: 34, el: 17, tx: 0, ty: 0.2, tz: 0, hw: 0.95, hh: 0.55, // camera: angles, target, half-size to fit
  region: 0,                         // 0 hero area, 1 middle sections, 2 closing area
  floor: 1, yaw: 0, spin: 0,         // floor visibility; robot turned on the spot; slow turn at the end
  drive: 0, follow: 0,               // how far along the maze drive (0 to 1); how closely the camera follows
  walls: 0, beam: 0,                 // maze walls grown out of the floor; sensor beams reaching out
  wires: 1,                          // how much of the wiring has been drawn
  shade: 1,                          // the robot's own shadow on the floor
  flow: 0, count: 0,                 // current running through the wires; parts counted so far
  dimW: 0, dimL: 0, dimH: 0, turn: 0, pins: 0, board: 0, cables: 0, // drawn on top, in overlay.js
};

const VIEW_KEYS = Object.keys(view);

// Set by the visitor rather than by scrolling: which module is lit, which cable is picked.
export const fx = { x: 0, z: 0, r: 0.2, on: 0, cable: -1, pick: 0, phase: 0, row: -1, raise: 0 };
const FX_KEYS = Object.keys(fx);

// Part groups. Each is a plain Group whose rest position is exactly 0,0,0.
export const parts = {};
const GROUP_OF = {
  hatch: 'hatch', shell: 'lid', Switch: 'lid', PCB: 'pcb', Cables: 'cables', JST_Plugs: 'cables', ZipTies: 'cables',
  Buck: 'buck', Shield: 'shield', Battery: 'battery', MotorCap_L: 'capL', MotorCap_R: 'capR', Motor_L: 'motorL', Motor_R: 'motorR',
  Wheel_L: 'wheelL', Wheel_R: 'wheelR', ToF_F: 'tofF', ToF_L45: 'tofL45', ToF_R45: 'tofR45', ToF_L90: 'tofL90', ToF_R90: 'tofR90',
  Skid_F: 'skids', Skid_R: 'skids', tub: 'tub',
};
// The three modules are part of the board in the model. They are cut out so the price list can show them.
// Left, back, right, front edge, in mm.
const MODULES = { esp: [-14.6, -12.2, 14.6, 39.6], mpu: [4.4, -37.8, 21.2, -16.2], drv: [-24, -37.6, -3, -16.4] };
const BOARD_TOP = 35.3;
export const boxes = {}; // each part's size and place in the assembled robot

// The rows of the price list, as parts of the model.
export const ROWS = [['motorL', 'motorR'], ['wheelL', 'wheelR'], ['esp'], ['drv'], ['mpu'], ['tofL90', 'tofL45', 'tofF', 'tofR45', 'tofR90'], ['buck'], ['battery'], ['cables']];

const spinners = [];

export function createScene(canvas, { lite }) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  let ratio = Math.min(window.devicePixelRatio || 1, 2);
  renderer.setPixelRatio(ratio);
  renderer.toneMapping = NeutralToneMapping;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new Scene();
  const bg = new Color();
  scene.environment = studio(renderer);
  const camera = new PerspectiveCamera(FOV, 1, 0.5, 60);

  const key = new DirectionalLight('#fffaf4', 1);
  key.position.set(-1.6, 7, -2.2);
  key.castShadow = true;
  key.shadow.mapSize.setScalar(lite ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -2.6, right: 2.6, top: 2.8, bottom: -2.8, near: 1, far: 12 });
  key.shadow.normalBias = 0.012;
  key.shadow.radius = 3;
  const rimL = new DirectionalLight('#dfe8ff', 1);
  rimL.position.set(-6, 1.6, 4);
  const rimR = new DirectionalLight('#fffaf4', 1);
  rimR.position.set(6, 1.4, 3);
  const sweep = new SpotLight('#f4f6ff', 0, 0, 0.34, 0.9, 0);
  const spot = new SpotLight('#ffffff', 0, 0, 0.1, 0.35, 0);
  scene.add(key, key.target, rimL, rimR, sweep, sweep.target, spot, spot.target);
  scene.fog = new Fog('#000', 10, 20);

  const wire = { uGrow: { value: 1 }, uCable: { value: -1 }, uPick: { value: 0 }, uFlow: { value: 0 }, uPhase: { value: 0 }, meshes: [] };
  const root = new Group();
  scene.add(root);
  const floor = makeFloor();
  scene.add(floor);

  // The maze for "How it sees". Walls start dark and light up once a laser has found them.
  const maze = makeWalls();
  // Beams sit in a frame that follows the robot, so they turn with it.
  const rig = new Group();
  const beams = SENSORS.map((s) => {
    const m = new Mesh(new CylinderGeometry(1, 1, 1, 6).translate(0, 0.5, 0).rotateX(Math.PI / 2), new MeshBasicMaterial({ color: '#f08ade', fog: false, toneMapped: false }));
    m.position.set(...s.p); m.rotation.y = Math.atan2(s.d[0], s.d[1]); rig.add(m); return m;
  });
  const trail = makeTrail();
  scene.add(maze, rig, trail);
  const at = { x: 0, z: 0, yaw: 0, dist: 0 }; // where the robot is right now
  const sense = SENSORS.map(() => 0);         // what each sensor reads right now

  // ---- layout -------------------------------------------------------------
  let W = 1, H = 1;
  const regions = {}; // free areas for the robot and boxes holding text, from the page layout
  function resize() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    renderer.setSize(W, H, false);
    for (const el of document.querySelectorAll('[data-view]')) {
      const r = el.getBoundingClientRect(), p = el.closest('.hero-pin, .stage').getBoundingClientRect();
      regions[el.dataset.view] = [r.left + r.width / 2, r.top - p.top + r.height / 2, r.width, r.height];
    }
    last = '';
  }

  // ---- render on demand ---------------------------------------------------
  let last = '', lastPose = '';
  const slow = { n: 0, sum: 0, t: 0 };
  const mix = (a, b, t) => a + (b - a) * t;

  function render() {
    let pose = view.walls + ',' + Object.values(parts).map((g) => `${g.position.x},${g.position.y},${g.position.z}`).join('|') + view.robotZ + ',' + view.lift;
    pose += view.yaw;
    const now = pose + FX_KEYS.map((k) => fx[k]).join() + VIEW_KEYS.map((k) => view[k]).join() + W + 'x' + H;
    if (now === last) { slow.t = 0; return false; }
    last = now;

    const p = course.pose(view.drive);
    at.x = p.x; at.z = view.robotZ + p.z; at.yaw = view.yaw + p.yaw; at.dist = p.dist;
    root.position.set(at.x, view.lift, at.z);
    root.rotation.y = at.yaw;
    // Wheels roll with the robot, and turn opposite ways when it spins on the spot.
    for (const s of spinners) s.rotation.x = -(START_Z - view.robotZ + at.dist) / WHEEL_R + (at.yaw * 0.413 * s.userData.side) / WHEEL_R;
    // Parts that have travelled far out of the picture are not drawn.
    for (const g of Object.values(parts)) g.visible = g.position.y > -4.6 && Math.abs(g.position.z) < 5.5;
    maze.visible = view.walls > 0.001; maze.scale.y = Math.max(0.001, view.walls);
    rig.visible = view.beam > 0.001; trail.visible = maze.visible && view.drive > 0;
    rig.position.set(at.x, 0, at.z); rig.rotation.y = at.yaw;
    if (view.walls > 0) {
      const wide = 0.009 * Math.max(1, view.hh / 2.4); // lines stay visible when the camera is far away
      SENSORS.forEach((s, i) => { sense[i] = course.cast(s, p).d; beams[i].scale.set(wide, wide, Math.max(0.001, sense[i] * view.beam)); });
      maze.show(view.drive, view.beam); trail.show(view.drive);
    }
    wire.uGrow.value = view.wires; wire.uCable.value = fx.cable; wire.uPick.value = fx.pick * view.cables; wire.uFlow.value = view.flow; wire.uPhase.value = fx.phase;
    for (const m of wire.meshes) m.castShadow = view.wires >= 1;
    key.position.set(at.x - 1.6, 7, at.z - 2.2); key.target.position.set(at.x, 0, at.z);
    // Lighting one module: the studio dims and a small lamp picks it out.
    const lit = fx.on * view.board, dim = (1 - 0.72 * lit) * (1 - 0.62 * view.pins);
    spot.position.set(fx.x, 6, fx.z); spot.target.position.set(fx.x, 0.36, fx.z);
    spot.angle = Math.atan(fx.r / 5.6) * 1.15; spot.intensity = lit * 7;
    if (pose !== lastPose) { renderer.shadowMap.needsUpdate = true; lastPose = pose; }

    scene.environmentIntensity = view.light * 1.15 * dim;
    key.intensity = view.light * mix(2.1, 2.6, view.open) * dim;
    rimL.intensity = view.light * 2.6 * dim;
    rimR.intensity = view.light * 1.9 * dim;
    sweep.intensity = view.sweepOn * 26;
    sweep.position.set(view.sweep * 5, 3.2, view.robotZ - 2.6);
    sweep.target.position.set(view.sweep * 1.1, 0.25, view.robotZ);
    scene.background = bg.copy(BG_CLOSED).lerp(BG_OPEN, view.open);
    scene.fog.color.copy(bg);

    const u = floor.material.uniforms;
    u.uRobotZ.value = view.robotZ; u.uAt.value.set(at.x, at.z);
    u.uReveal.value = view.reveal;
    u.uLight.value = view.light;
    u.uShadowK.value = Math.max(0, 1 - view.lift * 1.6) * view.shade;
    u.uOpen.value = view.open;
    u.uFloor.value = view.floor; u.uYaw.value = at.yaw; floor.visible = view.floor > 0.001;
    u.uQuietMix.value = Math.min(1, view.region);
    u.uSoft.value = 90 * ratio;
    for (const [k, box] of [['uQuietA', 'heroText'], ['uQuietB', view.region > 1.5 ? 'closeText' : 'stageText']]) {
      const q = regions[box];
      u[k].value.set(q[0] * ratio, (H - q[1]) * ratio, (q[2] / 2) * ratio, (q[3] / 2) * ratio);
    }

    // Camera: fit a box of half-size hw x hh inside the free area of the layout.
    const a = view.region <= 1 ? regions.hero : regions.stage, b = view.region <= 1 ? regions.stage : regions.close;
    const reg = [0, 1, 2, 3].map((i) => mix(a[i], b[i], view.region <= 1 ? view.region : view.region - 1));
    const tan = Math.tan((FOV * Math.PI) / 360);
    const dist = Math.max((view.hh * H) / reg[3], (view.hw * H) / reg[2]) / tan;
    const az = ((view.az + view.spin) * Math.PI) / 180, el = (view.el * Math.PI) / 180;
    // During the opening the camera follows part of the way, so the drive reads as movement.
    const f = course.smooth(view.drive);
    const aim = new Vector3(view.tx + f.x * view.follow, view.ty + view.lift, view.tz + view.robotZ * 0.55 + f.z * view.follow);
    camera.position.set(aim.x + dist * Math.sin(az) * Math.cos(el), aim.y + dist * Math.sin(el), aim.z - dist * Math.cos(az) * Math.cos(el));
    camera.lookAt(aim);
    camera.aspect = W / H;
    camera.near = Math.max(0.1, dist - 5 - Math.max(0, view.hh - 1.2) * 2);
    const far = Math.max(0, view.hh - 1.2) * view.walls; // a wide view needs clearer air
    camera.far = dist + 16 + far * 4;
    scene.fog.near = dist + 2.6 + far * 2; scene.fog.far = dist + 7 + far * 4;
    camera.setViewOffset(W, H, W / 2 - reg[0], H / 2 - reg[1], W, H);
    camera.updateMatrixWorld();

    // Pointing at a row of the price list lifts that part a little, for this picture only.
    const up = fx.raise > 0.001 ? ROWS[fx.row] || [] : [];
    for (const k of up) parts[k].position.y += 0.16 * fx.raise;
    renderer.render(scene, camera);
    for (const k of up) parts[k].position.y -= 0.16 * fx.raise;

    // If frames are slow, lower the resolution once or twice rather than stutter.
    const t = performance.now();
    if (slow.t && t - slow.t < 250) { slow.sum += t - slow.t; slow.n++; }
    slow.t = t;
    if (slow.n >= 40) {
      if (slow.sum / slow.n > 26 && ratio > 1) { ratio = Math.max(1, ratio - 0.4); renderer.setPixelRatio(ratio); renderer.setSize(W, H, false); last = ''; }
      slow.n = slow.sum = 0;
    }
    return true;
  }

  // World point (in the assembled robot's own coordinates) on a part, as screen pixels.
  const v = new Vector3();
  function project(part, p) {
    v.set(p[0], p[1], p[2]);
    if (part) v.add(parts[part].position);
    v.applyEuler(root.rotation).add(root.position).project(camera);
    return [(v.x * 0.5 + 0.5) * W, (-v.y * 0.5 + 0.5) * H];
  }
  // The other way round: a screen pixel to a point on the level plane at height y (robot coordinates).
  function unproject(px, py, y) {
    v.set((px / W) * 2 - 1, 1 - (py / H) * 2, 0.5).unproject(camera).sub(camera.position);
    const t = (y - camera.position.y) / v.y;
    return [camera.position.x + v.x * t, camera.position.z + v.z * t];
  }

  // ---- load ---------------------------------------------------------------
  async function load(onProgress) {
    const draco = new DRACOLoader().setDecoderPath('vendor/draco/');
    const loader = new GLTFLoader().setDRACOLoader(draco);
    const url = lite ? 'assets/micromouse-lite.glb' : 'assets/micromouse.glb';
    const size = lite ? 616368 : 1317928;
    const gltf = await loader.loadAsync(url, (e) => onProgress(Math.min(0.96, e.loaded / size)));
    draco.dispose();
    gltf.scene.updateMatrixWorld(true);
    const meshes = [];
    gltf.scene.traverse((o) => o.isMesh && meshes.push(o));
    const seen = new Set();
    for (const m of meshes) {
      m.geometry.applyMatrix4(m.matrixWorld);
      m.position.set(0, 0, 0); m.quaternion.identity(); m.scale.set(1, 1, 1);
      // GLTFLoader drops a suffix it does not like, so read the part name up to the first "__".
      const name = m.name.split('__')[0];
      const mat = m.material;
      if (!seen.has(mat)) { seen.add(mat); if (mat.name === 'MotorCap_R_0') mat.roughness = 0.5; }
      if (name === 'Cables') m.material = wireMaterial(m);
      if (name === 'Screws') { splitScrews(m); continue; }
      if (name === 'PCB') { splitBoard(m); continue; }
      put(GROUP_OF[name], m);
    }
    for (const [k, g] of Object.entries(parts)) { root.add(g); boxes[k] = new Box3().setFromObject(g); }
    await renderer.compileAsync(scene, camera);
    floor.material.uniforms.uShadow.value = contactShadow(renderer, root);
    last = '';
    onProgress(1);
  }

  function put(key, mesh) {
    if (!key) throw new Error('Unknown part in model: ' + mesh.name);
    parts[key] ||= new Group();
    mesh.castShadow = mesh.receiveShadow = true;
    if (key.startsWith('wheel')) {
      // Wheels turn about their axle, 17 mm above the floor.
      let hub = parts[key].children[0];
      if (!hub) { hub = new Group(); hub.position.y = WHEEL_R; hub.userData.side = key === 'wheelL' ? 1 : -1; parts[key].add(hub); spinners.push(hub); }
      mesh.position.y = -WHEEL_R;
      hub.add(mesh);
    } else parts[key].add(mesh);
  }

  // Give every wire vertex its cable number and how far along the wire it sits (0 at the board plug),
  // so wires can be drawn from plug to plug and picked out one cable at a time.
  function wireMaterial(m) {
    const col = +m.name.split('__')[1];
    const lines = WIRES.filter((w) => w[1] === col), pos = m.geometry.attributes.position;
    const T = new Float32Array(pos.count), C = new Float32Array(pos.count), D = new Float32Array(pos.count);
    const flows = lines.map((w) => flowOf(w));
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i) * 100, y = pos.getY(i) * 100, z = pos.getZ(i) * 100;
      let best = 1e9;
      for (let w = 0; w < lines.length; w++) {
        const [cable, , q] = lines[w], n = q.length / 3 - 1;
        for (let k = 0; k < n; k++) {
          const a = k * 3, dx = q[a + 3] - q[a], dy = q[a + 4] - q[a + 1], dz = q[a + 5] - q[a + 2];
          const t = Math.max(0, Math.min(1, ((x - q[a]) * dx + (y - q[a + 1]) * dy + (z - q[a + 2]) * dz) / (dx * dx + dy * dy + dz * dz || 1)));
          const d = (x - q[a] - dx * t) ** 2 + (y - q[a + 1] - dy * t) ** 2 + (z - q[a + 2] - dz * t) ** 2;
          if (d < best) { best = d; T[i] = (k + t) / n; C[i] = cable; D[i] = flows[w]; }
        }
      }
    }
    m.geometry.setAttribute('aT', new BufferAttribute(T, 1));
    m.geometry.setAttribute('aC', new BufferAttribute(C, 1));
    m.geometry.setAttribute('aD', new BufferAttribute(D, 1));
    wire.meshes.push(m);
    const mat = m.material.clone();
    mat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { uGrow: wire.uGrow, uCable: wire.uCable, uPick: wire.uPick, uFlow: wire.uFlow, uPhase: wire.uPhase });
      sh.vertexShader = 'attribute float aT, aC, aD; varying float vT, vC, vD;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvT = aT; vC = aC; vD = aD;');
      sh.fragmentShader = 'varying float vT, vC, vD; uniform float uGrow, uCable, uPick, uFlow, uPhase;\n' + sh.fragmentShader
        .replace('void main() {', 'void main() {\n if (uGrow < 1. && vT >= clamp((uGrow - vC * .07) / .37, 0., 1.)) discard;')
        .replace('#include <opaque_fragment>', 'outgoingLight *= mix(1., abs(vC - uCable) < .5 ? 1.35 : .14, uPick);\n' + FLOW + '#include <opaque_fragment>');
    };
    return mat;
  }

  // Which way the current runs in a wire, how many light pulses fit on it, and its voltage:
  // the whole part is pulses x direction, the volts are read from the cable number in the shader.
  function flowOf([cable, col, q]) {
    let len = 0;
    for (let i = 3; i < q.length; i += 3) len += Math.hypot(q[i] - q[i - 3], q[i + 1] - q[i - 2], q[i + 2] - q[i - 1]);
    let dir = 0;
    if (col === 4) dir = cable === 9 ? (q[0] > 25 ? 1 : -1) : cable === 8 ? (q[0] < 1 ? 1 : -1) : 1;
    if (col === 5) dir = cable === 7 ? -2 : 2; // orange: 5.0 V from the converter, 3.3 V to the encoders
    return dir * 100 + Math.sign(dir) * Math.max(1, Math.round(len / 13));
  }

  // The model stores all ten screws as one mesh. Six hold the two shells, four hold the motor caps.
  function splitScrews(m) {
    const pos = m.geometry.attributes.position, ix = m.geometry.index;
    const out = { bodyScrews: [], capL: [], capR: [] };
    for (let i = 0; i < ix.count; i += 3) {
      const a = ix.getX(i), b = ix.getX(i + 1), c = ix.getX(i + 2);
      const x = (pos.getX(a) + pos.getX(b) + pos.getX(c)) / 3, z = (pos.getZ(a) + pos.getZ(b) + pos.getZ(c)) / 3;
      const cap = Math.abs(z) < 0.135;
      out[cap ? (x < 0 ? 'capL' : 'capR') : 'bodyScrews'].push(a, b, c);
    }
    putSplit(m, out);
  }

  // Everything above the board inside a module's outline belongs to that module.
  function splitBoard(m) {
    const pos = m.geometry.attributes.position, ix = m.geometry.index, out = { pcb: [], esp: [], mpu: [], drv: [] };
    for (let i = 0; i < ix.count; i += 3) {
      const t = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)], mid = (f) => ((pos[f](t[0]) + pos[f](t[1]) + pos[f](t[2])) / 3) * 100;
      const x = mid('getX'), y = mid('getY'), z = mid('getZ');
      const k = y > BOARD_TOP && Object.keys(MODULES).find((n) => { const r = MODULES[n]; return x > r[0] && z > r[1] && x < r[2] && z < r[3]; });
      // The start button stands between two modules and stays on the board.
      out[k && !(x > -3.4 && x < 4.6 && z > -31 && z < -23) ? k : 'pcb'].push(...t);
    }
    putSplit(m, out);
  }

  function putSplit(m, out) {
    for (const k in out) {
      if (!out[k].length) continue;
      const g = new BufferGeometry();
      // Copy only the points this piece uses, so its size can be measured.
      const map = new Map(), idx = out[k].map((i) => { if (!map.has(i)) map.set(i, map.size); return map.get(i); });
      for (const n in m.geometry.attributes) {
        const a = m.geometry.attributes[n], s = a.itemSize, arr = new Float32Array(map.size * s);
        for (const [from, to] of map) for (let c = 0; c < s; c++) arr[to * s + c] = a.getComponent(from, c);
        g.setAttribute(n, new BufferAttribute(arr, s));
      }
      g.setIndex(idx);
      put(k, new Mesh(g, m.material));
    }
  }

  return { load, render, resize, project, unproject, sense, get size() { return [W, H]; }, info: renderer.info };
}

// Light pulses running along live wires. vD holds direction, a flag for orange wires, and pulses per wire.
const FLOW = /* glsl */`
  if (uFlow > 0.) {
    float mark = abs(vD), orange = step(150., mark), n = mark - (orange > .5 ? 200. : 100.);
    float p = fract(vT * n - sign(vD) * uPhase);
    float pulse = smoothstep(.35, .8, p) * (1. - smoothstep(.86, 1., p));
    vec3 volt = vC < 4.5 || (orange > .5 && vC < 6.5) ? vec3(.86, .82, .74) : orange > .5 ? vec3(.12, .8, .32) : vec3(1., .5, .08);
    vec3 lit = mark < 1. ? outgoingLight * .12 : volt * (.1 + 1.5 * pulse);
    outgoingLight = mix(outgoingLight, lit, uFlow);
  }
`;

// All walls and posts of the maze in one draw call. aSeen runs from 0 (unknown) to 1 (found by a laser).
function makeWalls() {
  const boxes = [...course.walls, ...course.posts];
  const geo = new BoxGeometry(1, 0.5, 1).translate(0, 0.25, 0);
  const seen = new InstancedBufferAttribute(new Float32Array(boxes.length), 1);
  geo.setAttribute('aSeen', seen);
  const mat = new MeshStandardMaterial({ color: '#ffffff', roughness: 0.75 });
  mat.onBeforeCompile = (sh) => {
    sh.vertexShader = 'attribute float aSeen; varying float vSeen, vTop;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSeen = aSeen; vTop = step(.5, normal.y);');
    sh.fragmentShader = 'varying float vSeen, vTop;\n' + sh.fragmentShader
      .replace('#include <color_fragment>', 'diffuseColor.rgb = mix(mix(vec3(.007), vec3(.02, .019, .016), vTop), mix(vec3(.045, .042, .036), vec3(.6, .55, .46), vTop), smoothstep(.45, 1., vSeen));')
      .replace('#include <opaque_fragment>', 'outgoingLight += vec3(.75, .16, .6) * vSeen * (1. - vSeen) * 3.;\n#include <opaque_fragment>'); // a flash of laser colour as it is found
  };
  const m = new InstancedMesh(geo, mat, boxes.length), M = new Matrix4();
  boxes.forEach((b, i) => m.setMatrixAt(i, M.makeScale(b.w, 1, b.d).setPosition(b.x, 0, b.z)));
  m.frustumCulled = false;
  let last = -1;
  m.show = (u, beam) => {
    if (last === u + beam * 9) return;
    last = u + beam * 9;
    boxes.forEach((b, i) => { seen.array[i] = Math.max(0, Math.min(1, b.seen <= 0 ? beam * 1.2 : (u - b.seen) / 0.02)); });
    seen.needsUpdate = true;
  };
  return m;
}

// The way the robot has come, as a thin line on the floor.
function makeTrail() {
  const N = 700, pos = new Float32Array((N + 1) * 6), idx = [];
  for (let i = 0; i <= N; i++) {
    const p = course.pose(i / N), w = 0.02, c = Math.cos(p.yaw) * w, s = Math.sin(p.yaw) * w;
    pos.set([p.x - c, 0.012, p.z + s, p.x + c, 0.012, p.z - s], i * 6);
    if (i < N) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3)); g.setIndex(idx);
  const m = new Mesh(g, new MeshBasicMaterial({ color: '#50b87a', side: DoubleSide, toneMapped: false }));
  m.frustumCulled = false;
  m.show = (u) => g.setDrawRange(0, Math.floor(u * N) * 6);
  return m;
}

// Studio: one large soft light above, thin strips at the edges, darkness elsewhere.
function studio(renderer) {
  const s = new Scene();
  const box = new BoxGeometry();
  const add = (x, y, z, sx, sy, sz, k, tint = '#ffffff') => {
    const m = new Mesh(box, new MeshBasicMaterial({ color: new Color(tint).multiplyScalar(k) }));
    m.position.set(x, y, z); m.scale.set(sx, sy, sz); s.add(m);
  };
  add(0, 0, 0, 40, 40, 40, 0.035); s.children[0].material.side = DoubleSide;
  add(0, 9, -1, 9, 0.2, 7, 7.5, '#fffdf9');
  add(-10, 3, 2, 0.2, 7, 1.2, 11, '#e6eeff');
  add(10, 3, 1, 0.2, 7, 1.2, 9, '#fffaf4');
  add(-5, 2.5, -10, 1, 6, 0.2, 6);
  add(4, 3, 10, 5, 1, 0.2, 6);
  const gen = new PMREMGenerator(renderer);
  const tex = gen.fromScene(s, 0.02).texture;
  gen.dispose();
  return tex;
}

// Floor: 18 cm maze grid, a soft pool of light, and the robot's contact shadow, all in one shader.
function makeFloor() {
  const mat = new ShaderMaterial({
    transparent: true, depthWrite: false,
    uniforms: { uRobotZ: { value: 0 }, uReveal: { value: 0 }, uLight: { value: 0 }, uShadowK: { value: 1 }, uOpen: { value: 0 }, uShadow: { value: null },
      uQuietA: { value: new Vector4() }, uQuietB: { value: new Vector4() }, uQuietMix: { value: 0 }, uAt: { value: new Vector2() }, uFloor: { value: 1 }, uYaw: { value: 0 }, uSoft: { value: 80 } },
    vertexShader: 'varying vec2 p; void main(){ vec4 w = modelMatrix * vec4(position,1.); p = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }',
    fragmentShader: /* glsl */`
      varying vec2 p;
      uniform float uFloor, uYaw, uRobotZ, uReveal, uLight, uShadowK, uOpen;
      uniform vec2 uAt; // the robot
      uniform sampler2D uShadow;
      uniform vec4 uQuietA, uQuietB; // text boxes, in screen pixels: centre, half-size
      uniform float uQuietMix, uSoft;
      const float CELL = ${CELL.toFixed(1)};
      float clearOf(vec4 b) { return smoothstep(-uSoft * .2, uSoft, length(max(abs(gl_FragCoord.xy - b.xy) - b.zw, 0.))); }
      void main() {
        vec2 g = p / CELL + .5;
        vec2 px = fwidth(g);
        vec2 d = abs(fract(g - .5) - .5);
        vec2 l = 1. - smoothstep(px * .5, px * 1.5, d - .0018);
        l *= clamp(.012 / px, .15, 1.);
        float line = max(l.x, l.y);
        // Small squares where maze posts stand.
        float post = (1. - smoothstep(.02, .02 + px.x, d.x)) * (1. - smoothstep(.02, .02 + px.y, d.y));

        float r = distance(p, uAt);
        float wave = 1. - smoothstep(uReveal - 1.2, uReveal, r);
        vec2 mid = p - vec2(uAt.x, min(uAt.y, 0.));
        float far = exp(-dot(mid, mid) * .028);

        // Cells the robot has entered stay lit.
        float cz = floor(g.y) * CELL;
        float inLane = step(abs(p.x), CELL * .5 + .02) * step(p.y, CELL * 1.5 + .02);
        float entered = smoothstep(0., .9, cz + CELL * .5 - (uRobotZ - .7));
        float lit = inLane * entered;

        float grid = max(line, post * .9) * (.2 + .5 * lit) * wave * far;
        // The grid steps back wherever there is text to read.
        grid *= mix(clearOf(uQuietA), clearOf(uQuietB), uQuietMix) * .94 + .06;
        float fill = lit * .035 * wave;
        float pool = uLight * .12 * exp(-r * r * .22);
        vec3 ink = mix(vec3(.93, .90, .85), vec3(.55, .80, .64), uOpen);

        vec2 o = p - uAt;
        o = mat2(cos(uYaw), sin(uYaw), -sin(uYaw), cos(uYaw)) * o;
        vec2 q = o / 3. + .5;
        float sh = texture2D(uShadow, vec2(q.x, q.y)).r * step(0., q.x) * step(q.x, 1.) * step(0., q.y) * step(q.y, 1.);
        float light = grid + fill + pool;
        light *= 1. - sh * uShadowK * .96;
        float dark = sh * uShadowK * .85 * uLight;
        float a = clamp(light + dark, 0., 1.);
        light *= uFloor; a *= uFloor;
        gl_FragColor = vec4(a > 0. ? ink * light / a : vec3(0.), a);
      }`,
  });
  const m = new Mesh(new PlaneGeometry(40, 40).rotateX(-Math.PI / 2), mat);
  m.renderOrder = -1;
  return m;
}

// Look at the robot from below, darker where it is closer to the floor, then blur. Done once.
function contactShadow(renderer, root) {
  const SIZE = 512;
  const opts = { depthBuffer: true };
  const A = new WebGLRenderTarget(SIZE, SIZE, opts), B = new WebGLRenderTarget(SIZE, SIZE, opts);
  const cam = new OrthographicCamera(-1.5, 1.5, 1.5, -1.5, 0, 1);
  cam.position.set(0, 0, 0); cam.up.set(0, 0, 1); cam.lookAt(0, 1, 0);
  const s = new Scene();
  s.background = new Color(0, 0, 0);
  s.overrideMaterial = new ShaderMaterial({
    side: DoubleSide, blending: NoBlending,
    vertexShader: 'varying float h; void main(){ vec4 w = modelMatrix*vec4(position,1.); h = w.y; gl_Position = projectionMatrix*viewMatrix*w; }',
    fragmentShader: 'varying float h; void main(){ gl_FragColor = vec4(vec3(exp(-h*3.2)),1.); }',
  });
  const parent = root.parent, z = root.position.clone();
  root.position.set(0, 0, 0);
  s.add(root);
  const tone = renderer.toneMapping;
  renderer.toneMapping = 0;
  renderer.shadowMap.needsUpdate = false;
  renderer.setRenderTarget(A);
  renderer.render(s, cam);
  parent.add(root);
  root.position.copy(z);

  const quad = new Scene();
  const blur = new ShaderMaterial({
    depthTest: false, uniforms: { t: { value: null }, d: { value: [0, 0] } },
    vertexShader: 'varying vec2 u; void main(){ u = uv; gl_Position = vec4(position.xy,0.,1.); }',
    fragmentShader: 'varying vec2 u; uniform sampler2D t; uniform vec2 d; void main(){ float s=0.,w=0.; for(int i=-8;i<=8;i++){ float k=exp(-float(i*i)/28.); s+=k*texture2D(t,u+d*float(i)).r; w+=k; } gl_FragColor=vec4(vec3(s/w),1.); }',
  });
  const m = new Mesh(new PlaneGeometry(2, 2), blur); m.frustumCulled = false; quad.add(m);
  let from = A, to = B;
  for (const k of [1, 1, 2.2, 2.2]) for (const d of [[k / SIZE, 0], [0, k / SIZE]]) {
    blur.uniforms.t.value = from.texture; blur.uniforms.d.value = d;
    renderer.setRenderTarget(to); renderer.render(quad, cam);
    [from, to] = [to, from];
  }
  renderer.setRenderTarget(null);
  renderer.toneMapping = tone;
  to.dispose();
  return from.texture;
}
