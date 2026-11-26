"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/** Decorative cursor follower: a dot, and a ring that lags behind and grows over interactive things. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce || !dot.current || !ring.current) return;
    document.documentElement.classList.add("has-cursor");
    const dx = gsap.quickTo(dot.current, "x", { duration: 0.12, ease: "power3" });
    const dy = gsap.quickTo(dot.current, "y", { duration: 0.12, ease: "power3" });
    const rx = gsap.quickTo(ring.current, "x", { duration: 0.5, ease: "power3" });
    const ry = gsap.quickTo(ring.current, "y", { duration: 0.5, ease: "power3" });
    let mode = "";

    const move = (e: PointerEvent) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
      const t = e.target instanceof Element ? e.target : null;
      const next = t?.closest("[data-tilt]") ? "view" : t?.closest("a, button, [role=button]") ? "link" : t?.closest("canvas.cta-text") ? "play" : "";
      if (next !== mode) {
        mode = next;
        ring.current!.dataset.mode = mode;
        if (label.current) label.current.textContent = mode === "view" ? "View" : mode === "play" ? "Touch" : "";
      }
    };
    const down = () => gsap.to(ring.current, { scale: 0.75, duration: 0.15, yoyo: true, repeat: 1 });
    const hide = () => gsap.to([dot.current, ring.current], { opacity: 0, duration: 0.2 });
    const show = () => gsap.to([dot.current, ring.current], { opacity: 1, duration: 0.2 });

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    document.documentElement.addEventListener("pointerleave", hide);
    document.documentElement.addEventListener("pointerenter", show);
    return () => {
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      document.documentElement.removeEventListener("pointerleave", hide);
      document.documentElement.removeEventListener("pointerenter", show);
    };
  }, []);

  return (
    <div className="cursor" aria-hidden="true">
      <div ref={ring} className="cursor-ring">
        <span ref={label} />
      </div>
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
