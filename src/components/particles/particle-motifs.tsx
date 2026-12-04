"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { getTheme } from "@/components/theme-toggle";

/**
 * Small particle clusters scattered down every page. Each one gathers into a
 * minor shape (ring, triangle, star, hexagon...) as it scrolls into view, keeps
 * morphing between shapes while it idles, and scatters away from the pointer.
 * The arrangement is seeded from the route, so each page has its own layout.
 */

type Pt = [number, number];

const TAU = Math.PI * 2;
/** Vertical distance between motifs, so long pages get more of them. */
const SPACING = 520;

function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hash(str: string) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Evenly spaced points along a closed polygon's outline (unit radius). */
function outline(verts: Pt[], n: number): Pt[] {
  const segs = verts.map((v, i) => {
    const w = verts[(i + 1) % verts.length];
    return { v, w, len: Math.hypot(w[0] - v[0], w[1] - v[1]) };
  });
  const total = segs.reduce((s, x) => s + x.len, 0);
  const out: Pt[] = [];
  for (let k = 0; k < n; k++) {
    let d = (k / n) * total;
    for (const s of segs) {
      if (d <= s.len) {
        const t = d / s.len;
        out.push([s.v[0] + (s.w[0] - s.v[0]) * t, s.v[1] + (s.w[1] - s.v[1]) * t]);
        break;
      }
      d -= s.len;
    }
  }
  return out;
}

const poly = (sides: number, rot = -Math.PI / 2): Pt[] =>
  Array.from({ length: sides }, (_, i) => [Math.cos(rot + (i / sides) * TAU), Math.sin(rot + (i / sides) * TAU)]);

const star = (): Pt[] =>
  Array.from({ length: 10 }, (_, i) => {
    const r = i % 2 ? 0.45 : 1;
    const a = -Math.PI / 2 + (i / 10) * TAU;
    return [Math.cos(a) * r, Math.sin(a) * r];
  });

const SHAPES: Record<string, (n: number) => Pt[]> = {
  ring: (n) => Array.from({ length: n }, (_, i) => [Math.cos((i / n) * TAU), Math.sin((i / n) * TAU)]),
  triangle: (n) => outline(poly(3), n),
  square: (n) => outline(poly(4, Math.PI / 4), n),
  diamond: (n) => outline(poly(4), n),
  hexagon: (n) => outline(poly(6), n),
  star: (n) => outline(star(), n),
  plus: (n) =>
    outline(
      [
        [-0.3, -1], [0.3, -1], [0.3, -0.3], [1, -0.3], [1, 0.3], [0.3, 0.3],
        [0.3, 1], [-0.3, 1], [-0.3, 0.3], [-1, 0.3], [-1, -0.3], [-0.3, -0.3],
      ],
      n,
    ),
  rings: (n) =>
    Array.from({ length: n }, (_, i) => {
      const inner = i % 3 === 0;
      const a = (i / n) * TAU * (inner ? 3 : 1.5);
      const r = inner ? 0.45 : 1;
      return [Math.cos(a) * r, Math.sin(a) * r];
    }),
  spiral: (n) =>
    Array.from({ length: n }, (_, i) => {
      const t = i / n;
      const a = t * TAU * 2.4;
      return [Math.cos(a) * (0.15 + t * 0.85), Math.sin(a) * (0.15 + t * 0.85)];
    }),
  infinity: (n) =>
    Array.from({ length: n }, (_, i) => {
      const a = (i / n) * TAU;
      const d = 1 + Math.sin(a) ** 2;
      return [Math.cos(a) / d, (Math.sin(a) * Math.cos(a)) / d * 1.3];
    }),
  wave: (n) =>
    Array.from({ length: n }, (_, i) => {
      const t = i / n;
      const row = i % 2;
      return [t * 2 - 1, Math.sin(t * TAU * 1.5) * 0.35 + (row ? 0.25 : -0.25)];
    }),
  grid: (n) =>
    Array.from({ length: n }, (_, i) => {
      const k = i % 16;
      return [((k % 4) / 3) * 2 - 1, (Math.floor(k / 4) / 3) * 2 - 1];
    }),
};
const SHAPE_NAMES = Object.keys(SHAPES);

