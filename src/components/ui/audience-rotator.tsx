"use client";

import { useEffect, useRef, useState } from "react";

const STEP_MS = 2800;

/** One word or phrase split into characters that roll in (or out) one after another. */
function Rolling({ text, out }: { text: string; out?: boolean }) {
  let c = 0;
  return (
    <span className={`tr-word${out ? " is-out" : ""}`}>
      {text.split(" ").map((w, wi) => (
        <span key={wi} className="tr-w">
          {Array.from(w).map((ch, ci) => (
            <span key={ci} className="tr-c" style={{ ["--c" as string]: c++ } as React.CSSProperties}>
              {ch}
            </span>
          ))}
        </span>
      ))}
    </span>
  );
}

/**
 * Audience list with a rotating headline (after 21st.dev "Text Rotate" by danielpetho / fancy
 * components). The line under the heading rolls through each audience character by character,
 * and the matching tile lights up with a progress bar timing the next switch. Hovering or
 * focusing a tile jumps the headline to it and holds it there.
 */
export function AudienceRotator({ items, lead = "Built for" }: { items: string[]; lead?: string }) {
  const [index, setIndex] = useState(0);
  const [prev, setPrev] = useState<number | null>(null);
  const [held, setHeld] = useState(false);
  const [running, setRunning] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  const go = (i: number) => {
    if (i === index) return;
    setPrev(index);
    setIndex(i);
  };

  // Only rotate while the section is on screen and motion is allowed.
  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([e]) => setRunning(e.isIntersecting), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!running || held) return;
    const t = window.setTimeout(() => {
      setPrev(index);
      setIndex((index + 1) % items.length);
    }, STEP_MS);
    return () => window.clearTimeout(t);
  }, [index, running, held, items.length]);

  // Drop the outgoing phrase once its roll-out has finished.
  useEffect(() => {
    if (prev === null) return;
    const t = window.setTimeout(() => setPrev(null), 700);
    return () => window.clearTimeout(t);
  }, [prev, index]);

  return (
    <div ref={root} className={`ar${running && !held ? " is-running" : ""}`}>
      <p className="ar-line" aria-hidden="true">
        <span className="ar-lead">{lead}</span>
        <span className="tr">
          {prev !== null && <Rolling key={`out-${prev}-${index}`} text={items[prev]} out />}
          <Rolling key={`in-${index}`} text={items[index]} />
        </span>
      </p>
      <ul className="who-grid ar-grid" data-anim="pop" onMouseLeave={() => setHeld(false)}>
        {items.map((a, i) => (
          <li key={a} className={`who-item ar-item${i === index ? " is-active" : ""}`}>
            <button
              type="button"
              className="ar-btn"
              aria-pressed={i === index}
              onMouseEnter={() => {
                setHeld(true);
                go(i);
              }}
              onFocus={() => {
                setHeld(true);
                go(i);
              }}
              onBlur={() => setHeld(false)}
              onClick={() => go(i)}
            >
              <span className="who-n">{String(i + 1).padStart(2, "0")}</span>
              {a}
            </button>
            {/* Restarts with each new index (key) so the bar times the next switch. */}
            <span key={`p-${index}`} className="ar-prog" aria-hidden="true" />
          </li>
        ))}
      </ul>
    </div>
  );
}
