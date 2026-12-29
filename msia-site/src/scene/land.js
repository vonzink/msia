// Two backdrops: Dakota prairie and the Colorado Front Range.
import * as THREE from 'three';
import { C, box, cyl, group, pine, tree, flat, add } from './kit.js';
import { fbm } from './textures.js';

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
// Ridged terrain: forest at the bottom, rock above it, snow on the high, gentle ground.
const range = (parent, { x, z, w, d, h, seed, snow }) => {
  const g = new THREE.PlaneGeometry(w, d, 210, 80); g.rotateX(-Math.PI / 2);
  const p = g.attributes.position, col = new Float32Array(p.count * 3), H = new Float32Array(p.count);
  for (let i = 0; i < p.count; i++) {
    const u = p.getX(i) / w + 0.5, v = p.getZ(i) / d + 0.5;
    let r = 0, a = 0.55, f = 1; for (let k = 0; k < 5; k++) { r += a * Math.pow(1 - Math.abs(2 * fbm(u * 7 * f, v * 3 * f, 64, seed + k, 3) - 0.9), 2.2); a *= 0.48; f *= 2.05; }
    const lean = 0.42 + 0.58 * smooth(0.28, 0.72, u), env = smooth(0, 0.62, 1 - v) * smooth(0, 0.16, u) * smooth(0, 0.12, 1 - u) * smooth(0, 0.2, v);
    H[i] = Math.max(0, r - 0.12) * env * lean * h; p.setY(i, H[i]);
  }
  g.computeVertexNormals();
  const n = g.attributes.normal, forest = new THREE.Color('#3f6146'), rock = new THREE.Color('#7f7f82'), white = new THREE.Color('#f3f6f8'), c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    const y = H[i] / h, jitter = 0.13 * (fbm(p.getX(i) * 0.4, p.getZ(i) * 0.4, 256, 4, 3) - 0.45), up = n.getY(i);
    c.copy(forest).lerp(rock, smooth(snow - 0.2, snow - 0.06, y + jitter)).lerp(white, smooth(snow, snow + 0.09, y + jitter * 0.8) * smooth(0.42, 0.72, up)).toArray(col, i * 3);
  }
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
  m.position.set(x, -0.4, z); m.receiveShadow = false; parent.add(m);
};

export const prairie = () => {
  const g = group();
  const strips = [C.wheat, C.grassDark, C.wheat, C.soil, C.grassDark, C.wheat, C.grassDark, C.wheat];
  strips.forEach((c, i) => box(g, c, 190, 0.18 + (i % 3) * 0.14, 9.2, (i % 2) * 14 - 7, 0, -27 - i * 9.6, false));
  const e = group(g, 13, 0, -50, -0.2), M = C.metal;
  for (let i = 0; i < 3; i++) { const x = -7.5 + i * 4.3; cyl(e, C.concrete, 2.2, 2.2, 0.4, x, 0, 0, 32); cyl(e, M, 2.02, 2.02, 10.2, x, 0.4, 0, 40); cyl(e, M, 0.22, 2.14, 1.2, x, 10.6, 0, 40); cyl(e, M, 0.2, 0.2, 0.4, x, 11.8, 0, 14); }
  box(e, M, 5.2, 14, 5, 6.2, 0, 0); box(e, M, 3, 3.6, 3.4, 6.2, 14, 0); box(e, C.roof, 5.7, 0.35, 5.5, 6.2, 13.9, 0); box(e, C.roof, 3.5, 0.3, 3.9, 6.2, 17.6, 0);
  box(e, flat('#9fa7a7', { metalness: 0.5, roughness: 0.5 }), 11.5, 0.35, 0.5, -1.4, 12.5, 0);
  for (const y of [2.2, 15]) box(e, flat('#3f5560'), 1, 1.3, 0.1, 6.2, y, y > 10 ? 1.75 : 2.53);
  box(e, flat('#5d6668'), 2.2, 2.8, 0.1, 4.9, 0, 2.53);
  [[38, -84], [56, -94], [74, -104]].forEach(([x, z], i) => {
    const t = group(g, x, 0, z), white = flat('#f3f5f5', { roughness: 0.4 }); cyl(t, white, 0.13, 0.32, 12, 0, 0, 0, 16);
    const hub = group(t, 0, 12, 0.5); hub.rotation.z = 0.35 + i; box(t, white, 0.4, 0.4, 1.1, 0, 11.8, 0);
    for (let b = 0; b < 3; b++) { const arm = group(hub); arm.rotation.z = (b * Math.PI * 2) / 3; const bl = cyl(arm, white, 0.03, 0.2, 5.6, 0, 0.2, 0, 8); bl.scale.z = 0.3; }
  });
  for (let i = 0; i < 13; i++) tree(g, -40 + i * 3.7, -21 + Math.sin(i * 5) * 1.1, 1 + ((i * 7) % 5) * 0.1, i % 3 ? 0 : 1);
  return g;
};
export const frontRange = () => {
  const g = group();
  range(g, { x: 18, z: -118, w: 250, d: 95, h: 58, seed: 3, snow: 0.44 });
  range(g, { x: 10, z: -72, w: 230, d: 46, h: 17, seed: 9, snow: 2 });
  for (let i = 0; i < 64; i++) { const x = -60 + ((i * 37) % 122), z = -23 - ((i * 17) % 27); pine(g, x + Math.sin(i * 9) * 1.4, z, 0.95 + ((i * 5) % 7) * 0.13, i % 3 ? 0 : 1); }
  return g;
};
