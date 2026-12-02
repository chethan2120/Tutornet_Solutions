"use client";

import { useEffect, useRef } from "react";

// A glowing particle brain (side view, facing left) wired into circuit traces.
// Everything is generated in a normalised space (-1..1) and scaled to the canvas.

type P = { x: number; y: number };
type Node = P & { z: number; r: number; ph: number; sp: number };
type Trace = { pts: P[]; len: number; seg: number[]; t: number; v: number };

function rand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

// Anatomical side view (facing left) drawn in a 200 x 160 box: frontal lobe on
// the left, temporal lobe hanging below the Sylvian notch, occipital lobe at the
// back, wrinkled cerebellum tucked underneath and the brain stem going down.
const CEREBRUM =
  "M30 96 C14 84 8 52 30 32 C50 12 92 2 124 7 C160 12 190 34 193 66 C195 90 184 106 166 110 " +
  "C152 113 142 108 130 111 C120 117 108 123 94 121 C76 121 60 116 55 106 C52 100 44 99 30 96 Z";
const CEREBELLUM = "M124 110 C126 126 146 138 166 134 C182 131 190 118 184 106 C172 112 150 114 124 110 Z";
const STEM = "M110 112 C113 130 116 146 121 160 L137 160 C133 146 131 130 132 114 Z";
// Sulci: the Sylvian fissure, the central sulcus and a set of wandering gyri.
const FOLDS = [
  "M55 104 C72 92 96 84 128 76",
  "M120 8 C116 26 110 34 113 48 C116 60 104 66 108 80",
  "M98 10 C94 28 86 34 90 50 C93 62 84 70 86 84",
  "M34 46 C46 40 54 50 66 42 C76 36 84 44 92 38",
  "M24 66 C36 60 46 70 58 62 C68 56 78 66 88 58",
  "M36 84 C46 78 56 86 66 80",
  "M58 22 C64 32 74 26 80 34",
  "M136 20 C146 30 158 24 168 36 C176 44 184 42 188 52",
  "M128 40 C140 48 150 42 160 52 C170 60 180 58 190 70",
  "M126 62 C138 70 148 64 158 74 C166 82 176 80 186 88",
  "M140 92 C152 88 162 96 176 94",
  "M70 108 C82 102 96 108 110 100 C118 96 124 100 130 96",
  "M76 116 C88 112 100 116 114 112",
  "M132 118 C148 124 166 124 182 116",
  "M136 126 C150 131 166 131 178 124",
];

const toN = (x: number, y: number): P => ({ x: (x - 100) / 100, y: (y - 80) / 100 });

