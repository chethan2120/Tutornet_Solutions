"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { media, type MediaKey } from "@/content/media";

export type TimelineStep = { code: string; title: string; lead: string; body?: string; image?: MediaKey };

/**
 * Horizontal milestone row: all steps sit side by side in one section and light up left to
 * right when the row scrolls into view. Narrow screens turn it into a swipe row.
 */
export function ScrollTimeline({ steps, label }: { steps: TimelineStep[]; label: string }) {
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".tl-item"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach((i) => i.classList.add("is-active"));
      return;
    }
    const timers: number[] = [];
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        items.forEach((item, i) => timers.push(window.setTimeout(() => item.classList.add("is-active"), i * 280)));
        io.disconnect();
      },
      { rootMargin: "0px 0px -25% 0px" },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
    };
  }, []);

  return (
    <ol ref={root} className="tl" aria-label={label}>
      {steps.map((s, i) => {
        const shot = s.image ? media[s.image] : undefined;
        return (
          <li key={s.code + s.title} className="tl-item">
            <span className="tl-link" aria-hidden="true" />
            <span className="tl-node" aria-hidden="true">
              {s.code}
            </span>
            <span className="tl-step">Step {String(i + 1).padStart(2, "0")}</span>
            <h3 className="tl-title">{s.title}</h3>
            <div className="tl-card card">
              <p className="tl-lead">{s.lead}</p>
              {s.body && <p className="tl-body">{s.body}</p>}
              {shot && (
                <span className="tl-media">
                  <Image src={shot.src} alt="" width={shot.w} height={shot.h} sizes="270px" loading="lazy" />
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
