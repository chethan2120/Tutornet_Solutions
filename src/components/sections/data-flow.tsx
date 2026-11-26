"use client";

import { useEffect, useRef } from "react";

/**
 * "From voices to a model": letters from Indian scripts drift in (Recruit), turn into
 * labelled tokens (Enable), settle into lanes under a scanner (Monitor), pass or fail
 * three validation gates (Validate), fill a dataset grid that flushes into a glowing
 * model (Deliver). Colours follow the site theme.
 */
const GLYPHS = "अआकखगघचछजझटठडणतथदधनपफबभमयरलवशसहகஙசஞடணதநபமயரலவழளறனకఖగఘచఛజఝటఠడఢణతథదధనপফবভমযরলশষসহકખગઘચછજઝટઠડઢણતથદધનಕಖಗಘಚಛಜಝಟಠಡಢಣತಥದಧನകഖഗഘചഛജഝടഠഡഢണതഥദധനਕਖਗਘਚਛਜਝਟਠਡਢਣਤਥਦਧਨକଖଗଘଚଛଜଝଟଠଡଢଣତଥଦଧନ";
// Stage labels and where each sits under the canvas (fraction of width).
const STAGES = [
  { name: "Recruit", at: 0.1 },
  { name: "Enable", at: 0.27 },
  { name: "Monitor", at: 0.42 },
  { name: "Validate", at: 0.6 },
  { name: "Deliver", at: 0.86 },
];
const COLS = 6;
const ROWS = 5;

type P = {
  x: number;
  y: number;
  baseY: number;
  speed: number;
  phase: number;
  glyph: string;
  cat: number;
  pass: boolean;
  failGate: number;
  state: "raw" | "token" | "fail" | "slot" | "model";
  slot: number;
  vy: number;
  alpha: number;
  delay: number;
};

type Palette = { a: string; b: string; c: string; bad: string; ink: string; dim: string; line: string };

function readPalette(): Palette {
  const cs = getComputedStyle(document.documentElement);
  const v = (n: string, f: string) => cs.getPropertyValue(n).trim() || f;
  return {
    a: v("--accent", "#329cf8"),
    b: v("--ice", "#9dd1ff"),
    c: v("--cta-a", "#fd962f"),
    bad: v("--cta-b", "#f84a42"),
    ink: v("--ink", "#f3f7fb"),
    dim: v("--dim", "#6c8199"),
    line: v("--line-strong", "rgba(157,209,255,0.3)"),
  };
}

