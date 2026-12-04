"use client";

import { useEffect, useRef } from "react";
import { CITIES, HUB, LAND, type LL } from "@/components/particles/particle-world";

/**
 * A particle Earth. Dots scattered in space gather onto the continents when the
 * globe scrolls into view, then it turns slowly with India facing forward. Arcs
 * travel out from the Indore hub to client cities. Drag to spin it.
 */

type Dot = { lat: number; lon: number; land: boolean; sx: number; sy: number; sz: number; delay: number; size: number };

const DEG = Math.PI / 180;
const TILT = 20 * DEG; // look slightly down onto the northern hemisphere
const START_YAW = -HUB[0] * DEG; // India faces the viewer

/** Equirectangular land mask from the shared coastline outlines. */
function landMask(w: number, h: number) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const g = c.getContext("2d", { willReadFrequently: true });
  if (!g) return null;
  const p = new Path2D();
  LAND.forEach((poly) => {
    poly.forEach(([lon, lat], i) => {
      const x = ((lon + 180) / 360) * w;
      const y = ((90 - lat) / 180) * h;
      if (i) p.lineTo(x, y);
      else p.moveTo(x, y);
    });
    p.closePath();
  });
  g.fillStyle = "#fff";
  g.fill(p, "evenodd");
  const data = g.getImageData(0, 0, w, h).data;
  return (lat: number, lon: number) => {
    const x = Math.min(w - 1, Math.max(0, Math.floor(((lon / DEG + 180) / 360) * w)));
    const y = Math.min(h - 1, Math.max(0, Math.floor(((90 - lat / DEG) / 180) * h)));
    return data[(y * w + x) * 4 + 3] > 100;
  };
}

