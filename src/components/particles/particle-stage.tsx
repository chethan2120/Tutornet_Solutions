"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import type { ParticleEngine } from "./engine";
import type { ShapeName } from "./shapes";
import { getTheme } from "@/components/theme-toggle";

/**
 * One fixed WebGL particle field behind every page. Any element with
 * data-shape="orb" (plus optional data-shape-x / data-shape-scale) morphs the
 * field into that form while it sits in the middle of the viewport.
 */
export function ParticleStage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const engineRef = useRef<ParticleEngine | null>(null);
  const pathname = usePathname();
  const pickRef = useRef<() => void>(() => {});

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const test = document.createElement("canvas");
    if (!test.getContext("webgl2") && !test.getContext("webgl")) return;

    let disposed = false;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = window.innerWidth < 760;
    let lastY = window.scrollY;
    let lastShape: ShapeName = "dust";
    // On a first visit, hold the scatter until the preloader lifts so the assembly is seen.
    let gated = document.documentElement.classList.contains("intro");
    const onIntroDone = () => {
      gated = false;
      pick();
    };

    const pick = () => {
      const engine = engineRef.current;
      if (!engine || gated) return;
      // The wordmark wins as soon as enough of its reserved space is on screen,
      // and stays pinned to that space while the page scrolls.
      const mark = document.querySelector<HTMLElement>('[data-shape="logo"]');
      if (mark) {
        const r = mark.getBoundingClientRect();
        const shown = (Math.min(r.bottom, window.innerHeight) - Math.max(r.top, 0)) / r.height;
        // Keep the anchor following its box while any of it is on screen, so a dissolving
        // wordmark slides away with the footer instead of hanging over the content above.
        if (shown > 0) engine.setTextAnchor(r);
        if (shown > 0.45) {
          engine.setShape("logo");
          return;
        }
      }
      const mid = window.innerHeight * 0.5;
      let best: HTMLElement | null = null;
      let bestDist = Infinity;
      document.querySelectorAll<HTMLElement>('[data-shape]:not([data-shape="logo"])').forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < 0 || r.top > window.innerHeight) return;
        const d = r.top <= mid && r.bottom >= mid ? 0 : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
        if (d < bestDist) {
          bestDist = d;
          best = el;
        }
      });
      const el = best as HTMLElement | null;
      if (el) lastShape = el.dataset.shape as ShapeName;
      // With no shaped section in view (e.g. scrolling back up from the footer through plain
      // sections), still leave the wordmark: fall back to the last section shape seen.
      engine.setShape(lastShape, {
        x: Number(el?.dataset.shapeX ?? 0),
        y: Number(el?.dataset.shapeY ?? 0),
        scale: Number(el?.dataset.shapeScale ?? 1),
      });
    };
    pickRef.current = pick;

    const onScroll = () => {
      const y = window.scrollY;
      engineRef.current?.kick(y - lastY);
      lastY = y;
      pick();
    };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      engineRef.current?.setPointer((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1, true);
    };
    const onLeave = () => engineRef.current?.setPointer(0, 0, false);
    const onDown = (e: PointerEvent) => {
      const el = e.target as HTMLElement | null;
      if (el?.closest("a, button, input, textarea, select, canvas")) return;
      engineRef.current?.shock(1.1);
    };
    const onShock = () => engineRef.current?.shock(0.8);
    const onResize = () => {
      engineRef.current?.resize();
      pick();
    };

    import("./engine").then(({ ParticleEngine }) => {
      if (disposed) return;
      const engine = new ParticleEngine(canvas, { count: small ? 9000 : 16000, reduce });
      engineRef.current = engine;
      engine.setTheme(getTheme());
      pick();
      engine.start();
      canvas.dataset.ready = "true";
      window.dispatchEvent(new Event("particles:ready"));
    });

    const themeObserver = new MutationObserver(() => engineRef.current?.setTheme(getTheme()));
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("particles:shock", onShock);
    window.addEventListener("intro:done", onIntroDone);
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", onResize);
    return () => {
      disposed = true;
      themeObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("particles:shock", onShock);
      window.removeEventListener("intro:done", onIntroDone);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", onResize);
      engineRef.current?.destroy();
      engineRef.current = null;
    };
  }, []);

  useEffect(() => {
    // New route: wait a frame for the new DOM, then pick its shape.
    const id = requestAnimationFrame(() => pickRef.current());
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <canvas ref={canvasRef} className="particle-stage" aria-hidden="true" />;
}
