"use client";

import { useEffect, useRef } from "react";

// A glowing AI processor: dot-matrix "Ai" on a chip, pins on every side and
// circuit traces fanning out with light pulses. Three layers drift at different
// rates under the pointer for a 2.5D feel.

type P = { x: number; y: number };
type Trace = { pts: P[]; seg: number[]; len: number; t: number; v: number; pad: boolean };

function rand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function ParticleChip({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = true;
    let mx = 0, my = 0, tx = 0, ty = 0;
    let bgLayer: HTMLCanvasElement | null = null;
    let traceLayer: HTMLCanvasElement | null = null;
    let chipLayer: HTMLCanvasElement | null = null;
    let traces: Trace[] = [];
    let aiDots: (P & { ph: number })[] = [];
    let cx = 0, cy = 0, S = 0;

    const layer = (dpr: number, paint: (g: CanvasRenderingContext2D) => void) => {
      const c = document.createElement("canvas");
      c.width = w * dpr;
      c.height = h * dpr;
      const g = c.getContext("2d")!;
      g.scale(dpr, dpr);
      paint(g);
      return c;
    };

    const build = (dpr: number) => {
      const r = rand(5);
      S = Math.min(h * 0.5, w * 0.3);
      cx = w < 640 ? w * 0.5 : w * 0.3;
      cy = h * 0.5;
      const half = S / 2;

      // Background: faint dot grid plus a few IC blocks.
      bgLayer = layer(dpr, (g) => {
        const gs = Math.max(10, S / 12);
        g.fillStyle = "rgba(80,150,255,0.12)";
        for (let y = gs / 2; y < h; y += gs) for (let x = gs / 2; x < w; x += gs) g.fillRect(x, y, 1.2, 1.2);
        for (let i = 0; i < 6; i++) {
          const bx = cx + half + S * 0.5 + r() * (w - cx - half - S * 0.6);
          const by = r() * h;
          const bw = S * (0.12 + r() * 0.18), bh = S * (0.08 + r() * 0.14);
          g.strokeStyle = "rgba(90,170,255,0.18)";
          g.lineWidth = 1;
          g.strokeRect(bx, by, bw, bh);
          g.fillStyle = "rgba(90,170,255,0.14)";
          for (let k = 0; k < 4; k++) g.fillRect(bx + bw * (0.15 + k * 0.2), by + bh * 0.25, bw * 0.08, bh * 0.5);
        }
      });

      // Traces fan out from pins on each side, bending at 45 degrees.
      traces = [];
      const pins = 9;
      const sides: { n: P; t: P }[] = [
        { n: { x: 1, y: 0 }, t: { x: 0, y: 1 } },
        { n: { x: 0, y: -1 }, t: { x: 1, y: 0 } },
        { n: { x: 0, y: 1 }, t: { x: 1, y: 0 } },
        { n: { x: -1, y: 0 }, t: { x: 0, y: 1 } },
      ];
      sides.forEach((sd, si) => {
        for (let i = 0; i < pins; i++) {
          if (si === 3 && r() < 0.4) continue; // fewer on the left
          const o = (i - (pins - 1) / 2) / ((pins - 1) / 2); // -1..1 along the side
          const start = { x: cx + sd.n.x * (half + S * 0.08) + sd.t.x * o * half * 0.82, y: cy + sd.n.y * (half + S * 0.08) + sd.t.y * o * half * 0.82 };
          const d1 = S * (0.08 + r() * 0.25);
          const a = { x: start.x + sd.n.x * d1, y: start.y + sd.n.y * d1 };
          const spread = S * (0.1 + Math.abs(o) * 0.35 + r() * 0.15) * Math.sign(o || (r() - 0.5));
          const b = { x: a.x + sd.n.x * Math.abs(spread) + sd.t.x * spread, y: a.y + sd.n.y * Math.abs(spread) + sd.t.y * spread };
          const reach = si === 0 ? w : S * (0.2 + r() * 0.9);
          const pad = !(si === 0 && r() < 0.5);
          const c = { x: b.x + sd.n.x * reach, y: b.y + sd.n.y * reach };
          const pts = [start, a, b, c];
          const seg = pts.slice(1).map((p, k) => Math.hypot(p.x - pts[k].x, p.y - pts[k].y));
          traces.push({ pts, seg, len: seg.reduce((m, n) => m + n, 0), t: r(), v: 0.12 + r() * 0.22, pad });
        }
      });
      traceLayer = layer(dpr, (g) => {
        g.lineJoin = "round";
        traces.forEach((tr) => {
          g.strokeStyle = "rgba(90,180,255,0.4)";
          g.lineWidth = 1.3;
          g.beginPath();
          tr.pts.forEach((p, k) => (k ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)));
          g.stroke();
          const s = tr.pts[0];
          g.fillStyle = "rgba(140,210,255,0.8)";
          g.fillRect(s.x - 1.5, s.y - 1.5, 3, 3);
          if (tr.pad) {
            const e = tr.pts[tr.pts.length - 1];
            g.strokeStyle = "rgba(140,210,255,0.8)";
            g.beginPath();
            g.arc(e.x, e.y, 2.6, 0, 6.28);
            g.stroke();
          }
        });
      });

      // Chip: glowing package, pin rows and the dot-matrix "Ai".
      chipLayer = layer(dpr, (g) => {
        g.save();
        g.shadowColor = "rgba(60,160,255,0.9)";
        g.shadowBlur = S * 0.18;
        g.fillStyle = "#061a44";
        g.fillRect(cx - half, cy - half, S, S);
        g.restore();
        const body = g.createLinearGradient(cx - half, cy - half, cx + half, cy + half);
        body.addColorStop(0, "#0b2f78");
        body.addColorStop(1, "#04153b");
        g.fillStyle = body;
        g.fillRect(cx - half, cy - half, S, S);
        g.strokeStyle = "rgba(150,220,255,0.95)";
        g.lineWidth = 1.5;
        g.strokeRect(cx - half, cy - half, S, S);
        g.strokeStyle = "rgba(120,200,255,0.35)";
        g.strokeRect(cx - half * 0.86, cy - half * 0.86, S * 0.86, S * 0.86);
        // pin dot rows on each edge
        const step = S / 26;
        g.fillStyle = "rgba(140,215,255,0.9)";
        for (let k = 1; k < 26; k++) {
          const p = -half + k * step;
          for (let row = 0; row < 2; row++) {
            const off = half + step * (0.8 + row * 0.9);
            g.fillRect(cx + p - 1, cy - off - 1, 2, 2);
            g.fillRect(cx + p - 1, cy + off - 1, 2, 2);
            g.fillRect(cx - off - 1, cy + p - 1, 2, 2);
            g.fillRect(cx + off - 1, cy + p - 1, 2, 2);
          }
        }
      });

      // Sample "Ai" into a grid of dots.
      const probe = document.createElement("canvas");
      const pw = Math.ceil(S), ph = Math.ceil(S);
      probe.width = pw;
      probe.height = ph;
      const pg = probe.getContext("2d", { willReadFrequently: true })!;
      pg.fillStyle = "#fff";
      pg.textAlign = "center";
      pg.textBaseline = "middle";
      pg.font = `italic 900 ${S * 0.74}px "Arial Black", Arial, sans-serif`;
      pg.fillText("Ai", pw / 2, ph / 2 + S * 0.03);
      const data = pg.getImageData(0, 0, pw, ph).data;
      const ds = S / 46;
      aiDots = [];
      for (let y = 0; y < ph; y += ds) {
        for (let x = 0; x < pw; x += ds) {
          if (data[(Math.floor(y) * pw + Math.floor(x)) * 4 + 3] > 128) aiDots.push({ x: cx - half + x, y: cy - half + y, ph: r() * 6.28 });
        }
      }
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // A hidden or collapsed canvas has no size yet; build once it is laid out (next resize).
      if (w < 2 || h < 2) return;
      build(dpr);
    };

    const along = (tr: Trace, f: number): P => {
      let d = f * tr.len;
      for (let i = 0; i < tr.seg.length; i++) {
        if (d <= tr.seg[i]) {
          const k = d / tr.seg[i];
          return { x: tr.pts[i].x + (tr.pts[i + 1].x - tr.pts[i].x) * k, y: tr.pts[i].y + (tr.pts[i + 1].y - tr.pts[i].y) * k };
        }
        d -= tr.seg[i];
      }
      return tr.pts[tr.pts.length - 1];
    };

    const draw = (ms: number) => {
      if (!chipLayer || w < 2 || h < 2) return; // not built yet (canvas had no size)
      const t = ms / 1000;
      mx += (tx - mx) * 0.06;
      my += (ty - my) * 0.06;

      ctx.globalCompositeOperation = "source-over";
      const bg = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(w, h) * 0.9);
      bg.addColorStop(0, "#0a3683");
      bg.addColorStop(0.5, "#06204f");
      bg.addColorStop(1, "#020a1f");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const L = (k: number) => ({ x: mx * k, y: my * k * 0.7 });
      const b = L(4), m = L(9), f = L(16);
      if (bgLayer) ctx.drawImage(bgLayer, b.x, b.y, w, h);
      ctx.globalCompositeOperation = "lighter";
      if (traceLayer) ctx.drawImage(traceLayer, m.x, m.y, w, h);

      // pulses travel outward along the traces
      traces.forEach((tr) => {
        const fr = reduce ? tr.t : (tr.t + t * tr.v) % 1;
        const p = along(tr, fr);
        const x = p.x + m.x, y = p.y + m.y;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 8);
        g.addColorStop(0, `rgba(215,245,255,${0.95 * Math.sin(fr * Math.PI) + 0.05})`);
        g.addColorStop(1, "rgba(60,160,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(x - 8, y - 8, 16, 16);
      });

      // chip floats on top with its own glow
      ctx.globalCompositeOperation = "source-over";
      if (chipLayer) ctx.drawImage(chipLayer, f.x, f.y, w, h);
      ctx.globalCompositeOperation = "lighter";

      // dot-matrix "Ai" with a diagonal light sweep
      const sweep = reduce ? 0.3 : ((t * 0.35) % 1.6) - 0.3;
      const ds = S / 46;
      aiDots.forEach((d) => {
        const u = (d.x - (cx - S / 2) + (d.y - (cy - S / 2))) / (2 * S);
        const lit = Math.max(0, 1 - Math.abs(u - sweep) * 7);
        const tw = reduce ? 0.85 : 0.75 + 0.25 * Math.sin(t * 2 + d.ph);
        const a = Math.min(1, 0.9 * tw + lit);
        ctx.fillStyle = `rgba(${150 + lit * 90},${215 + lit * 40},255,${a})`;
        ctx.fillRect(d.x + f.x - ds * 0.38, d.y + f.y - ds * 0.38, ds * 0.76, ds * 0.76);
      });

      // corner flares
      const fl = reduce ? 0.7 : 0.6 + 0.4 * Math.sin(t * 1.3);
      [[-1, -1], [1, 1]].forEach(([sx, sy]) => {
        const x = cx + (sx * S) / 2 + f.x, y = cy + (sy * S) / 2 + f.y;
        const R = S * 0.22 * fl;
        const g = ctx.createRadialGradient(x, y, 0, x, y, R);
        g.addColorStop(0, "rgba(230,250,255,0.95)");
        g.addColorStop(0.2, "rgba(110,200,255,0.5)");
        g.addColorStop(1, "rgba(40,130,255,0)");
        ctx.fillStyle = g;
        ctx.fillRect(x - R, y - R, R * 2, R * 2);
      });
    };

    const onMove = (e: PointerEvent) => {
      const bb = canvas.getBoundingClientRect();
      tx = Math.max(-1, Math.min(1, ((e.clientX - bb.left) / bb.width) * 2 - 1));
      ty = Math.max(-1, Math.min(1, ((e.clientY - bb.top) / bb.height) * 2 - 1));
    };
    const onLeave = () => ((tx = 0), (ty = 0));
    const host = canvas.parentElement ?? canvas;
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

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
