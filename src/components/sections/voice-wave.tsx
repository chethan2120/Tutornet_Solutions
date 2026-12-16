"use client";

import { useEffect, useRef, useState } from "react";
import { greetings } from "@/content/greetings";

/**
 * A voice wave written in letters. Each bar is a column of characters from one Indian script;
 * a "speaker" travels across it, the wave swells around them, their greeting opens in the
 * middle and the whole wave changes into their script. Pointer or touch moves the speaker, and
 * the language names below are buttons that call one up.
 */

const HOLD = 2800; // ms each language speaks for on its own
const FRONT = 1.5; // px per ms: how fast a new script spreads along the wave
const REST = 1600; // ms after the pointer leaves before the wave carries on by itself
const PINNED = 9000; // ms a language picked with a button stays up
const FONT = `"Nirmala UI", "Noto Sans", "Kohinoor Devanagari", "Noto Sans Devanagari", system-ui, sans-serif`;

const letters = greetings.map((g) => g.letters.split(" "));
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

export function VoiceWave() {
  const stage = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const glow = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLDivElement>(null);
  const pick = useRef<(i: number) => void>(() => {});
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = stage.current;
    const cv = canvas.current;
    const wd = word.current;
    const gl = glow.current;
    const ctx = cv?.getContext("2d");
    if (!el || !cv || !wd || !gl || !ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let cell = 18;
    let cols = 0;
    let dpr = 1;
    let atlas: HTMLCanvasElement | null = null;
    const drawn = new Set<number>();
    let script = new Uint8Array(0); // which language each column is written in right now

    let lang = 0;
    let head = 0; // where the speaker is, px
    let target = 0;
    let gap = 0; // half the width kept open for the greeting
    let changedAt = 0;
    let nextAt = 0;
    let born = 0;
    let raf = 0;
    let last = 0;
    let onScreen = true;

    /** The languages share the container width evenly, in step with the names below. */
    const zone = (i: number) => {
      const inner = Math.min(1240, w - 2 * clamp(w * 0.04, 16, 48));
      const x = (w - inner) / 2 + (inner * (i + 0.5)) / greetings.length;
      const room = wd.offsetWidth / 2 + 12;
      return clamp(x, Math.min(room, w / 2), Math.max(w - room, w / 2));
    };

    // Every letter is drawn once into a sheet and stamped from there, which keeps each frame cheap.
    // A script joins the sheet the first time it is spoken, so opening the page only draws one.
    const buildAtlas = () => {
      const size = Math.ceil(cell * dpr);
      atlas = document.createElement("canvas");
      atlas.width = size * letters[0].length;
      atlas.height = size * letters.length;
      drawn.clear();
      addScript(lang);
    };
    const addScript = (row: number) => {
      const g = atlas?.getContext("2d");
      if (!atlas || !g || drawn.has(row)) return;
      drawn.add(row);
      const size = atlas.height / letters.length;
      g.fillStyle = "#ffffff";
      g.font = `600 ${Math.round(size * 0.74)}px ${FONT}`;
      g.textAlign = "center";
      g.textBaseline = "middle";
      letters[row].forEach((ch, i) => g.fillText(ch, (i + 0.5) * size, (row + 0.54) * size, size));
    };

    const draw = (now: number) => {
      if (!atlas) return;
      ctx.clearRect(0, 0, cv.width, cv.height);
      const t = reduce ? 4 : now / 1000;
      const size = atlas.height / letters.length;
      const n = letters[0].length;
      const half = Math.floor((h / cell - 1) / 2);
      const spread = clamp(w * 0.17, 110, 270);
      const reach = reduce ? Infinity : (now - changedAt) * FRONT;
      const voice = 0.72 + 0.28 * Math.sin(t * 5.1) * Math.sin(t * 2.3);
      for (let c = 0; c < cols; c++) {
        const x = (c + 0.5) * cell + (w - cols * cell) / 2;
        const d = Math.abs(x - head);
        if (d < reach) script[c] = lang;
        const open = clamp((d - gap) / (cell * 2.5), 0, 1);
        if (!open) continue;
        // Three drifting sines give the uneven, syllable-like outline of speech.
        const s = Math.abs(Math.sin(x * 0.019 + t * 0.9) * 0.5 + Math.sin(x * 0.047 - t * 1.5) * 0.3 + Math.sin(x * 0.13 + t * 2.6) * 0.2);
        const near = Math.exp(-(((d - gap) / spread) ** 2));
        const rise = reduce ? 1 : 1 - (1 - clamp((now - born - x * 0.45) / 900, 0, 1)) ** 4;
        const amp = (0.08 + 0.5 * s + near * (0.22 + 0.7 * s) * voice) * open * rise;
        const bars = Math.round(clamp(amp, 0, 1) * half);
        const tick = near > 0.35 && !reduce ? Math.floor(t * 4 + c * 0.37) : 0;
        for (let r = -bars; r <= bars; r++) {
          const k = (((c * 7 + r * 4 + tick) % n) + n) % n;
          ctx.globalAlpha = (0.36 + 0.64 * near) * (1 - (Math.abs(r) / (bars + 1)) * 0.62);
          ctx.drawImage(atlas, k * size, script[c] * size, size, size, Math.round((x - cell / 2) * dpr), Math.round((h / 2 + (r - 0.5) * cell) * dpr), size, size);
        }
      }
      ctx.globalAlpha = 1;
      wd.style.transform = `translate3d(${head}px, 0, 0) translateX(-50%)`;
      gl.style.transform = `translate3d(${head}px, 0, 0)`;
    };

    const speak = (i: number, now: number) => {
      if (i === lang) return;
      lang = i;
      addScript(i);
      changedAt = now;
      setActive(i);
    };

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(64, now - last);
      last = now;
      if (now > nextAt) {
        speak((lang + 1) % greetings.length, now);
        nextAt = now + HOLD;
        target = NaN; // settle on the new language's own place once its greeting has been measured
      }
      const goal = Number.isNaN(target) ? zone(lang) : target;
      head += (goal - head) * (1 - Math.exp(-dt / 170));
      // Open quickly for a longer greeting, so letters never sit on top of it; close gently.
      const room = wd.offsetWidth / 2 + cell * 0.4;
      gap += (room - gap) * (1 - Math.exp(-dt / (room > gap ? 35 : 140)));
      draw(now);
    };

    const still = () => {
      head = zone(lang);
      gap = wd.offsetWidth / 2 + cell * 0.4;
      draw(0);
    };

    const start = () => {
      if (raf || reduce || !onScreen || document.hidden) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const resize = () => {
      w = el.clientWidth;
      h = cv.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cell = w < 700 ? 14 : 16;
      cols = Math.ceil(w / cell);
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      script = new Uint8Array(cols).fill(lang);
      buildAtlas();
      if (reduce) still();
      else if (!raf) draw(performance.now());
    };

    const onMove = (e: PointerEvent) => {
      if ((e.target as Element).closest("button")) return;
      const x = e.clientX - el.getBoundingClientRect().left;
      const now = performance.now();
      const room = Math.min(wd.offsetWidth / 2 + 8, w / 2);
      const i = clamp(Math.floor((x / w) * greetings.length), 0, greetings.length - 1);
      speak(i, now);
      target = clamp(x, room, w - room);
      nextAt = now + REST + HOLD;
      if (reduce) requestAnimationFrame(still);
    };
    const onLeave = () => {
      nextAt = Math.min(nextAt, performance.now() + REST);
    };
    pick.current = (i) => {
      const now = performance.now();
      speak(i, now);
      target = NaN;
      nextAt = now + PINNED;
      if (reduce) requestAnimationFrame(still);
    };

    // On a first visit the wave rises once the intro lifts, not behind it.
    const begin = () => {
      const now = performance.now();
      born = now;
      changedAt = now;
      nextAt = now + HOLD + 900;
      start();
    };

    resize();
    head = zone(0);
    target = NaN;
    gap = wd.offsetWidth / 2 + cell * 0.4;
    if (reduce) still();
    const intro = document.documentElement.classList.contains("intro");
    if (intro) window.addEventListener("intro:done", begin, { once: true });
    else begin();

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (!onScreen) stop();
      else if (born) start();
    });
    io.observe(el);
    const onVisible = () => (document.hidden ? stop() : born && start());
    document.addEventListener("visibilitychange", onVisible);
    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerdown", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    return () => {
      stop();
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("intro:done", begin);
      document.removeEventListener("visibilitychange", onVisible);
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerdown", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  const g = greetings[active];
  return (
    <div ref={stage} className="voice">
      <div ref={glow} className="voice-glow" aria-hidden="true" />
      <div className="voice-stage" aria-hidden="true">
        <canvas ref={canvas} />
        <div ref={word} className="voice-word">
          <span key={g.code} lang={g.code}>
            {g.text}
          </span>
        </div>
      </div>
      <p className="voice-now" aria-hidden="true">
        {g.lang}
      </p>
      <div className="voice-langs container" role="group" aria-label="Show a greeting in">
        {greetings.map((x, i) => (
          <button key={x.code} type="button" aria-pressed={i === active} onClick={() => pick.current(i)}>
            {x.lang}
          </button>
        ))}
      </div>
    </div>
  );
}
