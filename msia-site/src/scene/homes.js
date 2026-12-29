// The places people live. Each returns a group; `roof` is the part that lifts off, if any.
import { C, box, cyl, extrude, group, gable, win, door, pine, shrub, glass, flat } from './kit.js';

const interior = (g) => {
  box(g, C.wood, 9.4, 0.06, 6.2, 0, 0.2, 0, false);
  box(g, flat(C.wall), 0.14, 2.5, 6.2, 1.6, 0.2, 0);
  box(g, flat(C.wall), 3.2, 2.5, 0.14, 3.2, 0.2, -0.4);
  // living room
  box(g, flat('#d9dccd'), 3.4, 0.03, 2.4, -2.2, 0.26, 0.6, false);
  box(g, flat(C.cloth, { roughness: 0.95 }), 2.6, 0.45, 0.95, -2.2, 0.26, -0.7);
  box(g, flat(C.cloth, { roughness: 0.95 }), 2.6, 0.6, 0.25, -2.2, 0.6, -1.05);
  box(g, C.wood, 1.2, 0.4, 0.7, -2.2, 0.26, 0.6);
  box(g, C.rubber, 2, 1.1, 0.1, -2.2, 0.75, 2.7);
  box(g, C.wood, 2.2, 0.45, 0.4, -2.2, 0.26, 2.7);
  // kitchen
  box(g, C.trim, 3.6, 0.95, 0.65, -2.8, 0.2, -2.7);
  box(g, flat('#aeb6b8', { roughness: 0.3, metalness: 0.5 }), 0.8, 1.9, 0.7, -0.4, 0.2, -2.65);
  box(g, C.wood, 1.2, 0.75, 1.2, 0.5, 0.2, 0.8);
  // bedroom, office
  box(g, C.wall, 1.7, 0.45, 2.1, 3.2, 0.26, 1.7);
  box(g, C.lime, 1.72, 0.12, 1.3, 3.2, 0.7, 2.05);
  box(g, C.wood, 1.9, 0.9, 0.12, 3.2, 0.26, 0.55);
  box(g, C.wood, 1.7, 0.75, 0.7, 3.3, 0.2, -2.6);
  box(g, C.rubber, 0.8, 0.5, 0.06, 3.3, 1, -2.7);
};

export const house = () => {
  const g = group();
  const W = 9.6, D = 6.4, H = 2.9, t = 0.18;
  box(g, C.stone, W + 0.12, 0.2, D + 0.4);
  box(g, C.siding, W, H, t, 0, 0.2, -D / 2);
  box(g, C.siding, W, H, t, 0, 0.2, D / 2);
  box(g, C.siding, t, H, D, -W / 2, 0.2, 0);
  box(g, C.siding, t, H, D, W / 2, 0.2, 0);
  interior(g);
  const f = D / 2 + 0.1;
  win(g, 2.2, 1.5, -3, 1.05, f, 0, 2);
  win(g, 2.2, 1.5, 3.1, 1.05, f, 0, 2);
  door(g, 0, 0.2, f);
  win(g, 1.6, 1.3, -W / 2 - 0.1, 1.1, 0.9, -Math.PI / 2);
  win(g, 1.6, 1.3, -W / 2 - 0.1, 1.1, -1.7, -Math.PI / 2);
  win(g, 2, 1.3, -2.5, 1.1, -f, Math.PI);
  // porch
  box(g, C.concrete, 4.2, 0.2, 2, 0, 0, D / 2 + 1);
  box(g, C.concrete, 2, 0.1, 0.6, 0, 0, D / 2 + 2.3);
  for (const x of [-1.85, 1.85]) { box(g, flat(C.wall), 0.2, 2.75, 0.2, x, 0.2, D / 2 + 1.75); box(g, C.stone, 0.42, 0.9, 0.42, x, 0.2, D / 2 + 1.75); box(g, flat(C.trim), 0.5, 0.07, 0.5, x, 1.1, D / 2 + 1.75); }
  for (const s of [-1, 1]) { box(g, C.stone, 3.05, 0.75, 0.1, s * 3.2, 0.2, D / 2 + 0.1); box(g, flat(C.trim), 3.05, 0.06, 0.16, s * 3.2, 0.95, D / 2 + 0.12); }
  // attached garage
  const gar = group(g, W / 2 + 2.7, 0, 0.5);
  box(gar, C.concrete, 5.5, 0.12, 6);
  box(gar, C.siding, 5.4, 2.7, 5.8, 0, 0.1, 0);
  box(gar, flat('#dfe3df'), 4.1, 2.25, 0.1, 0, 0.12, 2.92);
  for (let i = 0; i < 4; i++) for (let k = 0; k < 4; k++) box(gar, i === 3 ? glass : flat('#f1f3ef'), 0.86, 0.4, 0.05, -1.53 + k * 1.02, 0.2 + i * 0.56, 2.96);
  for (const s of [-1, 1]) box(gar, flat(C.wall), 0.18, 2.4, 0.14, s * 2.14, 0.1, 2.93);
  box(gar, flat(C.wall), 4.6, 0.2, 0.16, 0, 2.4, 2.94);
  gable(group(gar, 0, 2.8, 0), { w: 5.4, d: 5.8, rise: 1.7, over: 0.35 });
  // roof that lifts
  const roof = group(g, 0, H + 0.2, 0);
  gable(roof, { w: W, d: D, rise: 2.6 });
  const p = group(roof, 0, -0.15, D / 2 + 0.55, Math.PI / 2);
  gable(p, { w: 2.7, d: 4.1, rise: 1.25, over: 0.25 });
  box(roof, C.brick, 0.95, 2.1, 0.95, -3, 1.4, -1.1);
  box(roof, C.trim, 1.15, 0.16, 1.15, -3, 3.5, -1.1);
  [[-4.2, 4], [-3.3, 4.1], [-2.5, 3.95], [2.5, 3.95], [3.4, 4.1], [4.2, 3.95]].forEach(([x, z], i) => shrub(g, x, z, 0.42 + (i % 3) * 0.06, i % 2 === 1));
  // detached shed
  const shed = group(g, -9.2, 0, -4, 0.35);
  box(shed, C.wood, 2.8, 2, 2.3);
  box(shed, C.wall, 1.1, 1.7, 0.08, 0, 0, 1.17);
  gable(group(shed, 0, 2, 0), { w: 2.8, d: 2.3, rise: 0.9, over: 0.2, wall: C.wood });
  g.userData.roof = roof;
  return g;
};

