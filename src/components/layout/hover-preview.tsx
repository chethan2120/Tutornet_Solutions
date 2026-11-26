"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

/**
 * A photo that trails the cursor while it is over any element with data-preview="<src>"
 * (service rows, industry rows, panel links). Desktop pointers only.
 */
export function HoverPreview() {
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const pathname = usePathname();

  // A click on a row navigates away: drop the preview with the old page.
  useEffect(() => {
    box.current?.classList.remove("is-on");
  }, [pathname]);

  useEffect(() => {
    const el = box.current;
    const pic = img.current;
    if (!el || !pic) return;
    if (!window.matchMedia("(pointer: fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const xTo = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3" });
    const rot = gsap.quickTo(el, "rotation", { duration: 0.6, ease: "power3" });
    let current: HTMLElement | null = null;
    let lastX = 0;
    let lastY = 0;

    const show = (target: Element | null) => {
      const t = target?.closest<HTMLElement>("[data-preview]") ?? null;
      if (t === current) return;
      current = t;
      if (t?.dataset.preview) {
        if (pic.getAttribute("src") !== t.dataset.preview) pic.src = t.dataset.preview;
        el.classList.add("is-on");
      } else {
        el.classList.remove("is-on");
      }
    };
    const onOver = (e: PointerEvent) => show(e.target as Element | null);
    const onMove = (e: PointerEvent) => {
      xTo(e.clientX);
      yTo(e.clientY);
      // Lean slightly in the direction of travel.
      rot(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    // Scrolling moves rows under a still cursor: re-check what is under it now.
    const onScroll = () => show(document.elementFromPoint(lastX, lastY));
    const hide = () => {
      current = null;
      el.classList.remove("is-on");
    };

    document.addEventListener("pointerover", onOver);
    document.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", hide);
    return () => {
      document.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      document.documentElement.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div ref={box} className="hover-preview" aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element -- source swaps on hover; decorative */}
      <img ref={img} alt="" />
    </div>
  );
}
