/**
 * MSIAScene: a small live 3D property for Mountain State Insurance.
 *
 *   const s = new MSIAScene(canvas, { home: 'house', truck: true, land: 'nd', view: 'hero' });
 *   s.set({ home: 'cabin' });          // anything can change at any time
 *   s.destroy();
 *
 * home:  house | renters | condo | manufactured | cabin | none
 * land:  nd | co          view: a key of VIEWS       night, lift, sold: true | false
 * shift: moves the whole picture sideways (0.2 = a fifth of the width) to leave room for text
 * tall screens use a view's `tall` value to sit lower, under the headline
 * lights: false keeps the windows dark at night
 * It draws only while something is moving. When it stops, render.js spends a moment softening
 * the light, then drawing ends, so an idle page costs nothing.
 */
import * as THREE from 'three';
import { C, mat, box, cyl, group, tree, glass, flat, lawn } from './kit.js';
import { clouds } from './textures.js';
import { Painter } from './render.js';
import * as homes from './homes.js';
import { truck, car } from './vehicles.js';
import { prairie, frontRange } from './land.js';

// target, distance, turn (deg), tilt (deg), sideways and vertical shift of the picture (share of its size)
const VIEWS = {
  hero: { t: [1, 2.6, 0], d: 52, az: 27, el: 9.5, sx: 0.2, sy: 0.16, tall: 0.24 },
  center: { t: [0.5, 2.6, 0], d: 47, az: 30, el: 11, sx: 0, sy: 0.09 },
  quote: { t: [1, 2.4, 0.5], d: 58, az: 32, el: 12, sx: 0, sy: 0.07 },
  whole: { t: [0, 2.2, 0], d: 45, az: 32, el: 22, sx: 0, sy: 0 },
  shed: { t: [-7.6, 1.6, -3], d: 30, az: 4, el: 15, sx: 0, sy: 0.05 },
  inside: { t: [0, 1.6, 0], d: 34, az: 24, el: 47, sx: 0, sy: 0.06 },
  walk: { t: [0.4, 1.4, 5], d: 23, az: -20, el: 12, sx: 0, sy: 0 },
  away: { t: [2, 2.4, 3], d: 44, az: 52, el: 10, sx: 0, sy: 0 },
  auto: { t: [7.6, 1.4, 8], d: 30, az: 34, el: 8, sx: 0.03, sy: 0.14 },
  drive: { t: [7.6, 1.1, 8], d: 24, az: 38, el: 13, sx: 0, sy: 0 }
};
const DAY = { sky: '#4f95d0', low: '#dcebf2', haze: '#cfe0ea', sun: '#ffecc8', sunI: 5.2, skyI: 1.15, env: 0.38, glow: 0, lamp: 0, cloud: 0.95 };
const NIGHT = { sky: '#041a26', low: '#1d4a5c', haze: '#143a49', sun: '#a9c8ea', sunI: 0.85, skyI: 0.5, env: 0.14, glow: 1.9, lamp: 16, cloud: 0.12 };
const SUN = new THREE.Vector3(-26, 27, 25);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const pop = (t) => 1 + 2.2 * Math.pow(t - 1, 3) + 1.2 * Math.pow(t - 1, 2);
const mix = (a, b, t) => a + (b - a) * t;

class MSIAScene {
  constructor(canvas, state = {}) {
    this.canvas = canvas;
    this.state = { home: 'house', truck: true, car: false, land: 'nd', night: false, lift: false, sold: false, view: 'center', shift: 0, ...state };
    this.still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this.r = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
    this.r.shadowMap.enabled = true;
    this.r.shadowMap.type = THREE.PCFShadowMap;
    this.r.toneMapping = THREE.NeutralToneMapping;
    this.r.toneMappingExposure = 0.92;
    const small = Math.min(window.innerWidth, window.innerHeight) < 600;
    this.paint = new Painter(this.r, state.samples || (small ? 24 : 48));
    this.shadowSize = small ? 1024 : 2048;
    this.scene = new THREE.Scene();
    this.scene.fog = new THREE.Fog('#ffffff', 60, 165);
    this.cam = new THREE.PerspectiveCamera(26, 1, 2, 1400);
    this.tweens = new Map();
    this.shown = {};
    this.drag = { az: 0, el: 0 };
    this.night = this.state.night ? 1 : 0;
    this.view = { ...VIEWS[this.state.view], t: [...VIEWS[this.state.view].t] };
    this.build();
    this.light(this.night);
    for (const k of ['home', 'land', 'truck', 'car', 'sold']) this.swap(k, false);
    if (this.state.lift) this.lift(1);
    this.listen();
    this.size();
    this.draw();
  }