export const renters = () => {
  const g = group();
  const W = 11, D = 7, F = 2.9;
  box(g, C.concrete, W + 0.8, 0.2, D + 0.8);
  box(g, C.siding, W, F * 3 + 0.5, D, 0, 0.2, 0);
  box(g, C.roof, W + 0.4, 0.35, D + 0.4, 0, F * 3 + 0.7, 0);
  box(g, C.stone, 1.8, 0.9, 1.5, 2.5, F * 3 + 1, -1);
  for (let f = 0; f < 3; f++) for (let i = 0; i < 3; i++) {
    const x = -3.6 + i * 3.6, y = 0.2 + f * F, mine = f === 1 && i === 2;
    if (f === 0 && i === 1) { box(g, C.navy, 2.4, 2.4, 0.12, x, 0.2, D / 2); box(g, glass, 2, 2.2, 0.16, x, 0.2, D / 2); box(g, flat(C.lime), 3, 0.16, 1.6, x, 2.7, D / 2 + 0.7); continue; }
    if (mine) box(g, flat(C.lime), 3.3, F - 0.1, 0.14, x, y + 0.05, D / 2);
    win(g, 2.1, 1.6, x, y + 0.85, D / 2 + 0.08, 0, 1);
    if (f) { box(g, mine ? flat(C.navy) : flat(C.trim), 2.9, 0.14, 1.2, x, y + 0.15, D / 2 + 0.6); for (let b = -1.35; b <= 1.36; b += 0.3) box(g, C.navy, 0.04, 0.85, 0.04, x + b, y + 0.28, D / 2 + 1.15); box(g, C.navy, 2.9, 0.06, 0.08, x, y + 1.1, D / 2 + 1.15); }
  }
  for (let f = 0; f < 3; f++) for (const z of [-1.8, 1.5]) for (const s of [-1, 1]) win(g, 1.5, 1.4, s * (W / 2 + 0.06), 1.05 + f * F, z, (s * Math.PI) / 2);
  [-5, -4.2, -2.6, 2.6, 4.3, 5].forEach((x, i) => shrub(g, x, D / 2 + 0.95, 0.45, i % 2 === 1));
  return g;
};