function buildDots(count: number): Dot[] {
  const isLand = landMask(720, 360);
  const dots: Dot[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const lat = Math.asin(y);
    const lon = (((golden * i) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2) - Math.PI;
    const land = isLand ? isLand(lat, lon) : false;
    // Keep every land dot and a sparse sprinkle of ocean so the sphere still reads.
    if (!land && i % 11 !== 0) continue;
    // Start somewhere out in space, in a loose shell around the globe.
    const u = Math.random() * Math.PI * 2;
    const v = Math.acos(2 * Math.random() - 1);
    const r = 1.5 + Math.random() * 2.2;
    dots.push({
      lat,
      lon,
      land,
      sx: Math.sin(v) * Math.cos(u) * r,
      sy: Math.cos(v) * r,
      sz: Math.sin(v) * Math.sin(u) * r,
      delay: Math.random() * 0.45,
      size: land ? 0.9 + Math.random() * 0.9 : 0.8,
    });
  }
  return dots;
}

/** Unit vector for a lat/lon, turned by yaw (around y) then tilted (around x). */
function orient(lat: number, lon: number, yaw: number, pitch: number) {
  const cl = Math.cos(lat);
  const x = cl * Math.sin(lon + yaw);
  const y0 = Math.sin(lat);
  const z0 = cl * Math.cos(lon + yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  return { x, y: y0 * cp - z0 * sp, z: y0 * sp + z0 * cp };
}

function slerp(a: LL, b: LL, t: number) {
  const va = orient(a[1] * DEG, a[0] * DEG, 0, 0);
  const vb = orient(b[1] * DEG, b[0] * DEG, 0, 0);
  const dot = Math.min(1, Math.max(-1, va.x * vb.x + va.y * vb.y + va.z * vb.z));
  const om = Math.acos(dot);
  const s = Math.sin(om) || 1;
  const k1 = Math.sin((1 - t) * om) / s;
  const k2 = Math.sin(t * om) / s;
  const x = va.x * k1 + vb.x * k2;
  const y = va.y * k1 + vb.y * k2;
  const z = va.z * k1 + vb.z * k2;
  return { lat: Math.asin(y), lon: Math.atan2(x, z), om };
}

export function HeroGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const box = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !box || !ctx) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 760;
    const dots = buildDots(small ? 14000 : 24000);
    const routes = CITIES.map((c, i) => ({ to: c, phase: (i * 0.37) % 1, speed: 0.16 + (i % 4) * 0.03 }));

    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    let running = false;
    let last = 0;
    let time = 0;
    let assemble = reduce ? 1 : 0; // 0 = scattered, 1 = globe
    let assembling = false;
    let yaw = START_YAW;
    let spin = reduce ? 0 : 0.06; // radians per second
    let drag: { x: number; yaw: number; t: number } | null = null;
    let tiltX = 0;
    let tiltTarget = 0;

    let light = false;
    let accent = "50,156,248";
    let ice = "157,209,255";
    const rgb = (hex: string, fallback: string) => {
      const m = hex.trim().match(/^#?([0-9a-f]{6})$/i);
      if (!m) return fallback;
      const n = parseInt(m[1], 16);
      return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
    };
    const readTheme = () => {
      const s = getComputedStyle(document.documentElement);
      light = document.documentElement.dataset.theme === "light";
      accent = rgb(s.getPropertyValue("--accent"), accent);
      ice = rgb(s.getPropertyValue("--ice"), ice);
    };
    readTheme();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = box.clientWidth;
      h = box.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ease = (t: number) => 1 - Math.pow(1 - t, 3);

    const draw = () => {
      if (w < 2 || h < 2) return;
      ctx.clearRect(0, 0, w, h);
      const R = Math.min(w, h) * 0.42;
      const cx = w / 2;
      const cy = h / 2;
      const pitch = TILT + tiltX;
      const glow = ease(Math.min(1, Math.max(0, (assemble - 0.35) / 0.65)));

      // Atmosphere and a faint body so the globe reads as a solid sphere.
      ctx.globalCompositeOperation = "source-over";
      const halo = ctx.createRadialGradient(cx, cy, R * 0.9, cx, cy, R * 1.28);
      halo.addColorStop(0, `rgba(${accent},${0.22 * glow})`);
      halo.addColorStop(0.35, `rgba(${accent},${0.08 * glow})`);
      halo.addColorStop(1, `rgba(${accent},0)`);
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.3, 0, Math.PI * 2);
      ctx.fill();
      const body = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
      body.addColorStop(0, light ? `rgba(${accent},${0.1 * glow})` : `rgba(${accent},${0.16 * glow})`);
      body.addColorStop(1, light ? `rgba(255,255,255,${0.35 * glow})` : `rgba(2,10,31,${0.55 * glow})`);
      ctx.fillStyle = body;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = `rgba(${ice},${0.35 * glow})`;
      ctx.lineWidth = 1;
      ctx.stroke();

      if (!light) ctx.globalCompositeOperation = "lighter";

      // Dots: back hemisphere first, faint, then the front.
      for (let pass = 0; pass < 2; pass++) {
        for (const d of dots) {
          const p = orient(d.lat, d.lon, yaw, pitch);
          const front = p.z >= 0;
          if ((pass === 0) === front) continue;
          const local = Math.min(1, Math.max(0, (assemble - d.delay) / 0.55));
          const e = ease(local);
          const x = d.sx + (p.x - d.sx) * e;
          const y = d.sy + (p.y - d.sy) * e;
          const z = d.sz + (p.z - d.sz) * e;
          const persp = 3.2 / (3.2 - z * 0.6);
          const sx = cx + x * R * persp;
          const sy = cy - y * R * persp;
          let a: number;
          if (!front) a = d.land ? 0.08 : 0.04;
          else if (d.land) {
            // Lit from the upper left; fades toward the limb.
            const lit = Math.max(0, -p.x * 0.45 + p.y * 0.4 + p.z * 0.8);
            a = 0.25 + Math.min(1, lit) * 0.75;
          } else a = 0.12 + p.z * 0.1;
          a *= 0.35 + 0.65 * e;
          const col = front && d.land && p.z > 0.55 ? ice : accent;
          ctx.fillStyle = `rgba(${col},${a})`;
          const s = d.size * (front ? 1 + p.z * 0.5 : 0.8) * (light ? 1.1 : 1);
          ctx.fillRect(sx - s / 2, sy - s / 2, s, s);
        }
      }

      if (glow > 0.01) {
        // Routes out of India: an arc lifts off the surface and a spark rides it.
        const hub = orient(HUB[1] * DEG, HUB[0] * DEG, yaw, pitch);
        ctx.lineCap = "round";
        for (const r of routes) {
          const t = (time * r.speed + r.phase) % 1;
          const grow = Math.min(1, t / 0.55);
          const fade = t < 0.75 ? 1 : 1 - (t - 0.75) / 0.25;
          const steps = 48;
          let prev: { x: number; y: number; vis: boolean } | null = null;
          let om = 1;
          for (let k = 0; k <= steps; k++) {
            const f = (k / steps) * grow;
            const g = slerp(HUB, r.to, f);
            om = g.om;
            const lift = 1 + Math.sin(f * Math.PI) * (0.08 + om * 0.12);
            const p = orient(g.lat, g.lon, yaw, pitch);
            const px = cx + p.x * R * lift;
            const py = cy - p.y * R * lift;
            const vis = p.z > 0 || Math.hypot(p.x * lift, p.y * lift) > 1;
            if (prev && prev.vis && vis) {
              const head = k / steps;
              ctx.strokeStyle = `rgba(${ice},${(0.15 + head * 0.6) * fade * glow})`;
              ctx.lineWidth = 1.1;
              ctx.beginPath();
              ctx.moveTo(prev.x, prev.y);
              ctx.lineTo(px, py);
              ctx.stroke();
            }
            prev = { x: px, y: py, vis };
            if (k === steps && vis && grow < 1) {
              ctx.fillStyle = `rgba(${ice},${0.95 * glow})`;
              ctx.beginPath();
              ctx.arc(px, py, 2.2, 0, Math.PI * 2);
              ctx.fill();
            }
          }
          // Landing ping at the destination.
          if (grow >= 1 && fade > 0) {
            const p = orient(r.to[1] * DEG, r.to[0] * DEG, yaw, pitch);
            if (p.z > 0) {
              const k = (t - 0.55) / 0.45;
              ctx.strokeStyle = `rgba(${ice},${(1 - k) * 0.8 * glow})`;
              ctx.beginPath();
              ctx.arc(cx + p.x * R, cy - p.y * R, 2 + k * 9, 0, Math.PI * 2);
              ctx.stroke();
            }
          }
        }

        // The hub itself: a bright dot with a pulsing ring.
        if (hub.z > 0) {
          const hx = cx + hub.x * R;
          const hy = cy - hub.y * R;
          const pulse = (time * 0.8) % 1;
          ctx.fillStyle = `rgba(${ice},${glow})`;
          ctx.beginPath();
          ctx.arc(hx, hy, 3.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = `rgba(${ice},${(1 - pulse) * 0.9 * glow})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(hx, hy, 4 + pulse * 16, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0;
      last = now;
      time += dt;
      if (assembling && assemble < 1) assemble = Math.min(1, assemble + dt / 2.6);
      if (!drag) {
        yaw += spin * dt;
        // Ease back to the cruising speed after a fling.
        spin += ((reduce ? 0 : 0.06) - spin) * Math.min(1, dt * 1.5);
      }
      tiltX += (tiltTarget - tiltX) * Math.min(1, dt * 3);
      draw();
      if (visible && !reduce) raf = requestAnimationFrame(loop);
      else running = false;
    };

    const start = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(loop);
    };

    const begin = () => {
      assembling = true;
      start();
    };

    resize();
    draw();

    // Assemble once the globe is well into view (and the preloader, if any, is gone).
    let gated = document.documentElement.classList.contains("intro");
    let seen = false;
    const onIntro = () => {
      gated = false;
      if (seen) begin();
    };
    window.addEventListener("intro:done", onIntro);

    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible && entry.intersectionRatio > 0.3) {
          seen = true;
          if (!gated) begin();
        }
        if (visible) start();
      },
      { threshold: [0, 0.3] },
    );
    io.observe(box);

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(box);

    const mo = new MutationObserver(() => {
      readTheme();
      draw();
    });
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    const onDown = (e: PointerEvent) => {
      if (reduce) return;
      drag = { x: e.clientX, yaw, t: performance.now() };
      canvas.setPointerCapture(e.pointerId);
      canvas.classList.add("is-dragging");
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      tiltTarget = reduce ? 0 : ((e.clientY - r.top) / r.height - 0.5) * 0.25;
      if (!drag) return;
      const next = drag.yaw + ((e.clientX - drag.x) / r.width) * Math.PI * 1.4;
      const now = performance.now();
      const dt = Math.max(16, now - drag.t) / 1000;
      spin = Math.max(-4, Math.min(4, (next - yaw) / dt));
      yaw = next;
      drag = { x: e.clientX, yaw, t: now };
      start();
    };
    const onUp = () => {
      drag = null;
      canvas.classList.remove("is-dragging");
    };
    const onLeave = () => (tiltTarget = 0);
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      mo.disconnect();
      window.removeEventListener("intro:done", onIntro);
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="globe-canvas" aria-hidden="true" />;
}
