// Shared colors, materials and small building helpers.
import * as THREE from 'three';
import { toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { texture } from './textures.js';

export const C = {
  lime: '#7fbf26', leaf: '#5f8f3a', green: '#2f6a45', teal: '#1f5b50', navy: '#0a3f4c',
  siding: '#f4f5f0', sidingTeal: '#2c6a63', sidingClay: '#b0754a', wall: '#f7f7f3', trim: '#e9ece8',
  roof: '#56656a', wood: '#b07a4a', deck: '#a8744a', stone: '#b9b3a8', brick: '#a5634a',
  concrete: '#d2d1ca', asphalt: '#6d7274', grass: '#8ba65a', grassDark: '#7fa04a', wheat: '#d9b96a', soil: '#a58f6a',
  water: '#4f8fa3', rubber: '#1b2023', metal: '#d3d8d8', cloth: '#3a6f6a'
};
// Which surfaces get a pattern: [texture, size of one tile in meters, bump, roughness]
const SURFACE = {
  [C.siding]: ['siding', 1.5, 0.9, 0.75], [C.sidingTeal]: ['siding', 1.5, 1.6, 0.75], [C.sidingClay]: ['siding', 1.5, 1.6, 0.75],
  [C.roof]: ['shingle', 2.6, 2.4, 0.95], [C.wood]: ['wood', 1.3, 0.8, 0.75], [C.deck]: ['wood', 1.1, 1, 0.8], [C.stone]: ['brick', 1.6, 1.8, 0.95], [C.brick]: ['brick', 1.25, 1.6, 0.95],
  [C.concrete]: ['concrete', 3, 0.5, 0.95], [C.asphalt]: ['asphalt', 3, 0.8, 0.97], [C.grass]: ['grass', 7, 1.6, 1], [C.grassDark]: ['crops', 9, 2, 1], [C.wheat]: ['crops', 9, 2, 1], [C.soil]: ['crops', 9, 2, 1], [C.metal]: ['metal', 4, 1.4, 0.45]
};
const cache = new Map();
export const mat = (color, opts = {}) => {
  const key = color + JSON.stringify(opts);
  if (!cache.has(key)) {
    const s = SURFACE[color], base = s ? { ...texture(s[0], s[1]), bumpScale: s[2], roughness: s[3] } : { roughness: 0.72 };
    cache.set(key, new THREE.MeshStandardMaterial({ color, metalness: 0, ...base, ...opts }));
  }
  return cache.get(key);
};
// One material for every house window, so the engine can switch the lights on.
export const glass = new THREE.MeshPhysicalMaterial({ color: '#4d6a73', roughness: 0.06, metalness: 0.15, envMapIntensity: 2.6, emissive: '#ffc777', emissiveIntensity: 0 });
export const tint = new THREE.MeshPhysicalMaterial({ color: '#1d2f36', roughness: 0.05, metalness: 0.2, envMapIntensity: 2.4 });
export const paint = (color) => new THREE.MeshPhysicalMaterial({ color, roughness: 0.38, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.5 });
export const chrome = new THREE.MeshStandardMaterial({ color: '#cfd6d8', roughness: 0.22, metalness: 0.9, envMapIntensity: 1.6 });
export const flat = (color, opts) => mat(color, { map: null, bumpMap: null, ...opts });

// Texture coordinates in meters, taken from whichever way the surface faces.
const meters = (g) => {
  const p = g.attributes.position, n = g.attributes.normal, uv = new Float32Array(p.count * 2);
  for (let i = 0; i < p.count; i++) {
    const x = Math.abs(n.getX(i)), y = Math.abs(n.getY(i)), z = Math.abs(n.getZ(i));
    const [a, b] = y >= x && y >= z ? [p.getX(i), p.getZ(i)] : x >= z ? [p.getZ(i), p.getY(i)] : [p.getX(i), p.getY(i)];
    uv[i * 2] = a; uv[i * 2 + 1] = b;
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
};
export const add = (mesh, parent, cast = true) => { mesh.castShadow = cast; mesh.receiveShadow = true; if (parent) parent.add(mesh); return mesh; };
const pick = (m) => (typeof m === 'string' ? mat(m) : m);

// Box placed by its base center.
export const box = (parent, m, w, h, d, x = 0, y = 0, z = 0, cast = true) => {
  const g = new THREE.BoxGeometry(w, h, d);
  g.translate(0, h / 2, 0);
  const b = new THREE.Mesh(meters(g), pick(m));
  b.position.set(x, y, z);
  return add(b, parent, cast);
};
export const cyl = (parent, m, rTop, rBottom, h, x = 0, y = 0, z = 0, seg = 20) => {
  const c = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBottom, h, seg), pick(m));
  c.position.set(x, y + h / 2, z);
  return add(c, parent);
};
export const extrude = (parent, m, pts, depth) => {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map((p) => new THREE.Vector2(p[0], p[1]))), { depth, bevelEnabled: false });
  g.translate(0, 0, -depth / 2);
  return add(new THREE.Mesh(meters(g), pick(m)), parent);
};
// A rounded, smooth body: corners softened by `r`, then shaped by `bend(point)`.
export const sculpt = (parent, m, pts, depth, r, bevel, bend) => {
  const s = new THREE.Shape(), n = pts.length, v = pts.map((p) => new THREE.Vector2(p[0], p[1]));
  v.forEach((p, i) => {
    const a = v[(i + n - 1) % n], b = v[(i + 1) % n], ra = Math.min(p[2] || r, p.distanceTo(a) / 2.05), rb = Math.min(r, p.distanceTo(b) / 2.05);
    const A = p.clone().lerp(a, ra / p.distanceTo(a)), B = p.clone().lerp(b, rb / p.distanceTo(b));
    if (i) s.lineTo(A.x, A.y); else s.moveTo(A.x, A.y);
    s.quadraticCurveTo(p.x, p.y, B.x, B.y);
  });
  let g = new THREE.ExtrudeGeometry(s, { depth: depth - bevel * 2, steps: 6, bevelEnabled: true, bevelSize: bevel, bevelOffset: -bevel, bevelThickness: bevel, bevelSegments: 5, curveSegments: 7 });
  g.translate(0, 0, -(depth - bevel * 2) / 2);
  if (bend) { const p = g.attributes.position, q = new THREE.Vector3(); for (let i = 0; i < p.count; i++) { q.fromBufferAttribute(p, i); bend(q); p.setXYZ(i, q.x, q.y, q.z); } }
  g.computeVertexNormals();
  g = toCreasedNormals(g, 0.75);
  return add(new THREE.Mesh(g, pick(m)), parent);
};
export const group = (parent, x = 0, y = 0, z = 0, ry = 0) => {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; if (parent) parent.add(g); return g;
};
// Gable roof whose ridge runs along x, with fascia, soffit and the end walls.
export const gable = (parent, { w, d, rise, over = 0.45, color = C.roof, wall = C.siding, thick = 0.13 }) => {
  const g = group(parent);
  const ends = extrude(g, wall, [[-d / 2, 0], [d / 2, 0], [0, rise]], w - 0.02);
  ends.rotation.y = Math.PI / 2;
  const run = d / 2 + over, len = Math.hypot(run, (rise * run) / (d / 2)), a = Math.atan2(rise, d / 2);
  for (const s of [1, -1]) {
    const slope = group(g, 0, rise + 0.02, 0);
    slope.rotation.x = s * a;
    box(slope, C.trim, w + over * 2 - 0.04, 0.12, len - 0.02, 0, 0, (s * len) / 2);
    box(slope, color, w + over * 2 + 0.08, thick - 0.05, len + 0.06, 0, 0.12, (s * len) / 2);
    const gutter = box(slope, C.trim, w + over * 2, 0.13, 0.13, 0, 0, s * (len + 0.05)); gutter.rotation.x = -s * a;
  }
  box(g, color, w + over * 2 + 0.1, 0.07, 0.3, 0, rise + 0.2, 0);
  return g;
};
// Window on the front (+z) face, or rotated with ry: casing, sill, set-back glass and muntins.
export const win = (parent, w, h, x, y, z, ry = 0, bars = 1, frame = C.wall) => {
  const g = group(parent, x, y, z, ry), f = flat(frame), n = flat(C.navy, { roughness: 0.5 });
  box(g, f, w + 0.36, 0.17, 0.12, 0, h + 0.04, 0.02); box(g, f, w + 0.46, 0.09, 0.2, 0, -0.13, 0.05);
  for (const s of [-1, 1]) box(g, f, 0.15, h + 0.08, 0.11, s * (w / 2 + 0.1), -0.04, 0.02);
  box(g, glass, w, h, 0.03, 0, 0, -0.02);
  for (const s of [-1, 1]) box(g, n, 0.06, h, 0.08, s * (w / 2 - 0.03), 0, 0.01);
  for (const yy of [0, h - 0.06, h / 2 - 0.03]) box(g, n, w, 0.06, 0.08, 0, yy, 0.01);
  for (let i = 1; i <= bars; i++) box(g, n, 0.05, h, 0.08, -w / 2 + (w * i) / (bars + 1), 0, 0.01);
  return g;
};
export const door = (parent, x, y, z, ry = 0, color = C.lime) => {
  const g = group(parent, x, y, z, ry), leaf = flat(color, { roughness: 0.4 });
  for (const s of [-1, 1]) box(g, flat(C.wall), 0.15, 2.36, 0.14, s * 0.6, 0, 0.02);
  box(g, flat(C.wall), 1.5, 0.2, 0.18, 0, 2.3, 0.03);
  box(g, leaf, 1.05, 2.28, 0.08);
  for (const s of [-1, 1]) { box(g, leaf, 0.36, 0.72, 0.05, s * 0.24, 0.22, 0.045); box(g, leaf, 0.36, 0.5, 0.05, s * 0.24, 1.08, 0.045); }
  box(g, glass, 0.78, 0.34, 0.05, 0, 1.78, 0.03);
  const k = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 10), chrome); k.position.set(0.42, 1.02, 0.11); add(k, g);
  return g;
};