export const condo = () => {
  const g = group();
  const tones = [C.siding, C.sidingTeal, C.siding, C.sidingClay];
  box(g, C.concrete, 15.4, 0.2, 7.4);
  tones.forEach((color, i) => {
    const mine = i === 1, u = group(g, -5.55 + i * 3.7, 0.2, i % 2 ? 0.35 : 0), h = 6 + (i % 2) * 0.7;
    box(u, color, 3.66, h, 6.4);
    const run = 3.4, r = group(u, 0, h, 0);
    gable(group(r, 0, 0, 0, Math.PI / 2), { w: 6.4, d: 3.66, rise: 1.7, over: 0.12, wall: color });
    win(u, 1.9, 1.5, 0, 3.7, 3.24, 0, 1);
    win(u, 1.2, 1.4, -0.85, 1, 3.24, 0, 0);
    door(u, 0.95, 0, 3.24, 0, mine ? C.lime : C.navy);
    box(u, C.concrete, 1.5, 0.12, 0.9, 0.95, -0.1, 3.7);
    shrub(u, -1, 3.75, 0.4, i % 2 === 1);
  });
  for (const z of [-1.5, 1.4]) for (const y of [1.2, 4]) win(g, 1.3, 1.4, -7.42, y, z, -Math.PI / 2);
  return g;
};

export const manufactured = () => {
  const g = group();
  const W = 14.5, D = 4.8;
  box(g, C.stone, W - 0.1, 0.7, D - 0.1);
  for (let x = -W / 2 + 0.5; x < W / 2; x += 0.6) box(g, C.concrete, 0.05, 0.68, D, x, 0, 0);
  box(g, C.siding, W, 2.6, D, 0, 0.7, 0);
  gable(group(g, 0, 3.3, 0), { w: W, d: D, rise: 1.05, over: 0.3 });
  const f = D / 2 + 0.06;
  win(g, 2.2, 1.3, -5, 1.6, f, 0, 1); win(g, 1.6, 1.3, -1.9, 1.6, f, 0, 1); win(g, 2.2, 1.3, 4.7, 1.6, f, 0, 1);
  win(g, 1.8, 1.3, -W / 2 - 0.06, 1.6, 0, -Math.PI / 2);
  door(g, 1.2, 0.72, f);
  box(g, C.deck, 4.2, 0.7, 2.2, 1.2, 0, D / 2 + 1.1);
  for (const x of [-0.8, 3.2]) box(g, C.deck, 0.14, 3, 0.14, x, 0, D / 2 + 2.1);
  const cover = box(g, C.roof, 4.6, 0.14, 2.5, 1.2, 3.1, D / 2 + 1.1); cover.rotation.x = 0.1;
  box(g, C.deck, 1.6, 0.46, 0.4, 1.2, 0, D / 2 + 2.4); box(g, C.deck, 1.6, 0.23, 0.4, 1.2, 0, D / 2 + 2.8);
  [-6.4, -5.4, -4.4, -3.3, 4.4, 5.5, 6.5].forEach((x, i) => shrub(g, x, D / 2 + 0.7, 0.4, i % 2 === 1));
  return g;
};

export const cabin = () => {
  const g = group();
  const lake = cyl(g, flat(C.water, { roughness: 0.04, metalness: 0.35, envMapIntensity: 2 }), 9, 9, 0.1, 20, 0.02, -3.5, 32); lake.castShadow = false; lake.scale.z = 0.75;
  box(g, C.deck, 1.3, 0.14, 6, 11.5, 0.3, -2).rotation.y = Math.PI / 2;
  box(g, C.deck, 10.5, 0.45, 10, 0, 0, 0.8);
  const body = extrude(g, C.wood, [[-3.7, 0], [3.7, 0], [0, 7]], 7.2); body.position.y = 0.45;
  const a = Math.atan2(7, 3.7), len = 8.8;
  for (const s of [1, -1]) {
    const r = group(g, 0, 7.75, 0); r.rotation.z = s > 0 ? -a : Math.PI + a;
    const slab = box(r, C.roof, len, 0.2, 8.2, len / 2, 0, 0); slab.position.y = s > 0 ? 0.08 : -0.08;
  }
  const pane = extrude(g, flat(C.navy), [[-1.9, 0], [1.9, 0], [0, 3.6]], 0.1); pane.position.set(0, 2.85, 3.62);
  const lit = extrude(g, glass, [[-1.6, 0], [1.6, 0], [0, 3.05]], 0.12); lit.position.set(0, 3.02, 3.64);
  door(g, 0, 0.45, 3.65);
  win(g, 1.1, 1.4, -1.75, 1, 3.65, 0, 0); win(g, 1.1, 1.4, 1.75, 1, 3.65, 0, 0);
  for (let x = -5; x <= 5; x += 1.25) if (Math.abs(x) > 1.3) box(g, C.deck, 0.1, 0.95, 0.1, x, 0.45, 5.7);
  for (const s of [-1, 1]) box(g, C.deck, 3.7, 0.09, 0.14, s * 3.25, 1.35, 5.7);
  [[-7, -3], [-8.5, 1], [-6.5, -7], [6.5, -8], [9.5, -11]].forEach(([x, z], i) => pine(g, x, z, 1.05 + (i % 3) * 0.25, i % 2));
  return g;
};
