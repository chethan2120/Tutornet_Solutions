// Point-cloud generators. Each returns exactly `count` xyz triples, roughly inside a radius of ~2.2 units.
export type ShapeName =
  | "orb"
  | "network"
  | "helix"
  | "wave"
  | "lattice"
  | "knot"
  | "rings"
  | "galaxy"
  | "clusters"
  | "dust"
  | "logo";

type Gen = (count: number, rnd: () => number) => Float32Array;

function mulberry(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const TAU = Math.PI * 2;

function gauss(rnd: () => number) {
  return Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(TAU * rnd());
}

const orb: Gen = (n, rnd) => {
  const out = new Float32Array(n * 3);
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < n; i++) {
    const shell = i < n * 0.78;
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    const R = shell ? 1.9 + gauss(rnd) * 0.03 : 0.4 + rnd() * 1.3;
    if (shell) {
      out.set([Math.cos(th) * r * R, y * R, Math.sin(th) * r * R], i * 3);
    } else {
      const u = rnd() * TAU;
      const v = Math.acos(2 * rnd() - 1);
      out.set([Math.sin(v) * Math.cos(u) * R, Math.cos(v) * R, Math.sin(v) * Math.sin(u) * R], i * 3);
    }
  }
  return out;
};

const network: Gen = (n, rnd) => {
  // Nodes on a sphere, particles stream along edges between near neighbours, plus node halos.
  const nodes: number[][] = [];
  for (let i = 0; i < 46; i++) {
    const u = rnd() * TAU;
    const v = Math.acos(2 * rnd() - 1);
    const R = 1.2 + rnd() * 0.9;
    nodes.push([Math.sin(v) * Math.cos(u) * R, Math.cos(v) * R * 0.85, Math.sin(v) * Math.sin(u) * R]);
  }
  const edges: [number, number][] = [];
  nodes.forEach((a, i) => {
    const near = nodes
      .map((b, j) => ({ j, d: Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) }))
      .filter((x) => x.j !== i)
      .sort((x, y) => x.d - y.d)
      .slice(0, 3);
    near.forEach((x) => edges.push([i, x.j]));
  });
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    if (i < n * 0.35) {
      const c = nodes[i % nodes.length];
      const s = 0.07 + rnd() * 0.05;
      out.set([c[0] + gauss(rnd) * s, c[1] + gauss(rnd) * s, c[2] + gauss(rnd) * s], i * 3);
    } else {
      const [a, b] = edges[Math.floor(rnd() * edges.length)];
      const t = rnd();
      const A = nodes[a];
      const B = nodes[b];
      const j = 0.012;
      out.set(
        [A[0] + (B[0] - A[0]) * t + gauss(rnd) * j, A[1] + (B[1] - A[1]) * t + gauss(rnd) * j, A[2] + (B[2] - A[2]) * t + gauss(rnd) * j],
        i * 3,
      );
    }
  }
  return out;
};

const helix: Gen = (n, rnd) => {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const t = rnd();
    const y = (t - 0.5) * 4.6;
    const a = t * TAU * 3;
    const kind = rnd();
    if (kind < 0.8) {
      const strand = kind < 0.4 ? 0 : Math.PI;
      const r = 1.05 + gauss(rnd) * 0.04;
      out.set([Math.cos(a + strand) * r, y, Math.sin(a + strand) * r], i * 3);
    } else {
      // base-pair rungs
      const step = Math.round(t * 46) / 46;
      const yy = (step - 0.5) * 4.6;
      const aa = step * TAU * 3;
      const s = rnd() * 2 - 1;
      out.set([Math.cos(aa) * 1.05 * s, yy, Math.sin(aa) * 1.05 * s], i * 3);
    }
  }
  return out;
};

const wave: Gen = (n, rnd) => {
  const out = new Float32Array(n * 3);
  const side = Math.ceil(Math.sqrt(n));
  for (let i = 0; i < n; i++) {
    const gx = (i % side) / side - 0.5;
    const gz = Math.floor(i / side) / side - 0.5;
    const x = gx * 6.2 + (rnd() - 0.5) * 0.01;
    const z = gz * 4.2;
    const y = Math.sin(x * 1.3) * 0.38 + Math.cos(z * 1.7 + x * 0.6) * 0.32;
    out.set([x, y - 0.3, z], i * 3);
  }
  return out;
};

const lattice: Gen = (n, rnd) => {
  // Cube of cubes: points on the edges of a 3x3x3 grid.
  const out = new Float32Array(n * 3);
  const g = 3;
  const size = 1.35;
  for (let i = 0; i < n; i++) {
    const axis = Math.floor(rnd() * 3);
    const a = (Math.floor(rnd() * (g + 1)) / g - 0.5) * 2 * size;
    const b = (Math.floor(rnd() * (g + 1)) / g - 0.5) * 2 * size;
    const t = (rnd() - 0.5) * 2 * size;
    const j = gauss(rnd) * 0.012;
    const p = axis === 0 ? [t, a + j, b + j] : axis === 1 ? [a + j, t, b + j] : [a + j, b + j, t];
    out.set(p, i * 3);
  }
  return out;
};