// ---- Plants: thousands of small leaves, shaded as if each clump were round. ----
let seed = 7;
export const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
const leaves = (n, place, size, tones) => {
  const pos = [], nor = [], col = [], c = new THREE.Color(), a = new THREE.Vector3(), b = new THREE.Vector3(), q = new THREE.Vector3();
  for (let i = 0; i < n; i++) {
    const { p, normal, shade = 1, k = 1, dir } = place(i);
    a.copy(dir || q.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5)).normalize();
    b.set(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).cross(a).normalize();
    const s = size * k * (0.65 + rnd() * 0.7), A = a.clone().multiplyScalar(s), B = b.clone().multiplyScalar(s * (dir ? 0.3 : 0.55));
    c.set(tones[Math.floor(rnd() * tones.length)]).multiplyScalar(shade * (0.82 + rnd() * 0.36));
    const P = [p.clone().add(A), p.clone().add(B), p.clone().sub(A), p.clone().sub(A), p.clone().sub(B), p.clone().add(A)];
    P.forEach((v) => { pos.push(v.x, v.y, v.z); nor.push(normal.x, normal.y, normal.z); col.push(c.r, c.g, c.b); });
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  return g;
};
const leafMat = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.75 });
// Both sides of a leaf use the clump's normal, or the backs would go black.
leafMat.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', '#include <normal_fragment_begin>\n normal = normalize( vNormal );'); };
const ball = (r) => { const v = new THREE.Vector3(rnd() - 0.5, rnd() - 0.5, rnd() - 0.5).normalize(); return { v, d: r * (0.62 + 0.38 * Math.cbrt(rnd())) }; };
const once = {}, keep = (k, f) => (once[k] = once[k] || f());
const crown = (variant, tones) => keep('crown' + variant + tones[0], () => {
  const blobs = Array.from({ length: 11 }, (_, i) => { const a = i * 2.4 + variant, h = i / 10; return { c: new THREE.Vector3(Math.cos(a) * (0.95 - h * 0.45), 1.9 + h * 1.9, Math.sin(a) * (0.95 - h * 0.45)), r: 0.95 - h * 0.28 + 0.12 * Math.sin(i * 3 + variant) }; });
  const mid = new THREE.Vector3(0, 2.7, 0);
  return leaves(3400, () => { const b = blobs[Math.floor(rnd() * blobs.length)], { v, d } = ball(b.r), p = b.c.clone().addScaledVector(v, d); return { p, normal: v.clone().multiplyScalar(0.6).add(p.clone().sub(mid).normalize()).normalize(), shade: 0.62 + 0.38 * Math.min(1, d / b.r) + 0.08 * (p.y - 2.6) }; }, 0.15, tones);
});
export const tree = (parent, x, z, s = 1, tone = 0) => {
  const g = group(parent, x, 0, z, x + z * 2); g.scale.setScalar(s);
  const bark = flat('#6b5442', { roughness: 0.95 });
  cyl(g, bark, 0.12, 0.21, 2.1, 0, 0, 0, 9);
  for (let i = 0; i < 4; i++) { const b = cyl(g, bark, 0.04, 0.09, 1.3, 0, 0, 0, 6), a = i * 1.7; b.position.set(Math.cos(a) * 0.32, 2.2, Math.sin(a) * 0.32); b.rotation.set(Math.sin(a) * 0.55, 0, -Math.cos(a) * 0.55); }
  add(new THREE.Mesh(crown(Math.abs(Math.round(x * 3)) % 3, tone ? ['#3f6f38', '#4c7d3b', '#386636'] : ['#6d9a3c', '#5d8b38', '#7da544']), leafMat), g);
  return g;
};
const needles = (v) => keep('pine' + v, () => leaves(2100, (i) => {
  const h = Math.pow(i / 2100, 1.25), tier = Math.floor(h * 9), f = (h * 9) % 1, R = 1.45 * (1 - h) * (0.62 + 0.55 * (1 - f)) + 0.05, a = rnd() * 6.283, k = Math.sqrt(rnd()) * 0.75 + 0.25;
  const p = new THREE.Vector3(Math.cos(a) * R * k, 0.75 + h * 4.5 - k * 0.22 * (1 - h), Math.sin(a) * R * k), out = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
  return { p, normal: out.clone().multiplyScalar(0.8).add(new THREE.Vector3(0, 0.6, 0)).normalize(), dir: out.clone().add(new THREE.Vector3((rnd() - 0.5) * 0.7, -0.38, (rnd() - 0.5) * 0.7)), shade: 0.45 + 0.6 * k + tier * 0.01, k: 1.15 - h * 0.45 };
}, 0.3, [['#2f5a41', '#37664a', '#2a5140'], ['#3f6b45', '#48764b', '#38623f']][v]));
export const pine = (parent, x, z, s = 1, v = 0) => {
  const g = group(parent, x, 0, z, x * 3 + z); g.scale.setScalar(s);
  cyl(g, flat('#5d4a3b', { roughness: 0.95 }), 0.09, 0.18, 1.6, 0, 0, 0, 8);
  add(new THREE.Mesh(needles(v ? 1 : 0), leafMat), g);
  return g;
};
export const shrub = (parent, x, z, r = 0.45, light = true) => {
  const geo = keep('shrub' + light, () => leaves(620, () => { const { v, d } = ball(1); const p = v.clone().multiplyScalar(d); p.y = Math.abs(p.y) * 0.95; return { p, normal: v, shade: 0.55 + 0.45 * d + 0.12 * p.y }; }, 0.2, light ? ['#7fa83c', '#8fb646', '#6f9a38'] : ['#3d6b3b', '#4a7a42', '#355f38']));
  const m = add(new THREE.Mesh(geo, leafMat), parent); m.position.set(x, 0, z); m.scale.setScalar(r * 1.12); m.rotation.y = x * 5;
  return m;
};
// Short blades across the yard, skipping the driveway and walk.
export const lawn = (parent, n, skip) => {
  const g = leaves(n, () => {
    let x, z; do { x = -30 + rnd() * 62; z = -16 + rnd() * 29.6; } while (skip(x, z));
    const up = new THREE.Vector3((rnd() - 0.5) * 0.8, 1, (rnd() - 0.5) * 0.8);
    return { p: new THREE.Vector3(x, 0.05, z), normal: new THREE.Vector3(0, 1, 0), dir: up, shade: 0.85 + 0.2 * Math.sin(x * 0.4) * Math.cos(z * 0.5) };
  }, 0.1, ['#8aa654', '#7d9b4c', '#9bb163', '#82a052']);
  const m = new THREE.Mesh(g, leafMat); m.receiveShadow = true; parent.add(m); return m;
};
