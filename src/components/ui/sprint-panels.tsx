"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { media, type MediaKey } from "@/content/media";

export type SprintPanel = { code: string; title: string; lead: string; body?: string; image?: MediaKey };

/** Time each step stays open during the opening run. Matches the progress bar in globals.css. */
const STEP_MS = 3200;

/**
 * The SPRINT steps as one row of tall photo panels, one open at a time; the closed ones spell out
 * the word. The row plays through once when it scrolls into view, then rests on the first step.
 * Hover, focus or click takes over. Small screens show every panel open in a swipe row.
 */
export function SprintPanels({ steps, label }: { steps: SprintPanel[]; label: string }) {
  const root = useRef<HTMLOListElement>(null);
  const timer = useRef(0);
  const taken = useRef(false);
  const [open, setOpen] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce), (max-width: 1180px)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        if (taken.current) return;
        setPlaying(true);
        let i = 0;
        timer.current = window.setInterval(() => {
          i += 1;
          setOpen(i % steps.length);
          if (i === steps.length) {
            window.clearInterval(timer.current);
            setPlaying(false);
          }
        }, STEP_MS);
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearInterval(timer.current);
    };
  }, [steps.length]);

  const take = (i: number) => {
    taken.current = true;
    window.clearInterval(timer.current);
    setPlaying(false);
    setOpen(i);
  };

  return (
    <ol ref={root} className={`spr${playing ? " is-playing" : ""}`} aria-label={label}>
      {steps.map((s, i) => {
        const isOpen = open === i;
        return (
          <li key={s.code + s.title} className={`spr-panel${isOpen ? " is-open" : ""}`} aria-current={isOpen ? "step" : undefined} onPointerEnter={(e) => e.pointerType === "mouse" && take(i)}>
            {s.image && <Image className="spr-photo" src={media[s.image].src} alt="" fill sizes="(max-width: 1180px) 300px, 640px" />}
            <span className="spr-step">
              <span className="spr-word">Step </span>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="spr-letter" aria-hidden="true">
              {s.code}
            </span>
            <span className="spr-name" aria-hidden="true">
              {s.title}
            </span>
            <div className="spr-body">
              <h3>
                <button type="button" className="spr-btn" onClick={() => take(i)} onFocus={() => take(i)}>
                  {s.title}
                </button>
              </h3>
              <p className="spr-lead">{s.lead}</p>
              {s.body && <p className="spr-text">{s.body}</p>}
            </div>
            <span className="spr-bar" aria-hidden="true" />
          </li>
        );
      })}
    </ol>
  );
}
