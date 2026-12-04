import type Lenis from "lenis";

// The site-wide Lenis instance (set by MotionProvider), so in-page links can scroll smoothly
// without fighting it. Falls back to native scrolling when Lenis is off (reduced motion).
let instance: Lenis | null = null;

export function setLenis(l: Lenis | null) {
  instance = l;
}

/** Smoothly scroll to an element. The gap above it comes from its CSS scroll-margin-top. */
export function scrollToElement(el: HTMLElement) {
  if (instance) {
    instance.scrollTo(el, { duration: 1.2 });
    return;
  }
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
}

/** Jump the page to an absolute position at once, keeping Lenis in step. */
export function jumpToY(y: number) {
  if (instance) {
    instance.scrollTo(y, { immediate: true, force: true });
    return;
  }
  window.scrollTo({ top: y, behavior: "instant" });
}