export function DataFlow() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const counter = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const cv = canvas.current;
    const box = wrap.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !box || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let W = 0;
    let H = 0;
    let pal = readPalette();
    let parts: P[] = [];
    const slots: (P | null)[] = Array(COLS * ROWS).fill(null);
    let flushing = false;
    let delivered = 0;
    let energy = 0;
    let spawnT = 0;
    let scan = 0;
    let t = 0;
    const gateFlash = [0, 0, 0];
    let raf = 0;
    let visible = false;
    let last = performance.now();

    // Stage centres as fractions of width.
    const X = { recruitEnd: 0.18, enable: 0.24, monitor: [0.32, 0.5] as const, gates: [0.55, 0.6, 0.65], grid: [0.72, 0.84] as const, model: 0.93 };

    const resize = () => {
      const r = box.getBoundingClientRect();
      W = Math.floor(r.width);
      H = Math.floor(r.height);
      cv.width = W * dpr;
      cv.height = H * dpr;
    };

    const lanes = () => [H * 0.32, H * 0.5, H * 0.68];
    const slotPos = (i: number) => {
      const gx0 = W * X.grid[0];
      const gx1 = W * X.grid[1];
      const cell = Math.min((gx1 - gx0) / COLS, (H * 0.6) / ROWS);
      const ox = (gx0 + gx1) / 2 - (cell * COLS) / 2;
      const oy = H / 2 - (cell * ROWS) / 2;
      return { x: ox + (i % COLS) * cell + cell / 2, y: oy + Math.floor(i / COLS) * cell + cell / 2, cell };
    };

    const spawn = () => {
      const fails = Math.random() < 0.12;
      parts.push({
        x: -10,
        y: H * (0.18 + Math.random() * 0.64),
        baseY: 0,
        speed: 0.55 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        glyph: GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        cat: Math.floor(Math.random() * 3),
        pass: !fails,
        failGate: Math.floor(Math.random() * 3),
        state: "raw",
        slot: -1,
        vy: 0,
        alpha: 1,
        delay: 0,
      });
    };

    const step = (dt: number) => {
      t += dt;
      const unit = W / 900;
      spawnT -= dt;
      if (spawnT <= 0 && parts.length < 160) {
        spawn();
        spawnT = 0.16;
      }
      scan = (scan + dt * 0.45) % 1;
      for (let g = 0; g < 3; g++) gateFlash[g] *= 0.9;
      energy *= 0.985;
      const ln = lanes();

      for (const p of parts) {
        const v = 78 * unit * p.speed;
        if (p.state === "raw") {
          p.x += v * dt;
          p.y += Math.sin(t * 2 + p.phase) * 10 * dt;
          if (p.x > W * X.enable) p.state = "token";
        } else if (p.state === "token") {
          // Queue in front of the grid while it is full.
          const stopX = W * X.grid[0] - 14;
          const freeSlot = flushing ? -1 : slots.indexOf(null);
          if (p.x < stopX || freeSlot >= 0) p.x += v * dt;
          if (p.x > W * X.monitor[0]) p.y += (ln[p.cat] - p.y) * Math.min(1, dt * 3);
          X.gates.forEach((gx, gi) => {
            const gpx = W * gx;
            if (p.x >= gpx && p.x - v * dt < gpx) gateFlash[gi] = p.pass || gi < p.failGate ? 1 : -1;
          });
          if (!p.pass && p.x > W * X.gates[p.failGate]) {
            p.state = "fail";
            p.vy = -20;
          } else if (p.x >= stopX && freeSlot >= 0) {
            p.state = "slot";
            p.slot = freeSlot;
            slots[freeSlot] = p;
          }
        } else if (p.state === "fail") {
          p.vy += 260 * dt;
          p.y += p.vy * dt;
          p.x += v * 0.3 * dt;
          p.alpha -= dt * 1.2;
        } else if (p.state === "slot") {
          const s = slotPos(p.slot);
          p.x += (s.x - p.x) * Math.min(1, dt * 8);
          p.y += (s.y - p.y) * Math.min(1, dt * 8);
        } else if (p.state === "model") {
          if (p.delay > 0) {
            p.delay -= dt;
            continue;
          }
          const mx = W * X.model;
          const my = H / 2;
          p.x += (mx - p.x) * Math.min(1, dt * 5);
          p.y += (my - p.y) * Math.min(1, dt * 5);
          if (Math.hypot(mx - p.x, my - p.y) < 4) {
            p.alpha = 0;
            energy = Math.min(1.6, energy + 0.06);
          }
        }
      }

      // Full grid: flush the dataset into the model.
      if (!flushing && slots.every(Boolean)) {
        flushing = true;
        slots.forEach((p, i) => {
          if (p) {
            p.state = "model";
            p.delay = i * 0.025;
          }
        });
        delivered++;
        if (counter.current) counter.current.textContent = String(delivered).padStart(3, "0");
      }
      if (flushing && slots.every((p) => !p || p.alpha <= 0)) {
        slots.fill(null);
        flushing = false;
      }
      parts = parts.filter((p) => p.alpha > 0 && p.y < H + 20);
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const cats = [pal.a, pal.b, pal.c];

      // Baseline and stage dividers.
      ctx.strokeStyle = pal.line;
      ctx.globalAlpha = 0.35;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, H / 2);
      ctx.lineTo(W, H / 2);
      ctx.stroke();
      ctx.globalAlpha = 0.25;
      [X.enable, X.monitor[1] + 0.02, X.grid[0] - 0.03].forEach((fx) => {
        ctx.beginPath();
        ctx.moveTo(W * fx, H * 0.14);
        ctx.lineTo(W * fx, H * 0.86);
        ctx.stroke();
      });

      // Monitor scanner.
      const sx = W * (X.monitor[0] + (X.monitor[1] - X.monitor[0]) * scan);
      const grad = ctx.createLinearGradient(sx - 30, 0, sx, 0);
      grad.addColorStop(0, "transparent");
      grad.addColorStop(1, pal.a);
      ctx.globalAlpha = 0.18;
      ctx.fillStyle = grad;
      ctx.fillRect(sx - 30, H * 0.2, 30, H * 0.6);
      ctx.globalAlpha = 0.7;
      ctx.fillStyle = pal.a;
      ctx.fillRect(sx, H * 0.2, 1, H * 0.6);

      // Validation gates.
      X.gates.forEach((gx, i) => {
        const f = gateFlash[i];
        ctx.globalAlpha = 0.35 + Math.abs(f) * 0.65;
        ctx.fillStyle = f < -0.05 ? pal.bad : f > 0.05 ? pal.c : pal.line;
        ctx.fillRect(W * gx, H * 0.2, f > 0.05 || f < -0.05 ? 2 : 1, H * 0.6);
      });

      // Dataset grid outlines.
      ctx.globalAlpha = 0.3;
      ctx.strokeStyle = pal.line;
      for (let i = 0; i < COLS * ROWS; i++) {
        const s = slotPos(i);
        const c = s.cell * 0.7;
        ctx.strokeRect(s.x - c / 2, s.y - c / 2, c, c);
      }

      // Model: glow, ring and an orbiting dot.
      const mx = W * X.model;
      const my = H / 2;
      const R = Math.min(H * 0.32, W * 0.06);
      const glow = ctx.createRadialGradient(mx, my, 0, mx, my, R * (2.2 + energy));
      glow.addColorStop(0, pal.c);
      glow.addColorStop(0.35, pal.a);
      glow.addColorStop(1, "transparent");
      ctx.globalAlpha = 0.18 + energy * 0.25;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(mx, my, R * (2.2 + energy), 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.8;
      ctx.strokeStyle = pal.ink;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(mx, my, R, 0, Math.PI * 2);
      ctx.stroke();
      const oa = t * 1.4;
      ctx.fillStyle = pal.ink;
      ctx.beginPath();
      ctx.arc(mx + Math.cos(oa) * R, my + Math.sin(oa) * R, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 0.6 + Math.min(energy, 1) * 0.4;
      ctx.beginPath();
      ctx.arc(mx, my, 3 + energy * 3, 0, Math.PI * 2);
      ctx.fill();

      // Particles.
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = `600 ${Math.max(11, Math.min(15, W / 70))}px ui-sans-serif, system-ui, sans-serif`;
      for (const p of parts) {
        ctx.globalAlpha = Math.max(0, p.alpha);
        if (p.state === "raw") {
          ctx.fillStyle = pal.dim;
          ctx.fillText(p.glyph, p.x, p.y);
        } else {
          const size = p.state === "slot" ? slotPos(p.slot).cell * 0.55 : 5;
          ctx.fillStyle = p.state === "fail" ? pal.bad : cats[p.cat];
          ctx.fillRect(p.x - size / 2, p.y - size / 2, size, size);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const now = performance.now();
      // Real-time sub-steps: the pipeline keeps the same pace even at low frame rates.
      let acc = Math.min((now - last) / 1000, 0.5);
      last = now;
      if (!visible) return;
      while (acc > 0) {
        const d = Math.min(acc, 1 / 30);
        step(d);
        acc -= d;
      }
      draw();
    };

    resize();
    // Fast-forward so the pipeline is already busy the first time it is seen.
    for (let i = 0; i < 720; i++) step(1 / 60);
    if (reduce) draw();
    else loop();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      last = performance.now();
    });
    io.observe(cv);
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw();
    });
    ro.observe(box);
    const mo = new MutationObserver(() => {
      pal = readPalette();
      if (reduce) draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
    };
  }, []);

  return (
    <figure className="flow-card card">
      <div ref={wrap} className="flow-wrap">
        <canvas
          ref={canvas}
          className="flow-canvas"
          role="img"
          aria-label="Animation: contributors are recruited across Indian languages, their work is labelled, monitored and validated through three gates, and approved data is delivered as a dataset to a model."
        />
      </div>
      <ol className="flow-stages" aria-hidden="true">
        {STAGES.map((s) => (
          <li key={s.name} style={{ left: `${s.at * 100}%` }}>
            {s.name}
          </li>
        ))}
      </ol>
      <figcaption className="flow-meta">
        <span>Datasets delivered in this animation</span>
        <span className="flow-count">
          <span ref={counter}>000</span>
        </span>
      </figcaption>
    </figure>
  );
}