  build() {
    const s = this.scene;
    this.hemi = new THREE.HemisphereLight('#dcebf5', '#8d9470', 1);
    const lamp = (cast) => {
      const l = new THREE.DirectionalLight('#ffffff', 1), c = l.shadow.camera;
      l.position.copy(SUN); l.castShadow = cast;
      l.shadow.mapSize.set(this.shadowSize, this.shadowSize); l.shadow.bias = -0.0005; l.shadow.normalBias = 0.04;
      Object.assign(c, { left: -30, right: 30, top: 27, bottom: -24, near: 1, far: 120 });
      return l;
    };
    this.sun = lamp(true);
    // Stands in for light from the whole sky. Each refining pass sends it from a new direction.
    this.fill = lamp(true); this.fill.intensity = 0; this.fill.shadow.mapSize.set(1024, 1024); this.fill.shadow.normalBias = 0.09;
    this.porch = [-3, 3.2].map((x) => { const p = new THREE.PointLight('#ffb765', 0, 11, 1.8); p.position.set(x, 1.7, 4.9); s.add(p); return p; });
    s.add(this.hemi, this.sun, this.fill);

    this.dome = new THREE.Mesh(new THREE.SphereGeometry(230, 32, 48), new THREE.MeshBasicMaterial({ side: THREE.BackSide, vertexColors: true, fog: false, toneMapped: false }));
    this.dome.geometry.setAttribute('color', new THREE.Float32BufferAttribute(new Float32Array(this.dome.geometry.attributes.position.count * 3), 3));
    this.dome.scale.setScalar(2.8);
    this.cloud = new THREE.Mesh(new THREE.SphereGeometry(600, 48, 16, 0, Math.PI * 2, Math.PI * 0.27, Math.PI * 0.23), new THREE.MeshBasicMaterial({ map: clouds(), side: THREE.BackSide, transparent: true, fog: false, depthWrite: false }));
    this.cloud.rotation.y = 2.1;
    s.add(this.dome, this.cloud);
    this.pmrem = new THREE.PMREMGenerator(this.r);

    const disc = new THREE.CircleGeometry(220, 64); disc.rotateX(-Math.PI / 2);
    const uv = disc.attributes.uv, dp = disc.attributes.position; for (let i = 0; i < uv.count; i++) uv.setXY(i, dp.getX(i), dp.getZ(i));
    const ground = new THREE.Mesh(disc, mat(C.grass)); ground.receiveShadow = true;
    s.add(ground);
    this.yard = group(s);
    box(this.yard, C.asphalt, 240, 0.05, 5.6, 0, 0, 18.5, false);
    for (let x = -70; x < 70; x += 5) box(this.yard, flat('#e7e3d2'), 2.2, 0.056, 0.13, x, 0, 18.5, false);
    box(this.yard, C.concrete, 240, 0.09, 1.3, 0, 0, 14.4, false);
    box(this.yard, flat('#c2c2bb'), 240, 0.13, 0.22, 0, 0, 15.6, false);
    for (let x = -60; x < 60; x += 1.6) box(this.yard, flat('#8f8f88'), 0.03, 0.093, 1.3, x, 0, 14.4, false);
    for (const z of [4.6, 7.8, 11]) box(this.yard, flat('#8f8f88'), 7.2, 0.083, 0.03, 7.7, 0, z, false);
    box(this.yard, flat('#8f8f88'), 0.03, 0.083, 12.6, 7.7, 0, 9.5, false);
    lawn(this.yard, 34000, (x, z) => (x > 3.9 && x < 11.5 && z > 3) || (Math.abs(x) < 0.9 && z > 3) || (Math.abs(x) < 7.6 && Math.abs(z) < 3.4) || (z > 13.6));
    box(this.yard, C.concrete, 7.2, 0.08, 12.6, 7.7, 0, 9.5, false);
    box(this.yard, C.concrete, 1.5, 0.08, 8.6, 0, 0, 9.8, false);
    box(this.yard, C.wood, 0.14, 1.2, 0.14, 3.3, 0, 13.2); box(this.yard, flat(C.navy, { roughness: 0.4 }), 0.36, 0.3, 0.7, 3.3, 1.15, 13.2); { const t = cyl(this.yard, flat(C.navy, { roughness: 0.4 }), 0.18, 0.18, 0.7, 0, 0, 0, 20); t.rotation.x = Math.PI / 2; t.position.set(3.3, 1.45, 13.2); } box(this.yard, flat('#c0392b'), 0.02, 0.24, 0.1, 3.5, 1.4, 13.05);
    [[-13.5, 9, 1.35], [-16, -8, 1.5], [21, -13, 1.4], [-21, 3, 1.05], [19, 8, 1.2]].forEach(([x, z, k], i) => tree(this.yard, x, z, k, i % 2));
    this.slot = { home: group(s), land: group(s, 0, 0, 0, 0.47), truck: group(s, 6, 0.08, 9.6, -Math.PI / 2), car: group(s, 9.4, 0.08, 9.2, -Math.PI / 2), sold: group(s, -4.2, 0, 11.6, 0.3) };
  }

