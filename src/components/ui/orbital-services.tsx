"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export type OrbitItem = {
  id: string;
  title: string;
  body: string;
  /** Short decorative mark shown inside the node. */
  glyph: string;
  /** ids of services that are often used together with this one. */
  related: string[];
};

/**
 * Radial orbital services (ported from 21st.dev "Radial Orbital Timeline" by Jatin Yadav).
 * Services orbit a central hub on an ellipse that fills wide screens; nodes at the front of the orbit are brighter and larger.
 * Picking one stops the orbit, glides it along the arc to the top, opens its card and pulses
 * the services it is often paired with. Clicking the empty stage (or Escape) resumes the orbit.
 * Rotation runs on the GSAP ticker and writes transforms directly (no React re-render per frame).
 */
export function OrbitalServices({ items, hub, hubSub, label, greetings = [] }: { items: OrbitItem[]; hub: string; hubSub?: string; label: string; greetings?: string[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const nodes = useRef<(HTMLLIElement | null)[]>([]);
  const state = useRef({ angle: 0, radius: 240, radiusX: 240, spread: 0 });
  const activeRef = useRef<number | null>(null);
  const paused = useRef(false);
  const inView = useRef(false);
  const wordAngle = useRef(0);
  const [active, setActive] = useState<number | null>(null);
  const words = useRef<(HTMLSpanElement | null)[]>([]);
  const [radius, setRadius] = useState({ x: 240, y: 240 });
  const n = items.length;

  // Position every node on the ring from the current angle, radius and spread.
  const place = () => {
    const { angle, radius: r, radiusX: rx, spread } = state.current;
    const labels: [number, number][] = [];
    for (let i = 0; i < n; i++) {
      const el = nodes.current[i];
      if (!el) continue;
      const a = (((i / n) * 360 + angle) % 360) * (Math.PI / 180);
      const x = rx * spread * Math.cos(a);
      const y = r * spread * Math.sin(a);
      labels.push([x, y + 54]);
      const depth = (1 + Math.sin(a)) / 2; // 0 = back (top), 1 = front (bottom)
      const isActive = activeRef.current === i;
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      el.style.zIndex = isActive ? "300" : String(Math.round(100 + 50 * depth));
      el.style.setProperty("--depth", isActive ? "1" : depth.toFixed(3));
    }
    // Greetings drift the other way on a wider ring.
    words.current.forEach((el, i) => {
      if (!el) return;
      const a = ((i / words.current.length) * 360 - wordAngle.current) * (Math.PI / 180);
      const x = (rx + 120) * Math.cos(a);
      const y = (r + 100) * Math.sin(a);
      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      // Fade out along the bottom, where the hint text sits, and whenever a service label is close.
      const gap = Math.min(...labels.map(([lx, ly]) => Math.max(Math.abs(x - lx) - 150, Math.abs(y - ly) - 38)));
      const fade = Math.min(1, Math.max(0, (0.9 - Math.sin(a)) / 0.25), Math.max(0, gap / 24));
      el.style.opacity = (0.45 * fade).toFixed(2);
    });
  };

  const close = () => {
    activeRef.current = null;
    setActive(null);
  };

  useEffect(() => {
    const el = stage.current;
    const orbit = state.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ro = new ResizeObserver(() => {
      const r = Math.max(150, Math.min(290, Math.min(el.clientWidth, el.clientHeight) / 2 - 122));
      // Wide stages stretch the orbit sideways so labels have room and the desktop width is used.
      const rx = Math.max(r, Math.min(480, el.clientWidth / 2 - 180));
      state.current.radius = r;
      state.current.radiusX = rx;
      setRadius({ x: rx, y: r });
      place();
    });
    ro.observe(el);

    // Nodes fly out from the hub the first time the stage scrolls into view.
    let entered = false;
    const io = new IntersectionObserver(([e]) => {
      inView.current = e.isIntersecting;
      if (e.isIntersecting && !entered) {
        entered = true;
        if (reduce) state.current.spread = 1;
        else gsap.to(state.current, { spread: 1, duration: 1.6, ease: "expo.out" });
      }
    }, { threshold: 0.25 });
    io.observe(el);

    const tick = (_t: number, dt: number) => {
      if (!reduce && inView.current && activeRef.current === null && !paused.current) state.current.angle = (state.current.angle + dt * 0.006) % 360;
      if (!reduce && inView.current) wordAngle.current = (wordAngle.current + dt * 0.003) % 360;
      place();
    };
    gsap.ticker.add(tick);
    place();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && activeRef.current !== null) close();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      ro.disconnect();
      io.disconnect();
      gsap.ticker.remove(tick);
      window.removeEventListener("keydown", onKey);
      gsap.killTweensOf(orbit);
    };
    // place/close only read refs; running this once is intended.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const select = (i: number) => {
    if (activeRef.current === i) return close();
    activeRef.current = i;
    setActive(i);
    // Glide (the short way round) so the chosen node sits at the top of the orbit.
    const target = 270 - (i / n) * 360;
    const cur = state.current.angle;
    const delta = ((((target - cur) % 360) + 540) % 360) - 180;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    gsap.killTweensOf(state.current, "angle");
    if (reduce) state.current.angle = cur + delta;
    else gsap.to(state.current, { angle: cur + delta, duration: 1.1, ease: "power3.inOut" });
  };

  const related = active !== null ? items[active].related : [];
  const byId = (id: string) => items.findIndex((it) => it.id === id);

  return (
    <div
      ref={stage}
      className={`orb${active !== null ? " has-active" : ""}`}
      style={{ ["--r" as string]: `${radius.y}px`, ["--rx" as string]: `${radius.x}px` } as React.CSSProperties}
      onClick={(e) => {
        if (!(e.target as HTMLElement).closest(".orb-node")) close();
      }}
    >
      <span className="orb-ring" aria-hidden="true" />
      <span className="orb-ring orb-ring-2" aria-hidden="true" />
      {greetings.length > 0 && (
        <span className="orb-words" aria-hidden="true">
          {greetings.map((g, i) => (
            <span
              key={g}
              ref={(el) => {
                words.current[i] = el;
              }}
            >
              {g}
            </span>
          ))}
        </span>
      )}

      <div className="orb-hub" aria-hidden="true">
        <span className="orb-ping" />
        <span className="orb-ping orb-ping-2" />
        <span className="orb-core">
          <b>{hub}</b>
          {hubSub && <small>{hubSub}</small>}
        </span>
      </div>

      <ul className="orb-nodes" aria-label={label} onPointerEnter={() => (paused.current = true)} onPointerLeave={() => (paused.current = false)}>
        {items.map((it, i) => {
          const isActive = active === i;
          const isRelated = related.includes(it.id);
          return (
            <li
              key={it.id}
              ref={(el) => {
                nodes.current[i] = el;
              }}
              className={`orb-node${isActive ? " is-active" : ""}${isRelated ? " is-related" : ""}`}
            >
              <button type="button" className="orb-dot" aria-expanded={isActive} aria-controls={`orb-card-${it.id}`} onClick={() => select(i)} onFocus={() => (paused.current = true)} onBlur={() => (paused.current = false)}>
                <span className="orb-glyph" aria-hidden="true">
                  {it.glyph}
                </span>
                <span className="orb-name">{it.title}</span>
              </button>
              <div id={`orb-card-${it.id}`} className="orb-card" hidden={!isActive} role="region" aria-label={it.title}>
                <span className="orb-stem" aria-hidden="true" />
                <p className="orb-card-top">
                  <span>{hub} service</span>
                  <span>
                    {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
                  </span>
                </p>
                <h3>{it.title}</h3>
                <p className="orb-card-body">{it.body}</p>
                {it.related.length > 0 && (
                  <div className="orb-card-rel">
                    <p className="label">Often paired with</p>
                    <div className="orb-card-links">
                      {it.related.map((id) => {
                        const j = byId(id);
                        if (j < 0) return null;
                        return (
                          <button key={id} type="button" className="chip chip-btn" onClick={() => select(j)}>
                            {items[j].title} →
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </li>
          );
        })}
      </ul>

      <p className="orb-hint" aria-hidden="true">
        {active === null ? "Select a service · the orbit pauses while you explore" : "Click the empty space or press Esc to resume the orbit"}
      </p>
    </div>
  );
}