type Motif = {
  x: number; // fraction of viewport width
  y: number; // document px
  r: number; // shape radius px
  spin: number;
  angle: number;
  shapes: string[];
  shapeIdx: number;
  nextMorph: number;
  formed: boolean;
  tone: number;
  px: Float32Array; // particle positions, local px
  py: Float32Array;
  vx: Float32Array;
  vy: Float32Array;
  tx: Float32Array; // targets, unit coords
  ty: Float32Array;
  sx: Float32Array; // scatter offsets, unit coords
  sy: Float32Array;
  size: Float32Array;
  phase: Float32Array;
};

function makeMotif(path: string, i: number, mobile: boolean): Motif {
  const rand = rng(hash(path || "/") + i * 7919);
  const edge = rand() < 0.78;
  const x = mobile
    ? rand() < 0.5 ? 0.08 + rand() * 0.08 : 0.84 + rand() * 0.08
    : edge
      ? rand() < 0.5 ? 0.04 + rand() * 0.1 : 0.86 + rand() * 0.1
      : 0.25 + rand() * 0.5;
  const n = Math.round((mobile ? 46 : 64) + rand() * 40);
  const order = [...SHAPE_NAMES].sort(() => rand() - 0.5);
  const m: Motif = {
    x,
    y: 160 + i * SPACING + rand() * SPACING * 0.7,
    r: (mobile ? 24 : 34) + rand() * (mobile ? 14 : edge ? 38 : 24),
    spin: (rand() - 0.5) * 0.35,
    angle: rand() * TAU,
    shapes: order,
    shapeIdx: 0,
    nextMorph: 0,
    formed: false,
    tone: rand(),
    px: new Float32Array(n),
    py: new Float32Array(n),
    vx: new Float32Array(n),
    vy: new Float32Array(n),
    tx: new Float32Array(n),
    ty: new Float32Array(n),
    sx: new Float32Array(n),
    sy: new Float32Array(n),
    size: new Float32Array(n),
    phase: new Float32Array(n),
  };
  for (let k = 0; k < n; k++) {
    const a = rand() * TAU;
    const d = 1.6 + rand() * 2.6;
    m.sx[k] = Math.cos(a) * d;
    m.sy[k] = Math.sin(a) * d;
    m.px[k] = m.sx[k] * m.r;
    m.py[k] = m.sy[k] * m.r;
    m.size[k] = 1 + rand() * 1.4;
    m.phase[k] = rand() * TAU;
  }
  setShape(m, 0);
  return m;
}

function setShape(m: Motif, idx: number) {
  m.shapeIdx = idx % m.shapes.length;
  const n = m.tx.length;
  const pts = SHAPES[m.shapes[m.shapeIdx]](n);
  // Rotate the assignment so particles travel around the outline as they morph.
  const off = Math.floor(Math.random() * n);
  for (let k = 0; k < n; k++) {
    const p = pts[(k + off) % n];
    m.tx[k] = p[0];
    m.ty[k] = p[1];
  }
}