  make(key, value) {
    if (key === 'home') return value in homes ? homes[value]() : null;
    if (key === 'land') return value === 'co' ? frontRange() : prairie();
    if (!value) return null;
    if (key === 'truck') return truck();
    if (key === 'car') return car();
    const g = group();
    box(g, C.wood, 0.16, 2.3, 0.16, -0.95, 0, 0); box(g, C.wood, 2.1, 0.14, 0.14, 0, 2.1, 0);
    box(g, flat(C.navy, { roughness: 0.4 }), 1.7, 1.05, 0.06, 0.15, 0.95, 0); box(g, flat(C.lime, { roughness: 0.4 }), 1.7, 0.3, 0.08, 0.15, 1.7, 0);
    return g;
  }
  swap(key, animate = true) {
    const old = this.shown[key], next = this.make(key, this.state[key]), slot = this.slot[key];
    this.shown[key] = next;
    const drop = () => old && (slot.remove(old), old.traverse((o) => o.geometry && o.geometry.dispose()));
    if (next) slot.add(next);
    if (!animate || this.still) { drop(); return; }
    if (next) next.scale.setScalar(0.001);
    this.tween(key, 950, (t) => {
      const out = Math.min(1, t / 0.32), inn = Math.max(0, (t - 0.26) / 0.74);
      if (old) old.scale.set(1, Math.max(0.001, 1 - ease(out)), 1);
      if (old && out === 1) old.visible = false;
      if (next) { const k = Math.max(0.001, pop(inn)); next.scale.set(key === 'land' ? 1 : mix(0.8, 1, Math.min(1, inn * 1.6)), k, key === 'land' ? 1 : mix(0.8, 1, Math.min(1, inn * 1.6))); }
    }, () => { drop(); if (next) next.scale.setScalar(1); });
  }
  lift(k) {
    const h = this.shown.home, roof = h && h.userData.roof;
    if (!roof) return;
    if (roof.userData.y == null) roof.userData.y = roof.position.y;
    roof.position.y = roof.userData.y + k * 6.4;
    roof.position.z = -k * 6;
    roof.rotation.x = -k * 0.35;
    this.lifted = k;
  }
  light(n) {
    const L = (a, b) => new THREE.Color(a).lerp(new THREE.Color(b), n);
    const low = L(DAY.low, NIGHT.low), sky = L(DAY.sky, NIGHT.sky), m = (k) => mix(DAY[k], NIGHT[k], n);
    this.scene.fog.color.copy(L(DAY.haze, NIGHT.haze));
    this.sun.color.copy(L(DAY.sun, NIGHT.sun)); this.sun.intensity = m('sunI');
    this.skyI = m('skyI'); this.hemi.intensity = this.skyI;
    this.fill.color.copy(L('#d5e8f7', '#6f9dbd'));
    const on = this.state.lights === false ? 0 : 1;
    glass.emissiveIntensity = m('glow') * on; this.porch.forEach((p) => { p.intensity = m('lamp') * on; });
    this.cloud.material.opacity = m('cloud');
    const p = this.dome.geometry.attributes.position, c = this.dome.geometry.attributes.color, k = new THREE.Color();
    for (let i = 0; i < p.count; i++) { k.copy(low).lerp(sky, Math.pow(Math.min(1, Math.max(0, p.getY(i) / 105)), 0.7)); c.setXYZ(i, k.r, k.g, k.b); }
    c.needsUpdate = true;
    if (n === 0 || n === 1 || !this.scene.environment) this.reflect();
    this.scene.environmentIntensity = m('env');
    this.night = n;
  }

