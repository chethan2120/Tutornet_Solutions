"use client";

import { useEffect, useRef } from "react";
import { sprintCheckpoints } from "@/content/home-data";

/**
 * The SPRINT delivery framework as a race. A digital athlete runs from START to FINISH,
 * and each checkpoint lights up its own visual as it is passed:
 *   Scope      — the brief and its objectives appear,
 *   Prepare    — contributors assemble into a team,
 *   Ramp up    — training and team expansion,
 *   Implement  — recording, transcription, annotation and feedback signals,
 *   Navigate   — data passes quality gates; errors are flagged and validated,
 *   Finish     — the data elements come together as one structured dataset.
 * Colours follow the site theme. With reduced motion it shows the finished race.
 */

// Where each checkpoint sits, as a fraction of the canvas width.
const AT = [0.07, 0.24, 0.41, 0.58, 0.75, 0.92];
const T0 = 0.8; // runner leaves the start line
const SEG = 2.4; // seconds between checkpoints
const TFIN = T0 + SEG * 5; // runner crosses the finish line
const LOOP = TFIN + 6.4; // whole race, then it starts again

type Palette = { a: string; ice: string; brand: string; ink: string; dim: string; line: string; ok: string; bad: string };

function readPalette(): Palette {
  const cs = getComputedStyle(document.documentElement);
  const v = (n: string, f: string) => cs.getPropertyValue(n).trim() || f;
  return {
    a: v("--accent", "#329cf8"),
    ice: v("--ice", "#9dd1ff"),
    brand: v("--brand", "#0074d9"),
    ink: v("--ink", "#f3f7fb"),
    dim: v("--dim", "#6c8199"),
    line: v("--line-strong", "rgba(157,209,255,0.3)"),
    ok: v("--ok", "#7ee0a8"),
    bad: v("--danger", "#f2555a"),
  };
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const ease = (v: number) => 1 - Math.pow(1 - clamp01(v), 3);
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
// Stable pseudo-random numbers so the layout is the same on every loop.
const rnd = (i: number) => {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
};

type Bit = { x: number; y: number; vx: number; vy: number; life: number };

export function SprintRace() {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const list = useRef<HTMLOListElement>(null);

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
    let t = 0;
    let phase = 0;
    let visible = false;
    let started = false;
    let raf = 0;
    let last = performance.now();
    let active = -1;
    let bits: Bit[] = [];

    const resize = () => {
      const r = box.getBoundingClientRect();
      W = Math.floor(r.width);
      H = Math.floor(r.height);
      cv.width = W * dpr;
      cv.height = H * dpr;
    };

    const ground = () => H * 0.86;
    const band = () => ({ vc: H * 0.29, bh: H * 0.36, bw: Math.min(W * 0.14, 150) });
    const reach = (i: number) => (i === 0 ? 0 : T0 + i * SEG);

    const runnerX = (tt: number) => {
      if (tt <= T0) return AT[0] * W;
      if (tt < TFIN) {
        const f = (tt - T0) / SEG;
        const i = Math.min(4, Math.floor(f));
        return lerp(AT[i], AT[i + 1], f - i) * W;
      }
      return lerp(AT[5], AT[5] + 0.045, ease((tt - TFIN) / 1.2)) * W;
    };
    const speedAt = (tt: number) => (tt < T0 ? 0 : tt < TFIN ? 1 : Math.max(0, 1 - (tt - TFIN) / 1.2));
    const stageAt = (tt: number) => (tt < T0 ? 0 : Math.min(5, Math.floor((tt - T0) / SEG + 1e-6)));

    const setActive = (i: number) => {
      if (i === active || !list.current) return;
      active = i;
      Array.from(list.current.children).forEach((li, j) => {
        li.classList.toggle("is-active", j === i);
        li.classList.toggle("is-passed", j < i);
      });
    };

    /* ------------------------------------------------------------ athlete */
    const drawRunner = (x: number, h: number, speed: number, cheer: number) => {
      const gy = ground();
      const thigh = h * 0.25;
      const shin = h * 0.24;
      const bounce = Math.abs(Math.sin(phase)) * h * 0.035 * speed;
      const hip = { x, y: gy - (thigh + shin) * 0.96 + bounce };
      const lean = 0.2 * speed;
      const torso = h * 0.34;
      const sh = { x: hip.x + Math.sin(lean) * torso, y: hip.y - Math.cos(lean) * torso };
      const headR = h * 0.075;
      const head = { x: sh.x + Math.sin(lean) * headR * 1.8, y: sh.y - headR * 1.7 };

      const leg = (psi: number) => {
        const a1 = 0.85 * Math.sin(psi) * speed;
        const knee = { x: hip.x + Math.sin(a1) * thigh, y: hip.y + Math.cos(a1) * thigh };
        const bend = (0.2 + 1.0 * Math.max(0, Math.cos(psi))) * speed;
        const a2 = a1 - bend;
        const foot = { x: knee.x + Math.sin(a2) * shin, y: Math.min(gy, knee.y + Math.cos(a2) * shin) };
        return [hip, knee, foot];
      };
      const arm = (psi: number, side: number) => {
        let u = -0.8 * Math.sin(psi) * speed;
        let f = u + 1.45 * speed;
        u = lerp(u, side * 2.55, cheer);
        f = lerp(f, side * 2.85, cheer);
        const elbow = { x: sh.x + Math.sin(u) * h * 0.16, y: sh.y + Math.cos(u) * h * 0.16 };
        const hand = { x: elbow.x + Math.sin(f) * h * 0.15, y: elbow.y + Math.cos(f) * h * 0.15 };
        return [sh, elbow, hand];
      };
      const limb = (pts: { x: number; y: number }[], alpha: number) => {
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
        ctx.stroke();
        ctx.fillStyle = pal.ice;
        for (let i = 1; i < pts.length; i++) {
          ctx.beginPath();
          ctx.arc(pts[i].x, pts[i].y, Math.max(1.5, h * 0.018), 0, Math.PI * 2);
          ctx.fill();
        }
      };

      ctx.save();
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = Math.max(2.5, h * 0.055);
      ctx.strokeStyle = pal.a;
      ctx.shadowColor = pal.a;
      ctx.shadowBlur = 14;
      // Far side first, dimmer.
      limb(leg(phase + Math.PI), 0.45);
      limb(arm(phase + Math.PI, -1), 0.45);
      // Torso and head.
      ctx.globalAlpha = 1;
      ctx.beginPath();
      ctx.moveTo(hip.x, hip.y);
      ctx.lineTo(sh.x, sh.y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(head.x, head.y, headR, 0, Math.PI * 2);
      ctx.fillStyle = pal.ice;
      ctx.fill();
      // Near side.
      limb(leg(phase), 1);
      limb(arm(phase, 1), 1);
      ctx.restore();

      // Ground shadow.
      ctx.save();
      ctx.globalAlpha = 0.25;
      ctx.fillStyle = pal.a;
      ctx.beginPath();
      ctx.ellipse(x + h * 0.03, gy + 2, h * 0.22, h * 0.03, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      return hip;
    };

    /* --------------------------------------------------- checkpoint visuals */
    const drawScope = (cx: number, lt: number) => {
      const { vc, bh, bw } = band();
      const w = bw * 0.62;
      const h = bh * 0.8;
      const x = cx - w / 2 - bw * 0.1;
      const y = vc - h / 2;
      const k = ease(lt / 0.7);
      ctx.save();
      ctx.globalAlpha *= k;
      ctx.strokeStyle = pal.line;
      ctx.fillStyle = pal.brand;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.roundRect(x, y, w, h, 6);
      ctx.save();
      ctx.globalAlpha *= 0.15;
      ctx.fill();
      ctx.restore();
      ctx.stroke();
      // Requirement lines write themselves.
      ctx.fillStyle = pal.ice;
      [0.75, 0.55, 0.7, 0.45].forEach((len, i) => {
        const p = clamp01((lt - 0.3) * 2.2 - i * 0.5);
        ctx.fillRect(x + w * 0.14, y + h * (0.24 + i * 0.17), w * len * p, Math.max(2, h * 0.04));
      });
      // Objectives: a target, then an arrow lands in it.
      const tx = x + w + bw * 0.14;
      const ty = y + h * 0.2;
      const r = bw * 0.15;
      ctx.strokeStyle = pal.a;
      ctx.lineWidth = 1.5;
      [1, 0.62, 0.28].forEach((f) => {
        ctx.beginPath();
        ctx.arc(tx, ty, r * f, 0, Math.PI * 2);
        ctx.stroke();
      });
      const hit = ease((lt - 1.1) / 0.5);
      if (hit > 0) {
        ctx.strokeStyle = pal.ink;
        ctx.beginPath();
        ctx.moveTo(tx - r * 2.4 * (1 - hit) - r * 0.9, ty + r * 1.2);
        ctx.lineTo(tx - r * 2.4 * (1 - hit), ty);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawPrepare = (cx: number, lt: number) => {
      const { vc, bh, bw } = band();
      const s = bw * 0.27;
      ctx.save();
      for (let i = 0; i < 9; i++) {
        const k = ease((lt - i * 0.07) / 1.1);
        const gx = cx + ((i % 3) - 1) * s;
        const gy = vc + (Math.floor(i / 3) - 1) * s * 1.05;
        const sx = cx + (rnd(i) - 0.5) * bw * 1.8;
        const sy = vc + (rnd(i + 9) - 0.5) * bh * 1.2;
        const x = lerp(sx, gx, k);
        const y = lerp(sy, gy, k);
        const a = ctx.globalAlpha;
        ctx.globalAlpha = a * Math.max(0.15, k);
        ctx.fillStyle = i % 2 ? pal.ice : pal.a;
        ctx.beginPath();
        ctx.arc(x, y - s * 0.17, s * 0.14, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y + s * 0.24, s * 0.25, Math.PI, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = a;
      }
      // The team, framed once it has assembled.
      const done = ease((lt - 1.3) / 0.5);
      if (done > 0) {
        ctx.globalAlpha *= done;
        ctx.strokeStyle = pal.a;
        ctx.setLineDash([4, 4]);
        ctx.beginPath();
        ctx.roundRect(cx - s * 1.6, vc - s * 1.65, s * 3.2, s * 3.3, 8);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawRamp = (cx: number, lt: number, tt: number) => {
      const { vc, bh, bw } = band();
      const base = vc + bh * 0.42;
      const bwid = bw * 0.13;
      const heights = [0.22, 0.38, 0.55, 0.74, 0.95];
      const tops: { x: number; y: number }[] = [];
      ctx.save();
      ctx.strokeStyle = pal.line;
      ctx.beginPath();
      ctx.moveTo(cx - bw * 0.5, base);
      ctx.lineTo(cx + bw * 0.5, base);
      ctx.stroke();
      heights.forEach((f, j) => {
        const k = ease((lt - j * 0.14) / 0.8);
        const x = cx - bw * 0.42 + j * bw * 0.2;
        const h = f * bh * 0.78 * k;
        const g = ctx.createLinearGradient(0, base - h, 0, base);
        g.addColorStop(0, pal.ice);
        g.addColorStop(1, pal.brand);
        ctx.fillStyle = g;
        ctx.fillRect(x - bwid / 2, base - h, bwid, h);
        tops.push({ x, y: base - h - 7 });
        // A contributor dot on each bar: the team grows with the training.
        if (k > 0.9) {
          ctx.fillStyle = pal.ink;
          ctx.beginPath();
          ctx.arc(x, base - h - 5 - Math.sin(tt * 4 + j) * 1.5, 2.4, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      const tr = ease((lt - 0.9) / 0.6);
      if (tr > 0) {
        ctx.globalAlpha *= tr;
        ctx.strokeStyle = pal.a;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        tops.forEach((p, i) => (i ? ctx.lineTo(p.x, p.y - 6) : ctx.moveTo(p.x, p.y - 6)));
        ctx.stroke();
        const e = tops[tops.length - 1];
        ctx.beginPath();
        ctx.moveTo(e.x - 7, e.y - 4);
        ctx.lineTo(e.x, e.y - 8);
        ctx.lineTo(e.x - 3, e.y);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawImplement = (cx: number, lt: number, tt: number) => {
      const { vc, bh, bw } = band();
      const x0 = cx - bw * 0.5;
      ctx.save();
      // Recording: a live waveform.
      const reveal = ease(lt / 0.9) * bw;
      ctx.fillStyle = pal.a;
      for (let px = 0; px < reveal; px += 4) {
        const amp = bh * 0.13 * (0.25 + 0.75 * Math.abs(Math.sin(px * 0.11 + tt * 5) * Math.cos(px * 0.037 + tt * 1.3)));
        ctx.fillRect(x0 + px, vc - bh * 0.3 - amp / 2, 2, amp);
      }
      // Transcription: text lines type out.
      ctx.fillStyle = pal.ice;
      [0.92, 0.66].forEach((len, i) => {
        const p = ease((lt - 0.5 - i * 0.3) / 0.8);
        ctx.fillRect(x0, vc - bh * 0.05 + i * bh * 0.12, bw * len * p, Math.max(2, bh * 0.035));
      });
      // Annotation: labels snap onto the data.
      const tag = ease((lt - 1.1) / 0.5);
      if (tag > 0) {
        ctx.globalAlpha *= tag;
        ctx.strokeStyle = pal.a;
        ctx.lineWidth = 1.2;
        [0, 1].forEach((i) => {
          const tx = x0 + i * bw * 0.36;
          ctx.beginPath();
          ctx.roundRect(tx, vc + bh * 0.22, bw * 0.3, bh * 0.1, 4);
          ctx.stroke();
          ctx.fillStyle = i ? pal.ice : pal.a;
          ctx.beginPath();
          ctx.arc(tx + bw * 0.06, vc + bh * 0.27, 2.2, 0, Math.PI * 2);
          ctx.fill();
        });
        // Feedback: a turning loop.
        const fx = cx + bw * 0.38;
        const fy = vc + bh * 0.27;
        const fr = bh * 0.07;
        const rot = tt * 2.4;
        ctx.strokeStyle = pal.ink;
        ctx.beginPath();
        ctx.arc(fx, fy, fr, rot, rot + Math.PI * 1.5);
        ctx.stroke();
        const ex = fx + Math.cos(rot + Math.PI * 1.5) * fr;
        const ey = fy + Math.sin(rot + Math.PI * 1.5) * fr;
        ctx.fillStyle = pal.ink;
        ctx.beginPath();
        ctx.arc(ex, ey, 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    };

    const drawNavigate = (cx: number, lt: number, tt: number) => {
      const { vc, bh, bw } = band();
      const gates = [-0.3, 0, 0.3].map((f) => cx + f * bw);
      const k = ease(lt / 0.6);
      ctx.save();
      ctx.globalAlpha *= k;
      ctx.strokeStyle = pal.line;
      ctx.lineWidth = 1.5;
      gates.forEach((gx) => {
        ctx.beginPath();
        ctx.moveTo(gx, vc - bh * 0.4);
        ctx.lineTo(gx, vc + bh * 0.4);
        ctx.stroke();
        ctx.fillStyle = pal.a;
        ctx.fillRect(gx - 4, vc - bh * 0.4 - 2, 8, 3);
      });
      const N = 9;
      const size = Math.max(5, bw * 0.07);
      for (let i = 0; i < N; i++) {
        const u = (tt * 0.32 + i / N) % 1;
        const x = cx - bw * 0.58 + u * bw * 1.16;
        const y = vc + ((i % 3) - 1) * bh * 0.26;
        const err = i % 3 === 1 && i !== 7;
        let c = pal.dim;
        if (x > gates[0]) c = pal.a;
        if (err && x > gates[0] && x <= gates[2]) c = pal.bad;
        if (x > gates[2]) c = pal.ok;
        const fade = Math.min(1, u * 6, (1 - u) * 6);
        const a = ctx.globalAlpha;
        ctx.globalAlpha = a * fade;
        ctx.fillStyle = c;
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
        // Errors are marked between the gates, then pass validated.
        if (c === pal.bad) {
          ctx.strokeStyle = pal.bad;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(x - size, y - size * 1.4);
          ctx.lineTo(x - size * 0.4, y - size * 0.8);
          ctx.moveTo(x - size * 0.4, y - size * 1.4);
          ctx.lineTo(x - size, y - size * 0.8);
          ctx.stroke();
        }
        ctx.globalAlpha = a;
      }
      ctx.restore();
    };

    const drawFinish = (cx: number, lt: number, tt: number) => {
      const { vc, bh, bw } = band();
      const COLS = 4;
      const ROWS = 4;
      const cell = Math.min(bw * 0.2, bh * 0.21);
      const ox = cx - (cell * COLS) / 2 - bw * 0.06;
      const oy = vc - (cell * ROWS) / 2;
      const cols = [pal.a, pal.ice, pal.brand, pal.ok];
      ctx.save();
      let landed = 0;
      for (let i = 0; i < COLS * ROWS; i++) {
        const k = ease((lt - 0.2 - i * 0.06) / 0.9);
        if (k <= 0) continue;
        if (k >= 1) landed++;
        const c = i % COLS;
        const r = Math.floor(i / COLS);
        const gx = ox + c * cell + cell / 2;
        const gy = oy + r * cell + cell / 2;
        // Each element flies in from one of the earlier checkpoints.
        const from = AT[i % 5] * W;
        const sy = vc + (rnd(i + 40) - 0.5) * bh;
        const x = lerp(from, gx, k);
        const y = lerp(sy, gy, k) - Math.sin(k * Math.PI) * bh * 0.35;
        const s = cell * lerp(0.35, 0.72, k);
        ctx.fillStyle = cols[c];
        ctx.fillRect(x - s / 2, y - s / 2, s, s);
      }
      if (landed === COLS * ROWS) {
        const glow = 0.5 + 0.5 * Math.sin(tt * 3);
        ctx.strokeStyle = pal.a;
        ctx.lineWidth = 1.5;
        ctx.shadowColor = pal.a;
        ctx.shadowBlur = 8 + glow * 10;
        ctx.strokeRect(ox - 4, oy - 4, cell * COLS + 8, cell * ROWS + 8);
        ctx.shadowBlur = 0;
        // Complete: a check badge.
        const bx = ox + cell * COLS + 6;
        const by = oy - 6;
        const br = Math.max(7, cell * 0.38);
        ctx.fillStyle = pal.ok;
        ctx.beginPath();
        ctx.arc(bx, by, br, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#04121f";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx - br * 0.45, by);
        ctx.lineTo(bx - br * 0.1, by + br * 0.35);
        ctx.lineTo(bx + br * 0.45, by - br * 0.35);
        ctx.stroke();
      }
      ctx.restore();
    };

    const visuals = [drawScope, drawPrepare, drawRamp, drawImplement, drawNavigate, drawFinish];

    /* -------------------------------------------------------------- frame */
    const draw = (all = false) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const gy = ground();
      const rx = runnerX(t);
      const fade = all ? 1 : 1 - clamp01((t - (LOOP - 0.9)) / 0.7);
      const stage = all ? 5 : stageAt(t);
      setActive(stage);
      ctx.globalAlpha = fade;

      // Track: base line, lane dashes and progress so far.
      ctx.strokeStyle = pal.line;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(W * 0.02, gy);
      ctx.lineTo(W * 0.98, gy);
      ctx.stroke();
      ctx.setLineDash([6, 8]);
      ctx.globalAlpha = fade * 0.5;
      ctx.beginPath();
      ctx.moveTo(W * 0.02, gy + 10);
      ctx.lineTo(W * 0.98, gy + 10);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.globalAlpha = fade;
      const prog = ctx.createLinearGradient(AT[0] * W, 0, rx, 0);
      prog.addColorStop(0, pal.brand);
      prog.addColorStop(1, pal.ice);
      ctx.strokeStyle = prog;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(AT[0] * W, gy);
      ctx.lineTo(Math.min(rx, AT[5] * W), gy);
      ctx.stroke();

      // Checkpoint posts; each one pulses when it is passed.
      AT.forEach((f, i) => {
        const x = f * W;
        const passed = all || t >= reach(i);
        ctx.strokeStyle = passed ? pal.a : pal.line;
        ctx.lineWidth = i === 0 || i === 5 ? 2 : 1.2;
        ctx.beginPath();
        ctx.moveTo(x, gy);
        ctx.lineTo(x, gy - H * 0.2);
        ctx.stroke();
        if (i === 5) {
          // Chequered finish banner.
          const sq = Math.max(4, H * 0.018);
          for (let c = 0; c < 4; c++)
            for (let r = 0; r < 2; r++) {
              ctx.fillStyle = (c + r) % 2 ? (passed ? pal.a : pal.line) : pal.ink;
              ctx.fillRect(x + c * sq, gy - H * 0.2 + r * sq, sq, sq);
            }
        } else {
          ctx.fillStyle = passed ? pal.a : pal.dim;
          ctx.beginPath();
          const my = gy - H * 0.2;
          ctx.moveTo(x, my - 5);
          ctx.lineTo(x + 5, my);
          ctx.lineTo(x, my + 5);
          ctx.lineTo(x - 5, my);
          ctx.closePath();
          ctx.fill();
        }
        if (!all && passed) {
          const k = clamp01((t - reach(i)) / 0.9);
          if (k < 1) {
            ctx.globalAlpha = fade * (1 - k);
            ctx.strokeStyle = pal.ice;
            ctx.beginPath();
            ctx.arc(x, gy, 4 + k * 26, 0, Math.PI * 2);
            ctx.stroke();
            ctx.globalAlpha = fade;
          }
        }
      });

      // Stage visuals: the current stage is bright, earlier ones stay as a dim trail.
      visuals.forEach((fn, i) => {
        const lt = all ? 6 : t - reach(i) + 0.4;
        if (lt <= 0) return;
        ctx.globalAlpha = fade * (all || i === stage ? 1 : 0.4);
        fn(AT[i] * W, lt, t);
      });
      ctx.globalAlpha = fade;

      // Data bits shed behind the runner.
      ctx.fillStyle = pal.ice;
      for (const b of bits) {
        ctx.globalAlpha = fade * Math.max(0, b.life) * 0.8;
        ctx.fillRect(b.x, b.y, 2.5, 2.5);
      }
      ctx.globalAlpha = fade;

      const h = Math.min(H * 0.34, 140);
      const cheer = all ? 1 : ease((t - TFIN - 0.8) / 0.6);
      drawRunner(rx, h, all ? 0 : speedAt(t), cheer);
      ctx.globalAlpha = 1;
    };

    const step = (dt: number) => {
      t += dt;
      if (t > LOOP) {
        t = 0;
        bits = [];
      }
      const sp = speedAt(t);
      phase += dt * 11 * Math.max(sp, 0.0001);
      if (sp > 0.3) {
        const gy = ground();
        const h = Math.min(H * 0.34, 140);
        for (let i = 0; i < 2; i++)
          bits.push({
            x: runnerX(t) - h * 0.1,
            y: gy - h * (0.35 + Math.random() * 0.45),
            vx: -(40 + Math.random() * 60),
            vy: (Math.random() - 0.5) * 14,
            life: 1,
          });
      }
      for (const b of bits) {
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.life -= dt * 1.6;
      }
      bits = bits.filter((b) => b.life > 0);
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      const now = performance.now();
      let acc = Math.min((now - last) / 1000, 0.25);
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
    if (reduce) draw(true);
    else {
      draw();
      loop();
    }

    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        last = performance.now();
        // The race starts from the line the first time it is seen.
        if (visible && !started) {
          started = true;
          t = 0;
          bits = [];
        }
      },
      { threshold: 0.35 },
    );
    io.observe(cv);
    const ro = new ResizeObserver(() => {
      resize();
      draw(reduce);
    });
    ro.observe(box);
    const mo = new MutationObserver(() => {
      pal = readPalette();
      draw(reduce);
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
    <figure className="sprint-card card">
      <div ref={wrap} className="sprint-wrap">
        <canvas
          ref={canvas}
          className="sprint-canvas"
          role="img"
          aria-label="Animation: a digital athlete runs the SPRINT framework, at the start the project requirements and objectives appear; at checkpoint 1 contributors and teams assemble; at checkpoint 2 training and team expansion; at checkpoint 3 recording, transcription, annotation and feedback signals; at checkpoint 4 data passes quality gates where errors are identified and validated; at the finish the data elements come together as a structured dataset"
        />
      </div>
      <ol ref={list} className="sprint-stages">
        {sprintCheckpoints.map((c, i) => (
          <li key={c.marker} style={{ ["--at" as string]: `${AT[i] * 100}%` } as React.CSSProperties}>
            <span className="sprint-marker">{c.marker} —</span>
            <span className="sprint-name">{c.name}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
