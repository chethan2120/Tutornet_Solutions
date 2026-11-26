import * as THREE from "three";
import type { ShapeName } from "./shapes";

/**
 * "Data current": a field of randomly scattered particles that never stops moving.
 * Each particle rides a slow current across the screen and wraps around the edges;
 * 3D simplex noise warps the current into folding ribbons, so the field keeps
 * re-forming into new streams instead of settling into a fixed shape.
 * Sections don't pick a shape any more; they only steer the current (direction,
 * turbulence, speed), so scrolling feels like the weather changing.
 */

const noise = /* glsl */ `
  // Simplex 3D noise (Ashima Arts / Stefan Gustavson, MIT).
  vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 mod289(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
  vec4 permute(vec4 x) { return mod289(((x * 34.0) + 1.0) * x); }
  vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
  float snoise(vec3 v) {
    const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
    const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
    vec3 i = floor(v + dot(v, C.yyy));
    vec3 x0 = v - i + dot(i, C.xxx);
    vec3 g = step(x0.yzx, x0.xyz);
    vec3 l = 1.0 - g;
    vec3 i1 = min(g.xyz, l.zxy);
    vec3 i2 = max(g.xyz, l.zxy);
    vec3 x1 = x0 - i1 + C.xxx;
    vec3 x2 = x0 - i2 + C.yyy;
    vec3 x3 = x0 - D.yyy;
    i = mod289(i);
    vec4 p = permute(permute(permute(
      i.z + vec4(0.0, i1.z, i2.z, 1.0))
      + i.y + vec4(0.0, i1.y, i2.y, 1.0))
      + i.x + vec4(0.0, i1.x, i2.x, 1.0));
    float n_ = 0.142857142857;
    vec3 ns = n_ * D.wyz - D.xzx;
    vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
    vec4 x_ = floor(j * ns.z);
    vec4 y_ = floor(j - 7.0 * x_);
    vec4 x = x_ * ns.x + ns.yyyy;
    vec4 y = y_ * ns.x + ns.yyyy;
    vec4 h = 1.0 - abs(x) - abs(y);
    vec4 b0 = vec4(x.xy, y.xy);
    vec4 b1 = vec4(x.zw, y.zw);
    vec4 s0 = floor(b0) * 2.0 + 1.0;
    vec4 s1 = floor(b1) * 2.0 + 1.0;
    vec4 sh = -step(h, vec4(0.0));
    vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
    vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
    vec3 p0 = vec3(a0.xy, h.x);
    vec3 p1 = vec3(a0.zw, h.y);
    vec3 p2 = vec3(a1.xy, h.z);
    vec3 p3 = vec3(a1.zw, h.w);
    vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
    p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
    vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
    m = m * m;
    return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
  }
`;

