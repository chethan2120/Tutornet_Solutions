"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** First-visit intro: a counter runs while the particle field assembles. Shown only when <html> has the "intro" class. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("intro")) return;
    try {
      sessionStorage.setItem("tn-intro", "1");
    } catch {}
    const obj = { v: 0 };
    const tl = gsap.timeline();
    tl.to(obj, {
      v: 100,
      duration: 1.3,
      ease: "power2.inOut",
      onUpdate: () => {
        if (count.current) count.current.textContent = String(Math.round(obj.v)).padStart(3, "0");
        if (bar.current) bar.current.style.transform = `scaleX(${obj.v / 100})`;
      },
    })
      .add(() => {
        // Content fades in while the counter fades out and the particles start assembling.
        root.current?.classList.add("is-fading");
        window.dispatchEvent(new Event("intro:done"));
        html.classList.remove("intro");
      }, "+=0.05")
      .to(root.current, { opacity: 0, duration: 0.7, ease: "power2.out" }, "<")
      .add(() => root.current?.classList.remove("is-fading"));
    // The preloader lives in the root layout and never unmounts in production; in dev
    // Strict Mode re-runs this effect, so cleanup only stops the timeline and lets the rerun finish.
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={root} className="preloader" aria-hidden="true">
      <div className="preloader-inner">
        <span className="label">[ assembling the human layer ]</span>
        <span ref={count} className="preloader-count">000</span>
        <span className="preloader-track">
          <span ref={bar} className="preloader-bar" />
        </span>
      </div>
    </div>
  );
}
