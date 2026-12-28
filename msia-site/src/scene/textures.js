// Small painted-in-code textures, so the scene needs no image downloads.
import * as THREE from 'three';

const hash = (x, y, s) => { const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.7) * 43758.5453; return n - Math.floor(n); };
// Value noise that repeats every `p` cells, so tiles meet without a seam.
const noise = (x, y, p, s) => {
  const xi = Math.floor(x), yi = Math.floor(y), u = x - xi, v = y - yi;
  const a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), w = (n) => ((n % p) + p) % p;
  const h = (i, j) => hash(w(xi + i), w(yi + j), s);
  return (h(0, 0) * (1 - a) + h(1, 0) * a) * (1 - b) + (h(0, 1) * (1 - a) + h(1, 1) * a) * b;
};
export const fbm = (x, y, p, s, oct = 4) => { let v = 0, a = 0.5, f = 1; for (let i = 0; i < oct; i++) { v += a * noise(x * f, y * f, p * f, s + i); a *= 0.5; f *= 2; } return v; };
const step = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Each returns [tone, height] for a point u,v in 0..1. Tone multiplies the material color.
const PAINT = {
  siding: (u, v) => { const f = (v * 8) % 1, g = noise(u * 6, v * 96, 6, 3); return [0.97 + 0.03 * f - 0.17 * (1 - step(0, 0.1, f)) + 0.04 * g, f < 0.06 ? 0 : 1 - f * 0.75]; },
  shingle: (u, v) => {
    const row = Math.floor(v * 12), f = (v * 12) % 1, x = u * 8 + (row % 2) * 0.5 + hash(row, 1, 5) * 0.2, k = Math.floor(x) % 8, e = x % 1;
    const gap = step(0, 0.035, e) * step(0, 0.035, 1 - e), t = hash(k, row, 7), n = noise(u * 128, v * 128, 128, 2);
    return [(0.72 + 0.34 * t + 0.16 * n) * (0.6 + 0.4 * gap) * (0.62 + 0.38 * step(0, 0.16, f)), (0.3 + 0.7 * f + 0.12 * t) * gap];
  },
  brick: (u, v) => {
    const row = Math.floor(v * 12), f = (v * 12) % 1, x = u * 5 + (row % 2) * 0.5, e = x % 1, t = hash(Math.floor(x) % 5, row, 9);
    const m = step(0.02, 0.07, e) * step(0.02, 0.07, 1 - e) * step(0.06, 0.18, f) * step(0.06, 0.18, 1 - f);
    return [(0.7 + 0.35 * t + 0.12 * noise(u * 64, v * 64, 64, 1)) * m + 1.12 * (1 - m), m];
  },
  wood: (u, v) => { const k = Math.floor(u * 7), e = (u * 7) % 1, g = fbm(u * 56, v * 4 + k * 3, 56, k), m = step(0, 0.04, e) * step(0, 0.04, 1 - e); return [(0.68 + 0.26 * hash(k, 0, 4) + 0.4 * (g - 0.4)) * (0.45 + 0.55 * m), m * 0.8 + g * 0.2]; },
  concrete: (u, v) => { const g = fbm(u * 8, v * 8, 8, 5, 5), s = noise(u * 200, v * 200, 200, 3); return [0.84 + 0.22 * g + 0.08 * s, g * 0.4 + s * 0.6]; },
  asphalt: (u, v) => { const s = noise(u * 220, v * 220, 220, 8), g = fbm(u * 5, v * 5, 5, 2); return [0.62 + 0.5 * s + 0.3 * (g - 0.45), s]; },
  grass: (u, v) => { const a = fbm(u * 6, v * 6, 6, 3, 5), b = noise(u * 180, v * 180, 180, 6); return [0.55 + 0.6 * a + 0.32 * b, b]; },
  crops: (u, v) => { const r = 0.5 + 0.5 * Math.sin(v * Math.PI * 32), n = noise(u * 90, v * 90, 90, 4); return [0.68 + 0.26 * r + 0.24 * n, r]; },
  metal: (u, v) => { const r = 0.5 + 0.5 * Math.sin(u * Math.PI * 40); return [0.82 + 0.16 * r + 0.08 * fbm(u * 4, v * 9, 4, 6), r]; }
};
const made = {};
export const texture = (name, meters) => {
  const key = name + meters;
  if (made[key]) return made[key];
  const N = 512, col = document.createElement('canvas'), hgt = document.createElement('canvas');
  col.width = col.height = hgt.width = hgt.height = N;
  const a = col.getContext('2d'), b = hgt.getContext('2d'), A = a.createImageData(N, N), B = b.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const [t, h] = PAINT[name](x / N, 1 - y / N), i = (y * N + x) * 4;
    A.data[i] = A.data[i + 1] = A.data[i + 2] = Math.min(255, t * 225);
    B.data[i] = B.data[i + 1] = B.data[i + 2] = Math.min(255, Math.max(0, h * 255));
    A.data[i + 3] = B.data[i + 3] = 255;
  }
  a.putImageData(A, 0, 0); b.putImageData(B, 0, 0);
  const wrap = (c, srgb) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1 / meters, 1 / meters); t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; };
  return (made[key] = { map: wrap(col, true), bumpMap: wrap(hgt, false) });
};
// Clouds for the sky dome: white with soft alpha.
export const clouds = () => {
  const W = 1024, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), d = g.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = 1 - y / H, n = fbm((x / W) * 14, v * 9, 14, 11, 6), a = step(0.5, 0.68, n) * step(0.03, 0.2, v) * (1 - step(0.55, 0.95, v)), i = (y * W + x) * 4;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = 255 - 26 * step(0.6, 0.8, n); d.data[i + 3] = a * 215;
  }
  g.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping;
  return t;
};
