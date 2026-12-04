"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { media, type MediaKey } from "@/content/media";

gsap.registerPlugin(ScrollTrigger);

export type TimelineStep = { code: string; title: string; lead: string; body?: string; image?: MediaKey };

/**
 * Vertical milestone timeline (after 21st.dev "Scroll animated timeline" / Aceternity Timeline):
 * a beam draws down the rail as you scroll, each step's node lights up as it reaches the
 * middle of the screen, and the step title stays pinned beside its card.
 */
export function ScrollTimeline({ steps, label }: { steps: TimelineStep[]; label: string }) {
  const root = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const items = Array.from(el.querySelectorAll<HTMLElement>(".tl-item"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--beam", "1");
      items.forEach((i) => i.classList.add("is-active"));
      return;
    }
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 55%",
        end: "bottom 55%",
        scrub: true,
        onUpdate: (self) => el.style.setProperty("--beam", self.progress.toFixed(4)),
      });
      items.forEach((item) => {
        ScrollTrigger.create({ trigger: item, start: "top 58%", onEnter: () => item.classList.add("is-active"), onLeaveBack: () => item.classList.remove("is-active") });
        const card = item.querySelector(".tl-card");
        if (card) {
          gsap.fromTo(
            card,
            { opacity: 0, y: 60, filter: "blur(8px)" },
            { opacity: 1, y: 0, filter: "blur(0px)", duration: 1, ease: "power3.out", clearProps: "filter", scrollTrigger: { trigger: item, start: "top 82%", once: true } },
          );
        }
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <ol ref={root} className="tl" aria-label={label}>
      <span className="tl-rail" aria-hidden="true">
        <span className="tl-beam" />
      </span>
      {steps.map((s, i) => {
        const shot = s.image ? media[s.image] : undefined;
        return (
          <li key={s.code + s.title} className="tl-item">
            <div className="tl-side">
              <span className="tl-node" aria-hidden="true">
                {s.code}
              </span>
              <div className="tl-heading">
                <span className="tl-step">Step {String(i + 1).padStart(2, "0")}</span>
                <h3 className="tl-title">{s.title}</h3>
              </div>
            </div>
            <div className="tl-card card">
              <p className="tl-lead">{s.lead}</p>
              {s.body && <p className="tl-body">{s.body}</p>}
              {shot && (
                <span className="tl-media">
                  <Image src={shot.src} alt="" width={shot.w} height={shot.h} sizes="(max-width: 760px) 90vw, 560px" loading="lazy" />
                </span>
              )}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
