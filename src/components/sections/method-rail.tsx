"use client";

import Link from "next/link";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { contactHref } from "@/config/site";
import { media, type MediaKey } from "@/content/media";

gsap.registerPlugin(ScrollTrigger);

type Step = { code: string; title: string; lead: string; body?: string; points?: string[]; image?: MediaKey };

/**
 * Pinned process section. On desktop the section holds still while you scroll:
 * the intro shrinks away, the steps slide in sideways, and a rail on the right
 * counts progress. On small or short screens, or with reduced motion, it is a plain stack.
 */
export function MethodRail({
  steps,
  label,
  letters,
  title,
  accent,
  lead,
}: {
  steps: Step[];
  label: string;
  letters?: string;
  title: string;
  accent: string;
  lead?: string;
}) {
  const root = useRef<HTMLElement>(null);

  // Layout effect: the pin must be undone before React removes these nodes on navigation,
  // otherwise React tries to remove the section from inside GSAP's pin-spacer and throws.
  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const mm = gsap.matchMedia();

    mm.add("(min-width: 900px) and (min-height: 480px) and (prefers-reduced-motion: no-preference)", () => {
      const intro = el.querySelector<HTMLElement>(".rail-intro");
      const track = el.querySelector<HTMLElement>(".rail-track");
      const fill = el.querySelector<HTMLElement>(".rail-fill");
      const pct = el.querySelector<HTMLElement>(".rail-pct");
      const panels = Array.from(el.querySelectorAll<HTMLElement>(".rail-panel"));
      if (!intro || !track || !fill || !pct) return;

      el.classList.add("is-pinned");
      // Track starts just off the right edge and ends with its last panel in view.
      const travel = () => track.scrollWidth + window.innerWidth * 0.1;

      const markActive = () => {
        const mid = window.innerWidth / 2;
        panels.forEach((p) => {
          const r = p.getBoundingClientRect();
          p.classList.toggle("is-active", r.left < mid && r.right > mid * 0.6);
        });
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        // The scrub lags behind the scroll, so the highlight follows the cards, not the scrollbar.
        onUpdate: markActive,
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: () => `+=${travel() + window.innerHeight * 0.6}`,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            pct.textContent = `${String(Math.round(self.progress * 100)).padStart(3, "0")}%`;
            gsap.set(fill, { scaleY: self.progress });
          },
        },
      });

      // GSAP owns every coordinate of the track (no CSS transform to merge with).
      gsap.set(track, { y: 0, yPercent: -50, x: window.innerWidth });
      tl.to(intro, { scale: 0.82, opacity: 0, yPercent: -8, filter: "blur(6px)", duration: 0.22 }, 0).fromTo(
        track,
        { x: () => window.innerWidth },
        { x: () => window.innerWidth - travel(), duration: 1, immediateRender: false },
        0.08,
      );

      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      return () => {
        el.classList.remove("is-pinned");
        panels.forEach((p) => p.classList.remove("is-active"));
      };
    });

    return () => mm.revert();
  }, []);

  return (
    // The wrapper is what React adds and removes; GSAP only ever wraps the inner section.
    <div className="method-rail-wrap">
      <section ref={root} className="method-rail" id="method" data-shape="wave" data-shape-y="-0.6" aria-labelledby="method-title">
        <div className="rail-intro">
          <p className="label">[ {label} ]</p>
          {letters && (
            <p className="rail-letters" aria-hidden="true">
              {letters}
            </p>
          )}
          <h2 id="method-title" className={`display rail-title${letters ? " is-small" : ""}`}>
            {title} <span className="accent">{accent}</span>
          </h2>
          {lead && <p className="lead">{lead}</p>}
          <p className="label rail-path">
            {steps.map((s, i) => (
              <span key={s.code}>
                {i > 0 && " · "}
                {i === steps.length - 1 ? <span className="rail-path-last">{s.title}</span> : s.title}
              </span>
            ))}
          </p>
        </div>

        <div className="rail-track">
          {steps.map((s) => (
            <article key={s.code} className="rail-panel card">
              {s.image && (
                <span className="rail-media">
                  <Image
                    src={media[s.image].src}
                    alt=""
                    width={media[s.image].w}
                    height={media[s.image].h}
                    sizes="(max-width: 899px) 100vw, 520px"
                    loading="lazy"
                  />
                </span>
              )}
              <span className="rail-num">{s.code}</span>
              <h3>{s.title}</h3>
              <p className="rail-lead">{s.lead}</p>
              {s.body && <p className="rail-body">{s.body}</p>}
              {s.points && s.points.length > 0 && (
                <ul>
                  {s.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              )}
            </article>
          ))}
          <article className="rail-panel rail-end card">
            <span className="rail-num">→</span>
            <h3>Your project next</h3>
            <p className="rail-lead">Share your scope, languages and timelines, and we will plan the team around them</p>
            <Link className="btn btn-cta" href={contactHref}>
              Start a project <span aria-hidden="true">→</span>
            </Link>
          </article>
        </div>

        <div className="rail-progress" aria-hidden="true">
          <span className="rail-bar">
            <span className="rail-fill" />
          </span>
          <span className="rail-pct">000%</span>
        </div>
      </section>
    </div>
  );
}