const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uFlow;
  uniform vec2 uDir;
  uniform float uTurb;
  uniform float uScroll;
  uniform vec3 uBox;
  uniform float uCamZ;
  uniform float uSize;
  uniform float uPixel;
  uniform vec3 uMouse;
  uniform float uMouseForce;
  uniform float uPulse;
  uniform float uMorph;
  uniform vec2 uTextPos;
  uniform float uTextScale;
  attribute vec4 aRand;
  attribute vec3 aText;
  varying float vAlpha;
  varying float vTone;
  varying float vSpark;

  ${noise}

  void main() {
    // Normalised home position in [-1, 1]^3; depth decides speed and parallax.
    vec3 q = position;
    float depth = q.z * 0.5 + 0.5;            // 0 = far, 1 = near
    float speed = 0.35 + aRand.x * 0.65;
    q.xy += uDir * uFlow * speed * (0.6 + depth * 0.8);
    q.y += uScroll * (0.4 + depth * 1.2);
    q.xy = mod(q.xy + 1.0, 2.0) - 1.0;        // wrap around the screen edges

    // Near particles cover a smaller slice of the frustum than far ones.
    float zWorld = q.z * uBox.z;
    float spread = (uCamZ - zWorld) / uCamZ;
    vec3 p = vec3(q.x * uBox.x * spread, q.y * uBox.y * spread, zWorld);

    // Fold the current into ribbons with slowly evolving 3D noise.
    float t = uTime * 0.12;
    vec3 np = p * 0.42 + vec3(0.0, 0.0, t);
    vec3 warp = vec3(
      snoise(np),
      snoise(np + vec3(19.1, 7.3, 0.0)),
      snoise(np + vec3(3.7, 41.2, 0.0)) * 0.6
    );
    p += warp * uTurb;

    // Individual shimmer on top of the shared current.
    p += vec3(
      sin(uTime * 0.9 + aRand.y * 40.0),
      cos(uTime * 0.7 + aRand.z * 40.0),
      0.0
    ) * 0.04;

    // Wordmark: at the end of the page the current gathers into "TUTORNET SOLUTIONS".
    // Particles leave the stream at staggered times and swirl in, so it assembles
    // rather than snapping into place; scrolling away releases them back into the flow.
    float local = clamp((uMorph - aRand.x * 0.45) / 0.55, 0.0, 1.0);
    float e = local * local * (3.0 - 2.0 * local);
    vec3 tp = vec3(aText.xy * uTextScale + uTextPos, aText.z);
    tp += vec3(
      sin(uTime * 1.3 + aRand.y * 50.0),
      cos(uTime * 1.1 + aRand.z * 50.0),
      0.0
    ) * 0.012;
    p = mix(p, tp, e);
    vec3 swirl = normalize(vec3(aRand.yzw - 0.5) + 0.0001);
    p += swirl * sin(local * 3.14159) * 0.9;

    // Click shockwave pushes everything away from the centre of the screen.
    vec3 dir = normalize(vec3(p.xy, 0.4) + 0.0001);
    p += dir * uPulse * (0.6 + aRand.w * 1.4);

    vec4 world = modelMatrix * vec4(p, 1.0);

    // Cursor: particles are pushed aside and swirl around the pointer.
    vec2 d = world.xy - uMouse.xy;
    float dist = length(d);
    float f = smoothstep(1.4, 0.0, dist) * uMouseForce;
    vec2 n = normalize(d + 0.0001);
    world.xy += (n * 0.5 + vec2(-n.y, n.x) * 0.45) * f;
    world.z += f * 0.4;

    vec4 mv = viewMatrix * world;
    gl_Position = projectionMatrix * mv;
    float size = uSize * (0.35 + aRand.w * aRand.w * 1.3) * (1.0 + f * 1.2);
    // Cap close-up particles so they never turn into big blurry blobs over text.
    gl_PointSize = min(size * uPixel / -mv.z, 9.0 * uPixel) * mix(1.0, 0.62, e);

    // Keep the middle of the screen, where the copy sits, calm: the field thins
    // out toward the centre and frames the content instead of covering it.
    vec2 ndc = gl_Position.xy / gl_Position.w;
    float clear = smoothstep(0.2, 0.85, length(ndc * vec2(0.85, 1.15)));
    float calm = mix(0.18, 1.0, clear);

    // Fade near the wrap seam so particles never pop in or out.
    vec2 edge = smoothstep(1.0, 0.82, abs(q.xy));
    float twinkle = 0.65 + 0.35 * sin(uTime * (1.2 + aRand.x * 2.0) + aRand.y * 60.0);
    // Streams: a second, slower noise field lights particles up in drifting bands,
    // leaving a faint dust between them.
    float band = snoise(vec3(p.xy * 0.22 + uDir * uTime * 0.05, uTime * 0.04 + 9.0));
    float lit = mix(0.12, 1.0, smoothstep(-0.05, 0.55, band));
    float flowVis = calm * edge.x * edge.y * lit * (0.5 + depth * 0.5);
    vAlpha = mix(flowVis, 0.95, e) * twinkle * (0.6 + aRand.y * 0.4);
    // Colour follows the ribbons, so streams read as bands of light.
    vTone = clamp(aRand.z * 0.5 + (warp.x * 0.5 + 0.5) * 0.35 + lit * 0.15 + f * 0.5, 0.0, 1.0);
    // In the wordmark, colour sweeps left to right like the brand gradient.
    vTone = mix(vTone, clamp(0.3 + (aText.x + 0.5) * 0.6 + aRand.z * 0.2 + f * 0.5, 0.0, 1.0), e);
    vSpark = step(0.992, aRand.w);
  }
