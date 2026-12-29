import * as THREE from 'three';
import { C, add, box, cyl, group, flat, sculpt, tint, paint, chrome } from './kit.js';

const TIRE = '#1b1e20';
const wheels = (g, xs, half, r) => xs.forEach((x) => [-1, 1].forEach((s) => {
  const w = group(g, x, r, s * half); w.rotation.x = Math.PI / 2;
  const tire = new THREE.Mesh(new THREE.TorusGeometry(r * 0.78, r * 0.24, 14, 36), flat(TIRE, { roughness: 0.9 })); tire.rotation.x = Math.PI / 2; add(tire, w);
  cyl(w, flat(TIRE, { roughness: 0.9 }), r * 0.93, r * 0.93, 0.2, 0, -0.1, 0, 36);
  cyl(w, flat('#33383b'), r * 0.62, r * 0.62, 0.23, 0, -0.115, 0, 28);
  for (let i = 0; i < 6; i++) { const a = (i * Math.PI) / 3, k = box(w, chrome, r * 0.56, 0.26, r * 0.15, Math.cos(a) * r * 0.31, -0.13, Math.sin(a) * r * 0.31); k.rotation.y = -a; }
  cyl(w, chrome, r * 0.13, r * 0.13, 0.28, 0, -0.14, 0, 16);
}));
const lampMat = new THREE.MeshPhysicalMaterial({ color: '#f4f6f2', roughness: 0.08, metalness: 0.1, clearcoat: 1, emissive: '#fff2d2', emissiveIntensity: 0.35 });
const tailMat = new THREE.MeshPhysicalMaterial({ color: '#a51d16', roughness: 0.15, clearcoat: 1, emissive: '#7a0d08', emissiveIntensity: 0.4 });
// The dark opening above each wheel.
const arches = (g, xs, half, r) => xs.forEach((x) => [-1, 1].forEach((s) => { const a = cyl(g, flat('#15181a'), r * 1.2, r * 1.2, 0.06, x, r - 0.03, s * half, 32); a.rotation.x = Math.PI / 2; }));