function build() {
  const r = rand(11);
  const probe = document.createElement("canvas").getContext("2d")!;
  const shapes = [CEREBRUM, CEREBELLUM, STEM].map((d) => new Path2D(d));
  const inside = (x: number, y: number) => shapes.some((p) => probe.isPointInPath(p, x, y));
  const inCerebrum = (x: number, y: number) => probe.isPointInPath(shapes[0], x, y);
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const pathEl = (d: string) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", "path");
    el.setAttribute("d", d);
    svg.appendChild(el);
    return el;
  };
  const mkNode = (p: P, rr: number, z = 0): Node => ({ ...p, z, r: rr, ph: r() * 6.28, sp: 0.5 + r() * 2 });
  // Depth of the brain's surface at a point: a dome over the cerebrum, shallow over the cerebellum and stem.
  const dome = (p: P) => {
    const c = 1 - (p.x / 0.98) ** 2 - ((p.y + 0.18) / 0.64) ** 2;
    const lower = p.y > 0.3 ? 0.14 : 0;
    return Math.max(lower, 0.4 * Math.sqrt(Math.max(0, c)));
  };

  // Outline: dense points along each silhouette with a small bumpy wobble.
  const edge: Node[] = [];
  // Open strokes for the cerebellum and stem so no seams show inside the brain.
  const outlines = [
    CEREBRUM,
    "M126 112 C128 126 146 138 166 134 C182 131 190 118 185 107",
    "M111 116 C114 132 117 146 121 160",
    "M132 118 C131 132 133 146 137 160",
  ];
  outlines.forEach((d, k) => {
    const el = pathEl(d);
    const L = el.getTotalLength();
    const n = Math.round(L * (k === 0 ? 1.6 : 1.1));
    for (let i = 0; i < n; i++) {
      const l = (i / n) * L;
      const a = el.getPointAtLength(l), b = el.getPointAtLength(Math.min(L, l + 0.5));
      const dx = b.x - a.x, dy = b.y - a.y, m = Math.hypot(dx, dy) || 1;
      const bump = k === 0 ? Math.sin(l * 0.32) * 1.6 : 0;
      edge.push(mkNode(toN(a.x - (dy / m) * bump + (r() - 0.5), a.y + (dx / m) * bump + (r() - 0.5)), 0.7 + r() * 0.9));
    }
  });
  FOLDS.forEach((d) => {
    const el = pathEl(d);
    const L = el.getTotalLength();
    for (let l = 0; l < L; l += 0.9) {
      const a = el.getPointAtLength(l);
      if (!inside(a.x, a.y)) continue;
      const p = toN(a.x + (r() - 0.5) * 1.2, a.y + (r() - 0.5) * 1.2);
      // Folds wrap the surface: one copy on the near side, a mirrored one on the far side.
      edge.push(mkNode(p, 0.5 + r() * 0.7, dome(p)));
      edge.push(mkNode(p, 0.4 + r() * 0.5, -dome(p)));
    }
  });

  const nodes: Node[] = [];
  while (nodes.length < 120) {
    const x = r() * 200, y = r() * 125;
    if (inCerebrum(x, y)) {
      const p = toN(x, y);
      nodes.push(mkNode(p, 0.8 + r() * 1.6, dome(p) * (r() * 2 - 1) * 0.9));
    }
  }
  const dust: Node[] = [];
  while (dust.length < 900) {
    const x = r() * 200, y = r() * 160;
    if (inside(x, y)) {
      const p = toN(x, y);
      dust.push(mkNode(p, 0.3 + r() * 0.7, dome(p) * (r() * 2 - 1)));
    }
  }

  const edges: [number, number][] = [];
  nodes.forEach((a, i) => {
    nodes
      .map((b, j) => ({ j, d: Math.hypot(a.x - b.x, a.y - b.y, a.z - b.z) }))
      .filter((o) => o.j > i && o.d < 0.2)
      .sort((p, q) => p.d - q.d)
      .slice(0, 3)
      .forEach((o) => edges.push([i, o.j]));
  });

  // Circuit traces end exactly on the brain's outline.
  const traces: Trace[] = [];
  const mk = (pts: P[]) => {
    const seg = pts.slice(1).map((p, i) => Math.hypot(p.x - pts[i].x, p.y - pts[i].y));
    traces.push({ pts, seg, len: seg.reduce((a, b) => a + b, 0), t: r(), v: 0.12 + r() * 0.18 });
  };
  const edgeX = (y: number, fromLeft: boolean) => {
    for (let i = 0; i <= 200; i++) {
      const x = fromLeft ? i : 200 - i;
      if (inCerebrum(x, y)) return toN(x, y).x;
    }
    return 0;
  };
  [30, 44, 58, 72, 86].forEach((y, i) => {
    const ny = toN(0, y).y, end = edgeX(y, true);
    const bend = -1.05 + (i % 3) * 0.07;
    const dy = (i % 2 ? 1 : -1) * 0.07;
    mk([{ x: -1.6, y: ny + dy }, { x: bend, y: ny + dy }, { x: bend + 0.07, y: ny }, { x: end, y: ny }]);
  });
  [28, 46, 64, 82].forEach((y) => {
    const ny = toN(0, y).y;
    mk([{ x: edgeX(y, false), y: ny }, { x: 1.6, y: ny }]);
  });
  return { nodes, dust, edge, edges, traces };
}

function along(t: Trace, f: number): P {
  let d = f * t.len;
  for (let i = 0; i < t.seg.length; i++) {
    if (d <= t.seg[i]) {
      const k = d / t.seg[i];
      return { x: t.pts[i].x + (t.pts[i + 1].x - t.pts[i].x) * k, y: t.pts[i].y + (t.pts[i + 1].y - t.pts[i].y) * k };
    }
    d -= t.seg[i];
  }
  return t.pts[t.pts.length - 1];
}

