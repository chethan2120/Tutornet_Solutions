"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { media, type MediaKey } from "@/content/media";

gsap.registerPlugin(ScrollTrigger);

type Card = {
  code: string;
  title: string;
  body: string;
  kicker: string;
  steps?: string[];
  image?: MediaKey;
  /** What this stage checks, shown as chips. */
  checks?: string[];
  /** Short facts pinned to the bottom of the card. */
  meta?: { k: string; v: string }[];
};

/**
 * Cards that stack while you scroll: each one sticks below the header and the next
 * slides over it, while the one underneath shrinks, dims and blurs into the pile.
 */
export function StackCards({ cards }: { cards: Card[] }) {
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 760px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      const items = Array.from(el.querySelectorAll<HTMLElement>(".stack-card"));
      items.forEach((card, i) => {
        const next = items[i + 1];
        if (!next) return;
        gsap.to(card, {
          scale: 0.9 + i * 0.02,
          opacity: 0.35,
          filter: "blur(3px)",
          ease: "none",
          scrollTrigger: { trigger: next, start: "top bottom-=10%", end: "top 30%", scrub: true },
        });
      });
      ScrollTrigger.refresh();
    });
    return () => mm.revert();
  }, []);

  return (
    <ol ref={root} className="stack-list">
      {cards.map((c, i) => (
        <li key={c.code} className="stack-card card" style={{ ["--i" as string]: i } as React.CSSProperties}>
          {c.image && (
            <span className="stack-media" aria-hidden="true">
              <Image src={media[c.image].src} alt="" width={media[c.image].w} height={media[c.image].h} sizes="(max-width: 759px) 100vw, 40vw" loading="lazy" />
            </span>
          )}
          <span className="stack-ghost" aria-hidden="true">
            {c.code}
          </span>
          <p className="label stack-label">
            {c.kicker}
          </p>
          <h3>{c.title}</h3>
          <p className="stack-body">{c.body}</p>
          {c.steps && c.steps.length > 0 && (
            <ol className="stack-steps">
              {c.steps.map((s, j) => (
                <li key={s}>
                  <span className="stack-node" aria-hidden="true">
                    {String(i * 3 + j + 1).padStart(2, "0")}
                  </span>
                  <span>{s}</span>
                </li>
              ))}
            </ol>
          )}
          {c.checks && c.checks.length > 0 && (
            <div className="stack-checks">
              <p className="label">What we check</p>
              <ul className="chips">
                {c.checks.map((k) => (
                  <li key={k} className="chip chip-accent">
                    {k}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {c.meta && c.meta.length > 0 && (
            <div className="stack-foot">
              <dl className="stack-meta">
                {c.meta.map((m) => (
                  <div key={m.k}>
                    <dt className="label">{m.k}</dt>
                    <dd>{m.v}</dd>
                  </div>
                ))}
              </dl>
              <span className="stack-progress" role="img" aria-label={`Stage ${i + 1} of ${cards.length}`}>
                {cards.map((_, j) => (
                  <span key={j} className={j <= i ? "is-on" : undefined} />
                ))}
              </span>
            </div>
          )}
        </li>
      ))}
    </ol>
  );
}
