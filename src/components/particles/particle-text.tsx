"use client";

import { useEffect, useRef } from "react";

// [spark, moving, light tone, deep tone]
const DARK = ["#5ab8ff", "#ffffff", "#9dd1ff", "#329cf8"];
const LIGHT = ["#1f86e8", "#061428", "#3ea2fa", "#0a5fb8"];

type P = { x: number; y: number; hx: number; hy: number; vx: number; vy: number; c: number };

/** Interactive 2D particle typography: dots form the text and scatter away from the cursor. */
export function ParticleText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let parts: P[] = [];
    let w = 0;
    let h = 0;
    let raf = 0;
    let visible = false;
    const mouse = { x: -9999, y: -9999 };
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const build = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.min(Math.floor(rect.width), 2400);
      h = Math.min(Math.floor(rect.height), 600);
      if (w < 4 || h < 4) return;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const o = off.getContext("2d", { willReadFrequently: true });
      if (!o) return;
      let size = h * 0.78;
      o.font = `700 ${size}px ui-monospace, "Geist Mono", monospace`;
      while (o.measureText(text).width > w * 0.96 && size > 10) {
        size -= 2;
        o.font = `700 ${size}px ui-monospace, "Geist Mono", monospace`;
      }
      o.fillStyle = "#fff";
      o.textAlign = "center";
      o.textBaseline = "middle";
      o.fillText(text, w / 2, h / 2);
      const data = o.getImageData(0, 0, w, h).data;
      const gap = w < 600 ? 3 : 4;
      const prev = parts;
      parts = [];
      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          if (data[(Math.floor(y) * Math.floor(w) + Math.floor(x)) * 4 + 3] > 140) {
            const old = prev[parts.length];
            parts.push({
              x: old ? old.x : Math.random() * w,
              y: old ? old.y : Math.random() * h,
              hx: x,
              hy: y,
              vx: 0,
              vy: 0,
              c: Math.random(),
            });
          }
        }
      }
      if (reduce) parts.forEach((p) => ((p.x = p.hx), (p.y = p.hy)));
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      const pal = document.documentElement.getAttribute("data-theme") === "light" ? LIGHT : DARK;
      for (const p of parts) {
        if (!reduce) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < 9000) {
            const f = (9000 - d2) / 9000;
            const d = Math.sqrt(d2) || 1;
            p.vx += (dx / d) * f * 4.2;
            p.vy += (dy / d) * f * 4.2;
          }
          p.vx += (p.hx - p.x) * 0.06;
          p.vy += (p.hy - p.y) * 0.06;
          p.vx *= 0.82;
          p.vy *= 0.82;
          p.x += p.vx;
          p.y += p.vy;
        }
        const speed = Math.min(Math.abs(p.vx) + Math.abs(p.vy), 8) / 8;
        ctx.fillStyle = p.c > 0.97 ? pal[0] : speed > 0.15 ? pal[1] : p.c > 0.45 ? pal[2] : pal[3];
        ctx.fillRect(p.x, p.y, 2.4, 2.4);
      }
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (visible) draw();
    };

    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);
    const ro = new ResizeObserver(() => build());
    ro.observe(canvas);
    build();
    loop();
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
    };
  }, [text]);

  return <canvas ref={ref} className={className} style={{ display: "block", width: "100%" }} role="img" aria-label={text} />;
}
