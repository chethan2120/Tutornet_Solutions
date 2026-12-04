"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export type RevealItem = {
  id: string;
  /** Small text above the title, e.g. a number or code. */
  kicker?: string;
  title: string;
  body: ReactNode;
  /** Extra content under the body (chips, lists, buttons). */
  extra?: ReactNode;
  /** Shown in the sticky panel on desktop and under the text on small screens. */
  visual: ReactNode;
  caption?: string;
};

/**
 * Sticky scroll reveal (ported from 21st.dev / Aceternity "Sticky Scroll Reveal" to page scroll + GSAP).
 * Text blocks scroll on the left; the panel on the right sticks and cross-fades to the visual of
 * whichever block is in the middle of the screen. The panel wash shifts with each step.
 */
export function StickyReveal({ items, headingLevel = 3, label }: { items: RevealItem[]; headingLevel?: 2 | 3; label: string }) {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const H = headingLevel === 2 ? "h2" : "h3";

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const blocks = Array.from(el.querySelectorAll<HTMLElement>(".sr-block"));
    const ctx = gsap.context(() => {
      blocks.forEach((b, i) => {
        ScrollTrigger.create({
          trigger: b,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        });
      });
      ScrollTrigger.create({
        trigger: el,
        start: "top 70%",
        end: "bottom 40%",
        onUpdate: (self) => el.style.setProperty("--sr-progress", self.progress.toFixed(4)),
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="sr" style={{ ["--sr-i" as string]: active, ["--sr-n" as string]: items.length } as React.CSSProperties}>
      <div className="sr-text">
        {items.map((it, i) => (
          <article key={it.id} id={it.id} className={`sr-block${i === active ? " is-active" : ""}`} aria-current={i === active ? "step" : undefined}>
            {it.kicker && <span className="sr-kicker">{it.kicker}</span>}
            <H className="sr-title">{it.title}</H>
            <div className="sr-body">{it.body}</div>
            {it.extra}
            <div className="sr-inline" aria-hidden="true">
              {it.visual}
            </div>
          </article>
        ))}
      </div>
      <div className="sr-stick" aria-label={label}>
        <div className="sr-panel">
          {items.map((it, i) => (
            <div key={it.id} className={`sr-visual${i === active ? " is-active" : ""}`} aria-hidden={i !== active}>
              {it.visual}
            </div>
          ))}
          <div className="sr-hud" aria-hidden="true">
            <span className="sr-count">
              {String(active + 1).padStart(2, "0")} <span>/ {String(items.length).padStart(2, "0")}</span>
            </span>
            <span className="sr-caption">{items[active]?.caption ?? items[active]?.title}</span>
          </div>
          <span className="sr-bar" aria-hidden="true">
            <span />
          </span>
        </div>
      </div>
    </div>
  );
}
