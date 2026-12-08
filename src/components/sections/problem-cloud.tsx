"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { teamNeeds, teamNeedsCenter, teamNeedsIntro } from "@/content/home-data";

/**
 * Where each floating statement sits and what it links to. Text comes from teamNeeds
 * (same order). x is % from the given side, y % from the top, d is depth (0 far, 1 near).
 */
const layout = [
  { href: "/services/data-collection", to: "Data Collection", side: "l", x: 4, y: 8, d: 0.9 },
  { href: "/services/data-collection", to: "Data Collection", side: "r", x: 4, y: 11, d: 0.55 },
  { href: "/industries/localization", to: "Localization", side: "l", x: 9, y: 20, d: 0.4 },
  { href: "/services/language-linguistic-services", to: "Language & Linguistic Services", side: "r", x: 7, y: 24, d: 0.8 },
  { href: "/services/ai-training-evaluation", to: "AI Training & Evaluation", side: "l", x: 2, y: 33, d: 0.65 },
  { href: "/services/language-linguistic-services", to: "Language & Linguistic Services", side: "r", x: 2, y: 38, d: 0.35 },
  { href: "/services/healthcare-medical", to: "Healthcare & Medical", side: "l", x: 3, y: 46, d: 0.5 },
  { href: "/services/data-collection", to: "Data Collection", side: "r", x: 3, y: 52, d: 0.95 },
  { href: "/services/data-annotation-processing", to: "Data Annotation & Processing", side: "l", x: 5, y: 59, d: 0.85 },
  { href: "/services/ots-datasets", to: "OTS Datasets", side: "r", x: 6, y: 65, d: 0.45 },
  { href: "/industries/edtech", to: "EdTech", side: "l", x: 8, y: 72, d: 0.35 },
  { href: "/services/ai-training-evaluation", to: "AI Training & Evaluation", side: "r", x: 4, y: 79, d: 0.7 },
  { href: "/contact", to: "Start a project", side: "l", x: 10, y: 87, d: 0.75 },
] as const;

/** Centre column, same order as teamNeedsCenter: two above the heading, two below. */
const centerLayout = [
  { href: "/services/data-collection", to: "Data Collection", side: "c", x: 0, y: 10, d: 0.7 },
  { href: "/services/data-annotation-processing", to: "Data Annotation & Processing", side: "c", x: 0, y: 24, d: 0.95 },
  { href: "/services/multimedia-localization", to: "Multimedia Localization", side: "c", x: 0, y: 70, d: 0.95 },
  { href: "/services/ai-training-evaluation", to: "AI Training & Evaluation", side: "c", x: 0, y: 84, d: 0.7 },
] as const;

const problems = [
  ...teamNeeds.map((text, i) => ({ text, ...layout[i % layout.length] })),
  ...teamNeedsCenter.map((text, i) => ({ text, ...centerLayout[i] })),
];

const SCRIPT = "अकखगचजटडतदनपबमरलवसहகசடதநபமயரలవసహకగచజటడతదనপবমরলসহકગચજટડતદનಕಗಚಜಟಡತದನകഗചജടഡതദനਕਗਚਜਟਡਤਦਨକଗଚଜଟଡତଦନ";

/**
 * "What brings teams to us": client needs float at different depths around the heading.
 * Each one decodes out of mixed Indian scripts when the section comes into view, drifts
 * with the pointer by depth, and sharpens when hovered.
 */
export function ProblemCloud() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(el.querySelectorAll<HTMLElement>("[data-decode]"));
    const rafs: number[] = [];

    const decode = (node: HTMLElement, delay: number) => {
      const final = node.dataset.decode ?? "";
      const start = performance.now() + delay;
      const dur = 1100;
      const tick = (now: number) => {
        const p = Math.max(0, Math.min(1, (now - start) / dur));
        const shown = Math.floor(p * final.length);
        let out = final.slice(0, shown);
        for (let i = shown; i < final.length; i++) out += final[i] === " " ? " " : SCRIPT[Math.floor(Math.random() * SCRIPT.length)];
        node.textContent = out;
        if (p < 1) rafs.push(requestAnimationFrame(tick));
      };
      rafs.push(requestAnimationFrame(tick));
    };

    let io: IntersectionObserver | null = null;
    if (!reduce) {
      targets.forEach((t) => (t.textContent = (t.dataset.decode ?? "").replace(/\S/g, "·")));
      io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          targets.forEach((t, i) => decode(t, i * 140));
          io?.disconnect();
        },
        // Measured against the screen, not the section: on short screens 30% of the list never fits.
        { rootMargin: "0px 0px -25% 0px" },
      );
      io.observe(el);
    }

    // Pointer parallax: nearer phrases move more.
    const onMove = (e: PointerEvent) => {
      if (reduce || e.pointerType === "touch") return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--px", String((e.clientX - r.left) / r.width - 0.5));
      el.style.setProperty("--py", String((e.clientY - r.top) / r.height - 0.5));
    };
    el.addEventListener("pointermove", onMove);
    return () => {
      io?.disconnect();
      rafs.forEach(cancelAnimationFrame);
      el.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <section ref={root} className="problem-cloud" data-shape="dust" aria-labelledby="pc-title">
      <div className="pc-center">
        <p className="pc-line">{teamNeedsIntro.above}</p>
        <h2 id="pc-title" className="display pc-title">
          What brings teams <span className="accent">to us</span>
        </h2>
        <p className="pc-line">{teamNeedsIntro.below}</p>
      </div>
      <ul className="pc-stage">
        {problems.map((p, i) => (
          <li
            key={p.text}
            className={`pc-item${p.side === "c" ? " is-center" : ""}`}
            style={{ ...(p.side !== "c" && { [p.side === "l" ? "left" : "right"]: `${p.x}%` }), top: `${p.y}%`, ["--d" as string]: p.d, ["--i" as string]: i } as React.CSSProperties}
          >
            <Link href={p.href} aria-label={`${p.text} See ${p.to}`}>
              <span data-decode={p.text} aria-hidden="true">
                {p.text}
              </span>
              <span className="pc-code" aria-hidden="true">
                {p.to} ↗
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