export function ParticleBrain({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { nodes, dust, edge, edges, traces } = build();
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true;
    // Pointer tilt, eased towards its target each frame.
    let mx = 0, my = 0, tx = 0, ty = 0;
    const onMove = (e: PointerEvent) => {
      const b = canvas.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - b.left) / b.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - b.top) / b.height) * 2 - 1));
    };
    const onLeave = () => ((tx = 0), (ty = 0));
    const host = canvas.parentElement ?? canvas;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (ms: number) => {
      const t = ms / 1000;
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;
      const s = Math.min(w, h) * 0.43 * (1 + Math.sin(t * 0.8) * 0.01);
      const ox = w / 2, oy = h / 2;
      // Gentle yaw and pitch so the brain turns in space, plus pointer tilt.
      const yaw = (reduce ? -0.3 : Math.sin(t * 0.35) * 0.5) + mx * 0.4;
      const pitch = (reduce ? 0.08 : Math.sin(t * 0.27) * 0.1) + my * 0.22;
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
      const CY = -0.12; // rotate around the brain's middle
      const proj = (x: number, y: number, z: number) => {
        const x1 = x * cy + z * sy;
        const z1 = -x * sy + z * cy;
        const yy = y - CY;
        const y1 = yy * cp - z1 * sp;
        const z2 = yy * sp + z1 * cp;
        const f = 2.8 / (2.8 - z2);
        return { x: ox + x1 * s * f, y: oy + (y1 + CY) * s * f, f, d: Math.max(0.25, Math.min(1, 0.62 + z2 * 1.1)) };
      };

      ctx.globalCompositeOperation = "source-over";
      const bg = ctx.createRadialGradient(ox, oy, 0, ox, oy, Math.max(w, h) * 0.7);
      bg.addColorStop(0, "#0b3a8c");
      bg.addColorStop(0.55, "#06205a");
      bg.addColorStop(1, "#020b24");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";

      // Floor glow under the brain, squashed to sell the depth.
      const fy = oy + s * 0.78, rx = s * (0.75 + Math.abs(sy) * -0.15);
      ctx.save();
      ctx.translate(ox + mx * s * 0.05, fy);
      ctx.scale(1, 0.16);
      const fl = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
      fl.addColorStop(0, "rgba(80,180,255,0.35)");
      fl.addColorStop(1, "rgba(40,120,255,0)");
      ctx.fillStyle = fl;
      ctx.fillRect(-rx, -rx, rx * 2, rx * 2);
      ctx.restore();

      // circuit traces + travelling pulses (they turn with the brain)
      ctx.lineWidth = 1;
      traces.forEach((tr) => {
        const pts = tr.pts.map((p) => proj(p.x, p.y, 0));
        ctx.strokeStyle = "rgba(90,190,255,0.32)";
        ctx.beginPath();
        pts.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y) : ctx.moveTo(p.x, p.y)));
        ctx.stroke();
        const end = pts[pts.length - 1];
        ctx.fillStyle = "rgba(120,210,255,0.8)";
        ctx.beginPath();
        ctx.arc(end.x, end.y, 1.8, 0, 6.28);
        ctx.fill();
        const fr = reduce ? tr.t : (tr.t + t * tr.v) % 1;
        const q = along(tr, fr);
        const p = proj(q.x, q.y, 0);
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, 10);
        g.addColorStop(0, "rgba(200,240,255,0.95)");
        g.addColorStop(1, "rgba(60,160,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(p.x - 10, p.y - 10, 20, 20);
      });

      // soft inner glow of the brain
      const c = proj(0, -0.15, 0);
      const glow = ctx.createRadialGradient(c.x, c.y, 0, c.x, c.y, s * 0.95);
      glow.addColorStop(0, "rgba(40,130,255,0.14)");
      glow.addColorStop(1, "rgba(40,130,255,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const jit = (n: Node) => (reduce ? 0 : Math.sin(t * n.sp + n.ph) * 0.006);
      const pn = nodes.map((n) => proj(n.x + jit(n), n.y + jit(n), n.z));

      // network edges, dimmer at the back
      edges.forEach(([a, b]) => {
        const A = pn[a], B = pn[b];
        const pulse = reduce ? 0.5 : 0.5 + 0.5 * Math.sin(t * 1.4 + nodes[a].ph);
        ctx.strokeStyle = `rgba(80,180,255,${(0.1 + pulse * 0.22) * (A.d + B.d) * 0.5})`;
        ctx.beginPath();
        ctx.moveTo(A.x, A.y);
        ctx.lineTo(B.x, B.y);
        ctx.stroke();
      });

      dust.forEach((n) => {
        const p = proj(n.x, n.y, n.z);
        const a = (reduce ? 0.35 : 0.15 + 0.4 * (0.5 + 0.5 * Math.sin(t * n.sp + n.ph))) * p.d;
        ctx.fillStyle = `rgba(110,200,255,${a})`;
        const z = n.r * p.f;
        ctx.fillRect(p.x, p.y, z, z);
      });

      // outline and folds
      edge.forEach((n) => {
        const p = proj(n.x, n.y, n.z);
        const a = (reduce ? 0.8 : 0.55 + 0.45 * Math.sin(t * n.sp + n.ph)) * p.d;
        ctx.fillStyle = `rgba(150,220,255,${a})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, n.r * p.f * (0.6 + p.d * 0.5), 0, 6.28);
        ctx.fill();
      });

      // glowing nodes: bigger and brighter when nearer
      nodes.forEach((n, i) => {
        const p = pn[i];
        const k = (reduce ? 0.6 : 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * n.sp + n.ph))) * p.d;
        const R = (n.r * 1.3 * k + 0.7) * p.f;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, R * 2.2);
        g.addColorStop(0, `rgba(220,245,255,${0.9 * k})`);
        g.addColorStop(0.3, `rgba(70,170,255,${0.4 * k})`);
        g.addColorStop(1, "rgba(30,120,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(p.x - R * 2.2, p.y - R * 2.2, R * 4.4, R * 4.4);
      });
    };

    const loop = (ms: number) => {
      if (visible) draw(ms);
      raf = requestAnimationFrame(loop);
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);
    if (reduce) draw(0);
    else raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