export function ParticleMotifs() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const html = document.documentElement;
    let motifs: Motif[] = [];
    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = performance.now();
    let mx = -9999;
    let my = -9999;
    let colors: string[] = [];
    let light = false;

    const readColors = () => {
      const cs = getComputedStyle(html);
      light = getTheme() === "light";
      colors = ["--accent", "--ice", "--mist", "--brand"].map((v) => cs.getPropertyValue(v).trim() || "#329cf8");
    };

    const build = () => {
      const mobile = window.innerWidth < 760;
      const docH = document.documentElement.scrollHeight;
      const count = Math.max(2, Math.min(40, Math.floor((docH - 300) / SPACING)));
      if (count === motifs.length) return;
      // Keep existing motifs (and their state); only add or trim at the end.
      const next = motifs.slice(0, count);
      for (let i = next.length; i < count; i++) next.push(makeMotif(pathname, i, mobile));
      motifs = next;
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, w, h);
      if (html.classList.contains("intro")) {
        raf = requestAnimationFrame(frame);
        return;
      }
      const scroll = window.scrollY;
      ctx.globalCompositeOperation = light ? "source-over" : "lighter";
      // Areas that carry their own artwork (e.g. the overview globe) stay clear of motifs.
      const clear = Array.from(document.querySelectorAll<HTMLElement>("[data-motif-clear]"), (el) => el.getBoundingClientRect());

      for (const m of motifs) {
        const cx = m.x * w;
        const cy = m.y - scroll;
        const n = m.px.length;
        // Far off screen: park the particles scattered so they gather again on return.
        if (cy < -h * 0.5 || cy > h * 1.5) {
          if (m.formed) {
            m.formed = false;
            for (let k = 0; k < n; k++) {
              m.px[k] = m.sx[k] * m.r;
              m.py[k] = m.sy[k] * m.r;
              m.vx[k] = m.vy[k] = 0;
            }
          }
          continue;
        }
        if (clear.some((r) => cx > r.left - m.r * 2 && cx < r.right + m.r * 2 && cy > r.top - m.r * 2 && cy < r.bottom + m.r * 2)) {
          m.formed = false;
          continue;
        }
        // Gather once the motif is inside the viewport band, scatter near the edges.
        const inView = cy > h * 0.06 && cy < h * 0.94;
        if (inView && !m.formed) {
          m.formed = true;
          m.nextMorph = now + 2600 + Math.random() * 2400;
        }
        if (!inView) m.formed = false;
        if (m.formed && now > m.nextMorph && !reduce) {
          setShape(m, m.shapeIdx + 1);
          m.nextMorph = now + 3600 + Math.random() * 3000;
        }

        if (!reduce) m.angle += m.spin * dt;
        const cos = Math.cos(m.angle);
        const sin = Math.sin(m.angle);
        const color = colors[Math.floor(m.tone * colors.length)];
        ctx.fillStyle = color;

        for (let k = 0; k < n; k++) {
          let gx: number;
          let gy: number;
          if (m.formed) {
            const ux = m.tx[k] * cos - m.ty[k] * sin;
            const uy = m.tx[k] * sin + m.ty[k] * cos;
            gx = ux * m.r;
            gy = uy * m.r;
          } else {
            gx = m.sx[k] * m.r;
            gy = m.sy[k] * m.r;
          }
          if (reduce) {
            m.px[k] = gx;
            m.py[k] = gy;
          } else {
            // Spring toward the target with a little drift so the shape breathes.
            const wob = Math.sin(now * 0.0016 + m.phase[k]) * 1.4;
            m.vx[k] += (gx + wob - m.px[k]) * 7.5 * dt;
            m.vy[k] += (gy - wob - m.py[k]) * 7.5 * dt;
            // Pointer pushes particles away.
            const dx = cx + m.px[k] - mx;
            const dy = cy + m.py[k] - my;
            const d2 = dx * dx + dy * dy;
            if (d2 < 6400) {
              const f = (1 - Math.sqrt(d2) / 80) * 900 * dt;
              const inv = 1 / (Math.sqrt(d2) + 0.001);
              m.vx[k] += dx * inv * f;
              m.vy[k] += dy * inv * f;
            }
            m.vx[k] *= 0.9;
            m.vy[k] *= 0.9;
            m.px[k] += m.vx[k] * dt * 10;
            m.py[k] += m.vy[k] * dt * 10;
          }
          const tw = 0.55 + 0.45 * Math.sin(now * 0.003 + m.phase[k] * 3);
          ctx.globalAlpha = (light ? 0.7 : 0.9) * tw;
          const s = m.size[k];
          ctx.beginPath();
          ctx.arc(cx + m.px[k], cy + m.py[k], s, 0, TAU);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mx = e.clientX;
      my = e.clientY;
    };
    const onLeave = () => {
      mx = my = -9999;
    };
    const onResize = () => {
      resize();
      build();
    };
    const onVis = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    readColors();
    resize();
    build();
    raf = requestAnimationFrame(frame);

    // Page height changes as images and sections load in.
    const ro = new ResizeObserver(build);
    ro.observe(document.body);
    const themeObserver = new MutationObserver(readColors);
    themeObserver.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
    window.addEventListener("pointermove", onMove, { passive: true });
    html.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      html.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [pathname]);

  return <canvas ref={canvasRef} className="particle-motifs" aria-hidden="true" />;
}
