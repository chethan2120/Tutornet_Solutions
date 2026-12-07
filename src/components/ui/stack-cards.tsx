"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { media, type MediaKey } from "@/content/media";

gsap.registerPlugin(ScrollTrigger);

export type StackItem = { title: string; body: string; kicker?: string; image?: MediaKey };

/**
 * Scroll stacking cards (after 21st.dev "Scroll Stacking Cards" by Aakash). Each card is sticky
 * a little lower than the one before it. As it rises from below it leans back and is slightly
 * out of focus, then flattens and sharpens as it lands; the cards underneath sink back and dim,
 * peeking out above like a deck. Scroll-scrubbed with GSAP, plain sticky stack for reduced motion.
 */
export function StackCards({ items, label }: { items: StackItem[]; label: string }) {
  const root = useRef<HTMLOListElement>(null);
  const n = items.length;

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const cards = Array.from(el.querySelectorAll<HTMLElement>(".sc-card"));
    const stickTop = (c: HTMLElement) => parseFloat(getComputedStyle(c).top) || 0;

    const mm = gsap.matchMedia();
    mm.add("(min-height: 640px) and (prefers-reduced-motion: no-preference)", () => {
      cards.forEach((card, i) => {
        const inner = card.querySelector<HTMLElement>(".sc-inner");
        if (!inner) return;
        // Arriving: tilted back and soft, settling flat as it reaches its sticky spot.
        if (i > 0) {
          gsap.fromTo(
            inner,
            { rotateX: -16, y: 40, filter: "blur(4px)", opacity: 0.6 },
            {
              rotateX: 0,
              y: 0,
              filter: "blur(0px)",
              opacity: 1,
              ease: "none",
              scrollTrigger: { trigger: card, start: "top bottom", end: () => `top ${stickTop(card) + 1}px`, scrub: 0.6, invalidateOnRefresh: true },
            },
          );
        }
        // Covered: sinks back and dims while the cards after it land on top.
        if (i < n - 1) {
          const last = cards[n - 1];
          gsap.to(inner, {
            scale: 1 - (n - 1 - i) * 0.035,
            "--sc-dim": 0.55,
            ease: "none",
            scrollTrigger: {
              trigger: card,
              start: () => `top ${stickTop(card)}px`,
              endTrigger: last,
              end: () => `top ${stickTop(last)}px`,
              scrub: 0.6,
              invalidateOnRefresh: true,
            },
          });
        }
      });
    });
    return () => mm.revert();
  }, [n]);

  return (
    <ol ref={root} className="sc" aria-label={label}>
      {items.map((it, i) => (
        <li key={it.title} className="sc-card" style={{ ["--i" as string]: i } as React.CSSProperties}>
          <div className="sc-inner">
            <span className="sc-mark" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <div className="sc-side">
              <span className="sc-count">
                {String(i + 1).padStart(2, "0")} <span aria-hidden="true">/</span> {String(n).padStart(2, "0")}
              </span>
              <span className="sc-dots" aria-hidden="true">
                {items.map((_, j) => (
                  <span key={j} className={j <= i ? "is-on" : undefined} />
                ))}
              </span>
              {it.image && (
                <Image className="sc-photo" src={media[it.image].src} alt="" width={media[it.image].w} height={media[it.image].h} sizes="(max-width: 760px) 90vw, 340px" />
              )}
            </div>
            <div className="sc-copy">
              {it.kicker && <p className="label">{it.kicker}</p>}
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
