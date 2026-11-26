"use client";

import { useEffect, useRef } from "react";

type Point = { lat: number; lon: number };

function project(
  lat: number,
  lon: number,
  rot: number,
  cx: number,
  cy: number,
  radius: number,
) {
  const x = Math.cos(lat) * Math.sin(lon + rot);
  const y = Math.sin(lat);
  const z = Math.cos(lat) * Math.cos(lon + rot);
  return { sx: cx + x * radius, sy: cy - y * radius, z };
}

export function HeroGlobe() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    const context = canvas?.getContext("2d");
    if (!canvas || !parent || !context) return;

    const dots: Point[] = [];
    for (let lat = -76; lat <= 76; lat += 6) {
      const radians = (lat * Math.PI) / 180;
      const count = Math.max(10, Math.round(42 * Math.cos(radians)));
      for (let index = 0; index < count; index += 1) {
        dots.push({ lat: radians, lon: (index / count) * Math.PI * 2 });
      }
    }

    const arcs: [Point, Point][] = [
      [
        { lat: 0.4, lon: 1.3 },
        { lat: 0.7, lon: 2.5 },
      ],
      [
        { lat: 0.35, lon: 1.35 },
        { lat: -0.35, lon: 2.2 },
      ],
      [
        { lat: 0.55, lon: 4.4 },
        { lat: 0.15, lon: 2.8 },
      ],
    ];

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rotation = 0.8;
    let frame = 0;
    let stopped = false;
    let visible = true;
    let queued = false;
    let color = "#329cf8";
    let dim = "#045cb4";

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      color = styles.getPropertyValue("--globe").trim() || color;
      dim = styles.getPropertyValue("--globe-dim").trim() || dim;
    };
    readColors();

    const draw = () => {
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      if (width < 2 || height < 2) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelWidth = Math.floor(width * dpr);
      const pixelHeight = Math.floor(height * dpr);
      if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
        canvas.width = pixelWidth;
        canvas.height = pixelHeight;
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      const radius = Math.min(width, height) * 0.4;
      const cx = width * 0.58;
      const cy = height * 0.46;
      if (!reduce) rotation += 0.0024;

      context.beginPath();
      context.strokeStyle = dim;
      context.globalAlpha = 0.45;
      context.lineWidth = 1;
      context.arc(cx, cy, radius, 0, Math.PI * 2);
      context.stroke();

      for (const dot of dots) {
        const point = project(dot.lat, dot.lon, rotation, cx, cy, radius);
        if (point.z < -0.02) continue;
        context.beginPath();
        context.fillStyle = point.z > 0.72 ? color : dim;
        context.globalAlpha = 0.18 + point.z * 0.82;
        context.arc(point.sx, point.sy, 0.9 + point.z * 1.5, 0, Math.PI * 2);
        context.fill();
      }

      context.lineWidth = 1.2;
      context.strokeStyle = color;
      context.lineCap = "round";
      for (const [start, end] of arcs) {
        context.beginPath();
        let drawing = false;
        for (let step = 0; step <= 42; step += 1) {
          const progress = step / 42;
          const point = project(
            start.lat + (end.lat - start.lat) * progress,
            start.lon + (end.lon - start.lon) * progress,
            rotation,
            cx,
            cy,
            radius * 1.01,
          );
          if (point.z < 0.08) {
            drawing = false;
            continue;
          }
          if (!drawing) {
            context.moveTo(point.sx, point.sy);
            drawing = true;
          } else {
            context.lineTo(point.sx, point.sy);
          }
        }
        context.globalAlpha = 0.75;
        context.stroke();
      }
      context.globalAlpha = 1;
    };

    const loop = () => {
      if (stopped) return;
      draw();
      if (!reduce && visible) {
        queued = true;
        frame = window.requestAnimationFrame(loop);
      } else {
        queued = false;
      }
    };

    const start = () => {
      if (queued || stopped) return;
      queued = true;
      frame = window.requestAnimationFrame(loop);
    };

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) start();
    });
    observer.observe(parent);

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (reduce || !visible) draw();
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    const onResize = () => {
      if (reduce || !visible) draw();
    };
    window.addEventListener("resize", onResize);
    start();

    return () => {
      stopped = true;
      window.cancelAnimationFrame(frame);
      observer.disconnect();
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="globe" aria-hidden="true" />;
}