`;

const fragment = /* glsl */ `
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  uniform vec3 uColorC;
  uniform float uOpacity;
  varying float vAlpha;
  varying float vTone;
  varying float vSpark;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float core = smoothstep(0.5, 0.0, d);
    vec3 col = mix(uColorA, uColorB, smoothstep(0.1, 0.9, vTone));
    col = mix(col, uColorC, vSpark);
    gl_FragColor = vec4(col, core * core * vAlpha * uOpacity);
  }
`;

/** Height / width of the wordmark point cloud. */
const WORDMARK_ASPECT = 0.34;

/**
 * Sample "TUTORNET" over a letter-spaced "SOLUTIONS", like the brand lockup.
 * Returns one xyz per particle: x in [-0.5, 0.5], y scaled by WORDMARK_ASPECT.
 */
function buildWordmark(n: number) {
  const out = new Float32Array(n * 3);
  if (typeof document === "undefined") return out;
  const w = 1200;
  const h = Math.round(w * WORDMARK_ASPECT);
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx) return out;
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "800 250px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
  ctx.fillText("TUTORNET", w / 2, h * 0.4, w - 20);
  const sub = "SOLUTIONS".split("").join(String.fromCharCode(8202).repeat(3));
  ctx.font = "700 78px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
  ctx.fillText(sub, w / 2, h * 0.86, w * 0.62);
  const data = ctx.getImageData(0, 0, w, h).data;
  const pts: number[] = [];
  for (let y = 0; y < h; y += 2) {
    for (let x = 0; x < w; x += 2) {
      if (data[(y * w + x) * 4 + 3] > 128) pts.push(x, y);
    }
  }
  if (!pts.length) return out;
  const total = pts.length / 2;
  for (let i = 0; i < n; i++) {
    const k = Math.floor(Math.random() * total) * 2;
    const x = (pts[k] + Math.random() * 2) / w - 0.5;
    const y = -((pts[k + 1] + Math.random() * 2) / h - 0.5) * WORDMARK_ASPECT;
    out.set([x, y, (Math.random() - 0.5) * 0.08], i * 3);
  }
  return out;
}

export type ShapeOptions = { x?: number; y?: number; scale?: number; instant?: boolean };

type Mood = { angle: number; turb: number; speed: number };

/** How each section steers the current. Angle is the flow direction in degrees. */
const moods: Record<ShapeName, Mood> = {
  orb: { angle: 72, turb: 1.44, speed: 1 },
  dust: { angle: 90, turb: 1.12, speed: 0.8 },
  network: { angle: 20, turb: 1.76, speed: 1.1 },
  helix: { angle: 110, turb: 2.08, speed: 1.2 },
  wave: { angle: 0, turb: 2.40, speed: 1.3 },
  lattice: { angle: 160, turb: 0.96, speed: 0.9 },
  knot: { angle: 45, turb: 2.24, speed: 1.1 },
  rings: { angle: 200, turb: 1.60, speed: 1 },
  galaxy: { angle: 135, turb: 2.56, speed: 1.2 },
  clusters: { angle: 250, turb: 1.92, speed: 1 },
  logo: { angle: 90, turb: 1.28, speed: 1 },
};

export class ParticleEngine {
  private renderer: THREE.WebGLRenderer;
  private scene = new THREE.Scene();
  private camera: THREE.PerspectiveCamera;
  private group = new THREE.Group();
  private geometry = new THREE.BufferGeometry();
  private material: THREE.ShaderMaterial;
  private raf = 0;
  private clock = new THREE.Clock();
  private pointer = new THREE.Vector2(9, 9);
  private pointerWorld = new THREE.Vector3(99, 99, 0);
  private tilt = new THREE.Vector2();
  private flow = 0;
  private scroll = 0;
  private scrollKick = 0;
  private pulse = 0;
  private dir = new THREE.Vector2(Math.cos(1.25), Math.sin(1.25));
  private mood: Mood = moods.orb;
  private reduce: boolean;
  private running = false;
  private light = false;
  private morphTarget = 0;

  constructor(private canvas: HTMLCanvasElement, opts: { count: number; reduce: boolean }) {
    this.reduce = opts.reduce;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: "high-performance" });
    this.renderer.setClearColor(0x000000, 0);
    this.camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
    this.camera.position.set(0, 0, 7.4);

    const n = opts.count;
    const pos = new Float32Array(n * 3);
    const rand = new Float32Array(n * 4);
    for (let i = 0; i < pos.length; i++) pos[i] = Math.random() * 2 - 1;
    for (let i = 0; i < rand.length; i++) rand[i] = Math.random();
    this.geometry.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    this.geometry.setAttribute("aRand", new THREE.BufferAttribute(rand, 4));
    this.geometry.setAttribute("aText", new THREE.BufferAttribute(buildWordmark(n), 3));

    this.material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uFlow: { value: 0 },
        uDir: { value: this.dir },
        uTurb: { value: this.mood.turb },
        uScroll: { value: 0 },
        uBox: { value: new THREE.Vector3(4, 3, 2.6) },
        uCamZ: { value: this.camera.position.z },
        uSize: { value: 80 },
        uPixel: { value: 1 },
        uMouse: { value: this.pointerWorld },
        uMouseForce: { value: 0 },
        uPulse: { value: 0 },
        uMorph: { value: 0 },
        uTextPos: { value: new THREE.Vector2(0, -99) },
        uTextScale: { value: 5 },
        uOpacity: { value: 0 },
        uColorA: { value: new THREE.Color("#0074d9") },
        uColorB: { value: new THREE.Color("#9dd1ff") },
        uColorC: { value: new THREE.Color("#fd962f") },
      },
    });

    const points = new THREE.Points(this.geometry, this.material);
    points.frustumCulled = false;
    this.group.add(points);
    this.scene.add(this.group);
    this.resize();
  }

  /**
   * Additive glow only reads on a dark stage. On the light stage particles use
   * normal blending and deeper blues so the streams stay crisp on white.
   */
  setTheme(theme: "dark" | "light") {
    const light = theme === "light";
    this.light = light;
    this.material.blending = light ? THREE.NormalBlending : THREE.AdditiveBlending;
    this.material.needsUpdate = true;
    const u = this.uniforms;
    (u.uColorA.value as THREE.Color).set(light ? "#0a5fb8" : "#0074d9");
    (u.uColorB.value as THREE.Color).set(light ? "#3ea2fa" : "#9dd1ff");
    (u.uColorC.value as THREE.Color).set(light ? "#f8623a" : "#fd962f");
  }

  get uniforms() {
    return this.material.uniforms;
  }

  resize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    // Keep particle size steady across screen sizes; slightly smaller on phones.
    this.uniforms.uPixel.value = dpr * Math.min(Math.max(Math.min(w, h * 1.4) / 1100, 0.8), 1.1);
    const halfH = Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.position.z;
    // A little bigger than the screen so the edge fade happens off-canvas.
    (this.uniforms.uBox.value as THREE.Vector3).set(halfH * this.camera.aspect * 1.15, halfH * 1.15, 2.6);
  }

  /** Sections steer the current rather than forming a shape. */
  setShape(name: ShapeName, _opts: ShapeOptions = {}) {
    void _opts;
    this.mood = moods[name] ?? moods.orb;
    this.morphTarget = name === "logo" ? 1 : 0;
  }

  /**
   * Pin the wordmark to a box on screen (in CSS pixels), so it sits in the space
   * reserved for it and scrolls with the page.
   */
  setTextAnchor(rect: { left: number; top: number; width: number; height: number }) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const halfH = Math.tan((this.camera.fov * Math.PI) / 360) * this.camera.position.z;
    const halfW = halfH * this.camera.aspect;
    const cx = ((rect.left + rect.width / 2) / w) * 2 - 1;
    const cy = -(((rect.top + rect.height / 2) / h) * 2 - 1);
    (this.uniforms.uTextPos.value as THREE.Vector2).set(cx * halfW, cy * halfH);
    // Fit by width, but never taller than the reserved box.
    const byWidth = (rect.width / w) * 2 * halfW * 0.92;
    const byHeight = (rect.height / h) * 2 * halfH * 0.85 / WORDMARK_ASPECT;
    this.uniforms.uTextScale.value = Math.min(byWidth, byHeight);
  }

  setPointer(x: number, y: number, active: boolean) {
    this.pointer.set(x, y);
    this.uniforms.uMouseForce.value = active && !this.reduce ? 1 : 0;
  }

  /** Scrolling drags the field along and briefly speeds the current up. */
  kick(amount: number) {
    this.scroll += amount * 0.00035;
    this.scrollKick = Math.min(this.scrollKick + Math.abs(amount) * 0.002, 3);
  }

  /** Shockwave outward from the centre, e.g. on click. */
  shock(strength = 1.1) {
    if (!this.reduce) this.pulse = Math.max(this.pulse, strength);
  }

  start() {
    if (this.running) return;
    this.running = true;
    this.clock.start();
    const loop = () => {
      this.raf = requestAnimationFrame(loop);
      this.frame();
    };
    loop();
  }

  private frame() {
    const dt = Math.min(this.clock.getDelta(), 0.05);
    const u = this.uniforms;
    // Reduced motion: the field still drifts, just very slowly.
    const pace = this.reduce ? 0.15 : 1;
    u.uTime.value += dt * pace;

    const small = window.innerWidth < 760;
    // Particles sit behind text everywhere now, so keep them calm enough to read over.
    const targetOpacity = (small ? 0.85 : 0.9) * (this.light ? 1.25 : 1);
    u.uOpacity.value += (targetOpacity - u.uOpacity.value) * 0.03;

    // Ease toward the current section's mood.
    const a = (this.mood.angle * Math.PI) / 180;
    this.dir.x += (Math.cos(a) - this.dir.x) * 0.02;
    this.dir.y += (Math.sin(a) - this.dir.y) * 0.02;
    this.dir.normalize();
    u.uTurb.value += (this.mood.turb - u.uTurb.value) * 0.02;

    this.scrollKick *= 0.94;
    this.flow += dt * pace * 0.045 * this.mood.speed * (1 + this.scrollKick);
    u.uFlow.value = this.flow;
    u.uScroll.value += (this.scroll - u.uScroll.value) * 0.08;

    // Assemble over ~2.2s, release a little faster.
    const m = u.uMorph.value as number;
    const step = dt / (this.morphTarget > m ? 2.2 : 1.4);
    u.uMorph.value = this.reduce ? this.morphTarget : m + Math.max(Math.min(this.morphTarget - m, step), -step);

    this.pulse *= 0.93;
    u.uPulse.value = this.pulse;

    if (!this.reduce) {
      this.tilt.x += (this.pointer.y * 0.08 - this.tilt.x) * 0.04;
      this.tilt.y += (this.pointer.x * 0.12 - this.tilt.y) * 0.04;
      const flat = 1 - (u.uMorph.value as number);
      this.group.rotation.x = this.tilt.x * flat;
      this.group.rotation.y = this.tilt.y * flat;
    }

    // Project pointer onto the z=0 plane.
    const v = new THREE.Vector3(this.pointer.x, this.pointer.y, 0.5).unproject(this.camera);
    v.sub(this.camera.position).normalize();
    const dist = -this.camera.position.z / v.z;
    this.pointerWorld.copy(this.camera.position).add(v.multiplyScalar(dist));

    this.renderer.render(this.scene, this.camera);
  }

  destroy() {
    cancelAnimationFrame(this.raf);
    this.running = false;
    this.geometry.dispose();
    this.material.dispose();
    this.renderer.dispose();
  }
}
