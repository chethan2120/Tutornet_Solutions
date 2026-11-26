"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";

/** Client problems we hear, each linked to the service that solves it. x is % from the given side, y % from the top. */
const problems = [
  { text: "We need speech data in 12 Indian languages", href: "/services/speech-audio-data", code: "SPEECH", side: "l", x: 6, y: 12, d: 0.9 },
  { text: "Our chatbot sounds robotic in Hindi", href: "/services/localization-language", code: "L10N", side: "r", x: 5, y: 8, d: 0.55 },
  { text: "Nobody can find Santali or Tulu speakers", href: "/services/speech-audio-data", code: "SPEECH", side: "r", x: 3, y: 27, d: 0.35 },
  { text: "Our model's Tamil answers are wrong", href: "/services/llm-ai-evaluation", code: "LLM", side: "l", x: 3, y: 30, d: 0.45 },
  { text: "Doctor–patient audio needs transcribing", href: "/services/specialized-transcription", code: "MED", side: "r", x: 4, y: 70, d: 0.95 },
  { text: "Our image labels don't agree", href: "/services/image-multimodal-data", code: "MULTI", side: "l", x: 7, y: 72, d: 0.7 },
  { text: "Our course only works in English", href: "/services/edtech-content", code: "EDU", side: "r", x: 9, y: 88, d: 0.5 },
  { text: "We need native evaluators for a launch", href: "/services/llm-ai-evaluation", code: "LLM", side: "l", x: 12, y: 89, d: 0.3 },
];

const SCRIPT = "अकखगचजटडतदनपबमरलवसहகசடதநபமயரలవసహకగచజటడతదనপবমরলসহકગચજટડતદનಕಗಚಜಟಡತದನകഗചജടഡതദനਕਗਚਜਟਡਤਦਨକଗଚଜଟଡତଦନ";

/**
 * "Sound familiar?": real client problems float at different depths around the heading.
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
        { threshold: 0.3 },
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
        <p className="label">[ Sound familiar? ]</p>
        <h2 id="pc-title" className="display pc-title">
          What brings teams <span className="accent">to us</span>
          <span className="morph-dot" aria-hidden="true" />
        </h2>
        <p className="lead">The problems we hear most often. Pick one to see how we solve it.</p>
      </div>
      <ul className="pc-stage">
        {problems.map((p, i) => (
          <li
            key={p.text}
            className="pc-item"
            style={{ [p.side === "l" ? "left" : "right"]: `${p.x}%`, top: `${p.y}%`, ["--d" as string]: p.d, ["--i" as string]: i } as React.CSSProperties}
          >
            <Link href={p.href} aria-label={`${p.text}: see ${p.code} service`}>
              <span data-decode={p.text} aria-hidden="true">
                {p.text}
              </span>
              <span className="pc-code" aria-hidden="true">
                {p.code} ↗
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
