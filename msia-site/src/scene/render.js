/**
 * Draws the scene in two passes. While anything moves you get one quick frame.
 * Once it settles, dozens of frames with slightly different light are averaged,
 * which gives soft shadow edges and natural darkening in corners.
 */
import * as THREE from 'three';

const quad = (uniforms, body, opts) => {
  const m = new THREE.ShaderMaterial({ uniforms, depthTest: false, depthWrite: false, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }', fragmentShader: 'varying vec2 vUv; ' + body, ...opts });
  const s = new THREE.Scene(), q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); q.frustumCulled = false; s.add(q); return s;
};
const halton = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; };

export class Painter {
  constructor(r, samples) {
    this.r = r; this.samples = samples; this.n = 0;
    const T = (s) => new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: s });
    this.frame = T(4); this.sum = T(0); this.sum.depthBuffer = false;
    this.cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    this.uAdd = { t: { value: this.frame.texture }, a: { value: 1 } };
    this.addPass = quad(this.uAdd, 'uniform sampler2D t; uniform float a; void main(){ gl_FragColor = vec4(min(texture2D(t, vUv).rgb, vec3(12.0)), a); }', { transparent: true });
    this.uShow = { a: { value: this.frame.texture }, b: { value: this.sum.texture }, k: { value: 0 } };
    this.showPass = quad(this.uShow, `uniform sampler2D a, b; uniform float k;
      void main(){ vec3 c = mix(texture2D(a, vUv).rgb, texture2D(b, vUv).rgb, k); gl_FragColor = vec4(c, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`);
    this.base = T(4);
  }
  size(w, h) { for (const t of [this.frame, this.sum, this.base]) t.setSize(w, h); }
  restart() { this.n = 0; }
  get done() { return this.n >= this.samples; }
  show(k, base = this.base) { this.uShow.k.value = k; this.uShow.a.value = base.texture; this.r.setRenderTarget(null); this.r.render(this.showPass, this.cam); }
  quick(scene, cam) { this.r.setRenderTarget(this.base); this.r.render(scene, cam); this.show(0); this.n = 0; }
  // `aim(u, v, s, t)` moves the lights and camera for one sample.
  refine(scene, cam, aim) {
    const i = ++this.n;
    aim(halton(i, 2), halton(i, 3), halton(i, 5), halton(i, 7));
    this.r.setRenderTarget(this.frame); this.r.render(scene, cam);
    const auto = this.r.autoClear; this.r.autoClear = i === 1;
    this.uAdd.a.value = 1 / i;
    this.r.setRenderTarget(this.sum); this.r.render(this.addPass, this.cam);
    this.r.autoClear = auto;
    const t = Math.min(1, Math.max(0, (i / this.samples - 0.15) / 0.6));
    this.show(t * t * (3 - 2 * t));
  }
  dispose() { [this.frame, this.sum, this.base].forEach((t) => t.dispose()); }
}