const knot: Gen = (n, rnd) => {
  const out = new Float32Array(n * 3);
  const p = 2;
  const q = 3;
  for (let i = 0; i < n; i++) {
    const t = rnd() * TAU;
    const r = Math.cos(q * t) + 2;
    const cx = r * Math.cos(p * t) * 0.62;
    const cy = r * Math.sin(p * t) * 0.62;
    const cz = -Math.sin(q * t) * 0.62;
    const u = rnd() * TAU;
    const tube = 0.2 + gauss(rnd) * 0.015;
    out.set([cx + Math.cos(u) * tube, cy + Math.sin(u) * tube, cz + Math.sin(u + 1) * tube], i * 3);
  }
  return out;
};

const rings: Gen = (n, rnd) => {
  // Globe of latitude rings with an orbit ring: languages around the world.
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const k = rnd();
    if (k < 0.82) {
      const lat = (Math.floor(rnd() * 15) / 14 - 0.5) * Math.PI * 0.94;
      const lon = rnd() * TAU;
      const R = 1.7;
      out.set([Math.cos(lat) * Math.cos(lon) * R, Math.sin(lat) * R, Math.cos(lat) * Math.sin(lon) * R], i * 3);
    } else {
      const a = rnd() * TAU;
      const R = 2.35 + gauss(rnd) * 0.03;
      const tilt = 0.42;
      const x = Math.cos(a) * R;
      const z = Math.sin(a) * R;
      out.set([x, z * Math.sin(tilt), z * Math.cos(tilt)], i * 3);
    }
  }
  return out;
};

const galaxy: Gen = (n, rnd) => {
  const out = new Float32Array(n * 3);
  const arms = 4;
  for (let i = 0; i < n; i++) {
    const r = Math.pow(rnd(), 0.65) * 2.5;
    const arm = (Math.floor(rnd() * arms) / arms) * TAU;
    const spin = r * 1.6;
    const scatter = (0.35 - r * 0.07) * Math.pow(rnd(), 2);
    const a = arm + spin;
    out.set(
      [Math.cos(a) * r + gauss(rnd) * scatter, gauss(rnd) * 0.09 * (2.6 - r) * 0.5, Math.sin(a) * r + gauss(rnd) * scatter],
      i * 3,
    );
  }
  return out;
};

const clusters: Gen = (n, rnd) => {
  // Three linked spheres: AI/ML, EdTech, Localization.
  const centers = [
    [-1.55, 0.55, 0],
    [1.45, 0.75, -0.3],
    [0, -1.15, 0.35],
  ];
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const k = rnd();
    if (k < 0.86) {
      const c = centers[i % 3];
      const u = rnd() * TAU;
      const v = Math.acos(2 * rnd() - 1);
      const R = (rnd() < 0.7 ? 0.82 : 0.82 * Math.cbrt(rnd())) + gauss(rnd) * 0.01;
      out.set([c[0] + Math.sin(v) * Math.cos(u) * R, c[1] + Math.cos(v) * R, c[2] + Math.sin(v) * Math.sin(u) * R], i * 3);
    } else {
      const a = centers[Math.floor(rnd() * 3)];
      const b = centers[(centers.indexOf(a) + 1) % 3];
      const t = rnd();
      out.set([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t], i * 3);
    }
  }
  return out;
};

const dust: Gen = (n, rnd) => {
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    out.set([(rnd() - 0.5) * 11, (rnd() - 0.5) * 7, (rnd() - 0.5) * 5 - 0.5], i * 3);
  }
  return out;
};

function textShape(text: string): Gen {
  return (n, rnd) => {
    const out = new Float32Array(n * 3);
    if (typeof document === "undefined") return out;
    const w = 900;
    const h = 220;
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    const ctx = c.getContext("2d");
    if (!ctx) return out;
    ctx.fillStyle = "#fff";
    ctx.font = "800 180px ui-sans-serif, system-ui, -apple-system, Segoe UI, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, w / 2, h / 2 + 8, w - 40);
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
      const k = Math.floor(rnd() * total) * 2;
      out.set([((pts[k] + rnd() * 2) / w - 0.5) * 5.8, -((pts[k + 1] + rnd() * 2) / h - 0.5) * 1.42, gauss(rnd) * 0.05], i * 3);
    }
    return out;
  };
}

const gens: Record<ShapeName, Gen> = {
  orb,
  network,
  helix,
  wave,
  lattice,
  knot,
  rings,
  galaxy,
  clusters,
  dust,
  logo: textShape("TUTORNET"),
};

const cache = new Map<string, Float32Array>();

export function buildShape(name: ShapeName, count: number) {
  const key = `${name}:${count}`;
  let shape = cache.get(key);
  if (!shape) {
    shape = gens[name](count, mulberry(name.length * 7919 + count));
    // Shuffle point order so morphs travel across the whole form, not along index bands.
    cache.set(key, shape);
  }
  return shape;
}

export const shapeNames = Object.keys(gens) as ShapeName[];