  // Glass, water and car paint mirror the current sky.
  reflect() {
    const e = new THREE.Scene(), d = this.dome.clone(), floor = new THREE.Mesh(new THREE.CircleGeometry(600, 32), new THREE.MeshBasicMaterial({ color: this.night ? '#0b1d14' : '#6d8a45' }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -2; e.add(d, this.cloud.clone(), floor);
    const old = this.env; this.env = this.pmrem.fromScene(e, 0, 1, 1500); this.scene.environment = this.env.texture; if (old) old.dispose();
  }

  set(patch) {
    const prev = this.state;
    this.state = { ...prev, ...patch };
    for (const k of ['home', 'land', 'truck', 'car', 'sold']) if (this.state[k] !== prev[k]) this.swap(k);
    if (this.state.night !== prev.night || this.state.lights !== prev.lights) { const a = this.night, b = this.state.night ? 1 : 0; this.tween('night', 900, (t) => this.light(mix(a, b, ease(t)))); }
    if (this.state.lift !== prev.lift || this.state.home !== prev.home) { const a = this.lifted || 0, b = this.state.lift ? 1 : 0; if (a !== b) this.tween('lift', 1000, (t) => this.lift(mix(a, b, ease(t)))); }
    if (this.state.view !== prev.view) {
      const a = { ...this.view, t: [...this.view.t] }, b = VIEWS[this.state.view], d = { ...this.drag };
      this.tween('view', 1300, (t) => {
        const e = ease(t);
        for (const k of ['d', 'az', 'el', 'sx', 'sy']) this.view[k] = mix(a[k], b[k], e);
        this.view.t = a.t.map((v, i) => mix(v, b.t[i], e));
        this.drag.az = d.az * (1 - e); this.drag.el = d.el * (1 - e);
      });
    }
    this.wake();
  }
  tween(key, ms, fn, end) {
    const old = this.tweens.get(key);
    if (old && old.end) old.end();
    if (this.still) { fn(1); if (end) end(); return; }
    this.tweens.set(key, { ms, fn, end, t0: performance.now() });
    this.wake();
  }
  wake() {
    this.settled = false;
    this.run();
  }
  run() {
    if (this.raf || this.dead) return;
    const step = (now) => {
      this.raf = 0;
      for (const [k, w] of [...this.tweens]) {
        const t = Math.min(1, Math.max(0, (now - w.t0) / w.ms));
        w.fn(t);
        if (t === 1) { this.tweens.delete(k); if (w.end) w.end(); }
      }
      if (this.tweens.size || !this.settled) { this.draw(); this.settled = !this.tweens.size; this.raf = requestAnimationFrame(step); return; }
      if (!this.paint.done && !this.hidden) {
        // Spend about 2.5 seconds at most. A device too slow for 8 passes keeps the quick frame.
        const t = performance.now(), P = this.paint;
        if (P.n === 1) this.t0 = t;
        if (P.n === 2 && !this.state.samples) {
          const ms = t - this.t0;
          if (ms > 300) { P.n = P.samples; P.show(0); return; }
          P.samples = Math.max(8, Math.min(P.samples, Math.floor(2500 / ms)));
        }
        this.refine(); this.raf = requestAnimationFrame(step);
      }
    };
    this.raf = requestAnimationFrame(step);
  }

  listen() {
    let from = null;
    const c = this.canvas;
    c.style.touchAction = 'pan-y';
    this.on = [
      [c, 'pointerdown', (e) => { from = { x: e.clientX, y: e.clientY, ...this.drag }; c.setPointerCapture(e.pointerId); }],
      [c, 'pointermove', (e) => {
        if (!from) return;
        this.drag.az = Math.max(-75, Math.min(75, from.az - (e.clientX - from.x) * 0.22));
        this.drag.el = Math.max(-9, Math.min(28, from.el + (e.clientY - from.y) * 0.12));
        this.wake();
      }],
      [c, 'pointerup', () => { from = null; }],
      [c, 'pointercancel', () => { from = null; }]
    ];
    this.on.forEach(([t, n, f]) => t.addEventListener(n, f));
    this.ro = new ResizeObserver(() => { this.size(); this.draw(); this.wake(); });
    this.io = new IntersectionObserver(([e]) => { this.hidden = !e.isIntersecting; if (!this.hidden) this.run(); });
    this.io.observe(c);
    this.ro.observe(c.parentElement);
  }
  size() {
    const b = this.canvas.parentElement, w = b.clientWidth || 800, h = b.clientHeight || 500;
    this.w = w; this.h = h;
    // Sharp on small screens, but never more than about 3 million pixels.
    const ratio = Math.min(2, Math.max(1.25, window.devicePixelRatio || 1), Math.sqrt(3.2e6 / (w * h)));
    this.r.setPixelRatio(ratio);
    this.r.setSize(w, h, false);
    this.paint.size(Math.round(w * ratio), Math.round(h * ratio));
  }
  frame(jx = 0, jy = 0) {
    const v = this.view, narrow = this.w / this.h < 0.8;
    this.tall = VIEWS[this.state.view].tall || 0;
    const az = ((v.az + this.drag.az) * Math.PI) / 180, el = (Math.max(4, v.el + this.drag.el) * Math.PI) / 180;
    const d = v.d * Math.min(2.3, Math.max(1, 1.5 / (this.w / this.h)));
    this.cam.aspect = this.w / this.h;
    this.cam.position.set(v.t[0] + d * Math.sin(az) * Math.cos(el), v.t[1] + d * Math.sin(el), v.t[2] + d * Math.cos(az) * Math.cos(el));
    this.cam.lookAt(...v.t);
    this.cam.setViewOffset(this.w, this.h, -(narrow ? 0 : v.sx + this.state.shift) * this.w + jx, -(narrow ? this.tall : v.sy) * this.h + jy, this.w, this.h);
    this.scene.fog.near = d + 18; this.scene.fog.far = d + 400;
  }
  draw() {
    this.frame();
    this.hemi.intensity = this.skyI; this.fill.intensity = 0; this.fill.castShadow = false;
    this.sun.position.copy(SUN); this.sun.shadow.radius = 2.5;
    this.paint.quick(this.scene, this.cam);
  }
  refine() {
    this.fill.castShadow = true; this.sun.shadow.radius = 1;
    this.hemi.intensity = this.skyI * 0.3; this.fill.intensity = this.skyI * 1.75;
    this.paint.refine(this.scene, this.cam, (a, b, c, d) => {
      this.frame(a - 0.5, b - 0.5);
      const t = a * Math.PI * 2, r = Math.sqrt(b) * 1.5;
      this.sun.position.set(SUN.x + Math.cos(t) * r, SUN.y + Math.sin(t) * r, SUN.z - Math.cos(t) * r);
      const up = 0.12 + 0.88 * c, side = Math.sqrt(1 - up * up), q = d * Math.PI * 2;
      this.fill.position.set(Math.cos(q) * side * 46, up * 46, Math.sin(q) * side * 46);
    });
  }
  destroy() {
    this.dead = true;
    cancelAnimationFrame(this.raf);
    this.ro.disconnect(); this.io.disconnect(); this.paint.dispose(); this.pmrem.dispose();
    this.on.forEach(([t, n, f]) => t.removeEventListener(n, f));
    this.r.dispose();
  }
}
window.MSIAScene = MSIAScene;