export const truck = () => {
  const g = group(), body = paint(C.lime);
  const nose = (p) => { p.z *= 1 - 0.075 * Math.pow(Math.max(0, Math.abs(p.x) - 1.7) / 1.1, 2); if (p.y > 0.95) p.z *= 1 - 0.035 * (p.y - 0.95) / 0.4; };
  sculpt(g, body, [[-2.78, 0.46], [2.62, 0.46], [2.8, 0.62], [2.78, 1.14], [2.62, 1.27], [1.28, 1.36], [-2.78, 1.36]], 1.96, 0.12, 0.09, nose);
  const cabin = (inset) => (p) => { p.z *= 1 - 0.17 * Math.max(0, p.y - 1.3) / 0.8 - inset; };
  sculpt(g, body, [[-0.95, 1.28], [1.5, 1.28], [0.72, 2.06], [0.45, 2.13], [-0.74, 2.13], [-0.9, 2.02]], 1.82, 0.16, 0.08, cabin(0));
  // side glass, windscreen and rear window sit just proud of the cabin
  sculpt(g, tint, [[-0.72, 1.42], [0.12, 1.42], [0.12, 1.97], [-0.66, 1.97]], 1.85, 0.06, 0.02, cabin(0));
  sculpt(g, tint, [[0.24, 1.42], [1.14, 1.42], [0.6, 1.97], [0.24, 1.97]], 1.85, 0.06, 0.02, cabin(0));
  const ws = box(g, tint, 0.05, 0.86, 1.4, 1.43, 1.4, 0); ws.rotation.z = 0.785;
  box(g, tint, 0.04, 0.42, 1.2, -0.955, 1.5, 0);
  // bed
  box(g, flat('#202426'), 1.62, 0.05, 1.56, -1.82, 1.34, 0);
  for (const s of [-1, 1]) box(g, body, 1.78, 0.09, 0.1, -1.86, 1.33, s * 0.86);
  box(g, body, 0.09, 0.09, 1.7, -2.72, 1.33, 0);
  // grille, bumpers, lamps, handles, mirrors
  box(g, flat('#14181a'), 0.06, 0.36, 1.16, 2.775, 0.8, 0);
  for (let i = 0; i < 4; i++) box(g, chrome, 0.05, 0.025, 1.12, 2.81, 0.85 + i * 0.09, 0);
  box(g, flat('#2a2f32', { roughness: 0.5 }), 0.24, 0.24, 1.86, 2.76, 0.42, 0); box(g, chrome, 0.2, 0.2, 1.8, -2.84, 0.46, 0);
  for (const s of [-1, 1]) {
    box(g, lampMat, 0.1, 0.25, 0.3, 2.735, 0.88, s * 0.745); box(g, tailMat, 0.07, 0.42, 0.13, -2.77, 0.86, s * 0.86);
    box(g, body, 0.13, 0.15, 0.22, 1.0, 1.42, s * 1.04); for (const x of [-0.5, 0.42]) box(g, chrome, 0.17, 0.035, 0.03, x, 1.2, s * 0.985);
    box(g, flat('#2a2f32'), 2.1, 0.08, 0.16, 0.05, 0.36, s * 0.98); box(g, flat('#1a2a1a'), 0.012, 0.72, 0.01, 0.18, 0.56, s * 0.982);
  }
  arches(g, [1.78, -1.78], 0.955, 0.47);
  wheels(g, [1.78, -1.78], 0.9, 0.46);
  return g;
};
export const car = () => {
  const g = group(), body = paint('#e9ecec');
  const curve = (p) => { p.z *= 1 - 0.11 * Math.pow(Math.max(0, Math.abs(p.x) - 1.2) / 1.1, 2); if (p.y > 0.75) p.z *= 1 - 0.06 * (p.y - 0.75) / 0.35; };
  sculpt(g, body, [[-2.24, 0.34], [2.14, 0.34], [2.3, 0.5], [2.24, 0.76], [1.95, 0.92], [0.95, 1.03], [-1.75, 1.08], [-2.22, 0.98], [-2.3, 0.62]], 1.8, 0.2, 0.12, curve);
  const cabin = (p) => { p.z *= 1 - 0.27 * Math.max(0, p.y - 0.95) / 0.6; };
  sculpt(g, body, [[-1.85, 0.98], [1.18, 0.96], [0.3, 1.48], [-0.05, 1.54], [-0.75, 1.53], [-1.2, 1.42]], 1.64, 0.3, 0.09, cabin);
  sculpt(g, tint, [[-1.38, 1.06], [-0.38, 1.06], [-0.38, 1.44], [-0.78, 1.45], [-1.08, 1.36]], 1.665, 0.08, 0.02, cabin);
  sculpt(g, tint, [[-0.28, 1.06], [0.84, 1.06], [0.2, 1.42], [-0.05, 1.45], [-0.28, 1.45]], 1.665, 0.08, 0.02, cabin);
  const ws = box(g, tint, 0.05, 0.86, 1.16, 1.07, 1.05, 0); ws.rotation.z = 1.035;
  const rw = box(g, tint, 0.04, 0.62, 1.1, -1.72, 1.08, 0); rw.rotation.z = -0.92;
  box(g, flat('#14181a'), 0.06, 0.16, 0.95, 2.255, 0.5, 0);
  for (const s of [-1, 1]) {
    box(g, lampMat, 0.16, 0.12, 0.34, 2.12, 0.68, s * 0.6); box(g, tailMat, 0.08, 0.13, 0.36, -2.235, 0.78, s * 0.56);
    box(g, body, 0.13, 0.11, 0.18, 0.72, 1.06, s * 0.89); for (const x of [-0.72, 0.2]) box(g, chrome, 0.15, 0.03, 0.025, x, 0.9, s * 0.885);
  }
  arches(g, [1.42, -1.42], 0.87, 0.38);
  wheels(g, [1.42, -1.42], 0.82, 0.37);
  return g;
};
