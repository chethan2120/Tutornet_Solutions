"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { contactHref } from "@/config/site";
import { scrollToTop, setLenis } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

export const motion = { ease: "power3.out", dur: 0.9, stagger: 0.08 };

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/<>[]#*+=";

/**
 * Smooth scroll, scroll-to-top on route change, and the shared animation vocabulary.
 * Elements opt in with data attributes:
 *   data-reveal                fade up (default)
 *   data-anim="chars"          headline letters fly up out of blur (hero)
 *   data-anim="words"          words rise out of a mask
 *   data-anim="scramble"       text decodes from random glyphs
 *   data-anim="clip"           children wipe in left to right
 *   data-anim="tilt"           children swing up from a 3D tilt
 *   data-anim="flip"           children flip in around Y
 *   data-anim="pop"            children pop in with an elastic overshoot
 *   data-anim="alt"            children slide in from alternating sides
 *   data-anim="curtain"        children rise behind a curtain
 *   data-anim="blur"           element sharpens out of a blur
 *   data-anim="sequence"       children light up one after another (QA checks)
 *   data-anim="scrub"          children drift at different speeds while scrolling
 *   data-anim="draw"           a line draws across as the section scrolls
 *   data-anim="grid"           grid cells cascade in diagonally out of a blur
 *   data-spot                  a light follows the pointer across the element (--sx / --sy)
 *   data-tilt                  card tilts toward the pointer with a spotlight
 *   data-magnetic              element is pulled toward the pointer
 */
export function MotionProvider() {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenisRef.current = lenis;
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
      setLenis(null);
    };
  }, []);

  // A link to the page already open (the logo on the homepage, "Services" on Services) never
  // changes the route, so nothing would move: take the visitor back to the top instead.
  useEffect(() => {
    const path = (p: string) => p.replace(/\/+$/, "");
    const onClick = (e: MouseEvent) => {
      if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest?.<HTMLAnchorElement>("a[href]");
      if (!a || a.target === "_blank" || a.origin !== window.location.origin || a.hash) return;
      if (path(a.pathname) !== path(window.location.pathname)) return;
      // On the Contact page these links go to the form (see EnquiryForm).
      if (path(a.pathname) === path(contactHref)) return;
      e.preventDefault();
      if (window.location.hash) window.history.replaceState(window.history.state, "", window.location.pathname);
      // Two frames, so an open mobile menu has closed and released the page scroll.
      requestAnimationFrame(() => requestAnimationFrame(scrollToTop));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    const hash = window.location.hash;
    const target = hash ? document.querySelector<HTMLElement>(decodeURIComponent(hash)) : null;
    if (target) {
      if (lenisRef.current) lenisRef.current.scrollTo(target, { offset: -90, immediate: true });
      else target.scrollIntoView();
    } else {
      const top = () => {
        lenisRef.current?.scrollTo(0, { immediate: true, force: true });
        window.scrollTo(0, 0);
      };
      top();
      requestAnimationFrame(top);
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const restore: (() => void)[] = [];
    const html = document.documentElement;

    const ctx = gsap.context(() => {
      const all = <T extends HTMLElement = HTMLElement>(sel: string) => gsap.utils.toArray<T>(sel);
      const anim = (type: string) => all(`[data-anim="${type}"]`);
      const kids = (el: HTMLElement) => Array.from(el.children) as HTMLElement[];
      const counts = all("[data-count]");

      if (reduce) {
        gsap.set([...all("[data-reveal]"), ...all("[data-anim]"), ...all("[data-anim] > *"), ...all("[data-lines] > *")], {
          opacity: 1,
          clearProps: "transform,filter,clipPath",
        });
        counts.forEach((el) => (el.textContent = el.dataset.final ?? formatCount(Number(el.dataset.count), el)));
        return;
      }

      // Hero elements wait for the preloader on a first visit.
      const introDelay = html.classList.contains("intro") ? 1.4 : 0.1;
      const onEnter = (el: HTMLElement, fn: () => void, start = "top 86%") => {
        if (el.closest(".hero, .page-hero")) {
          gsap.delayedCall(introDelay, fn);
        } else {
          ScrollTrigger.create({ trigger: el, start, once: true, onEnter: fn });
        }
      };

      /* Page-hero lines */
      const lines = all("[data-lines] > *");
      if (lines.length) {
        gsap.set(lines, { yPercent: 110 });
        gsap.to(lines, { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: 0.1, delay: introDelay + 0.1 });
      }

      /* chars: letters fly up out of blur, from random order */
      anim("chars").forEach((el) => {
        const chars = split(el, "chars", restore);
        gsap.set(el, { opacity: 1 });
        gsap.set(chars, { yPercent: 120, rotate: 12, opacity: 0, filter: "blur(10px)" });
        onEnter(el, () =>
          gsap.to(chars, {
            yPercent: 0,
            rotate: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.1,
            ease: "expo.out",
            stagger: { each: 0.025, from: "random" },
          }),
        );
      });

      /* words: rise out of a mask */
      anim("words").forEach((el) => {
        const words = split(el, "words", restore);
        gsap.set(el, { opacity: 1 });
        gsap.set(words, { yPercent: 115 });
        onEnter(el, () => gsap.to(words, { yPercent: 0, duration: 1, ease: "power4.out", stagger: 0.045 }));
      });

      /* scramble: decode from glyphs */
      anim("scramble").forEach((el) => {
        const final = el.textContent ?? "";
        restore.push(() => (el.textContent = final));
        gsap.set(el, { opacity: 1 });
        el.textContent = final.replace(/\S/g, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
        onEnter(el, () => {
          const state = { p: 0 };
          gsap.to(state, {
            p: 1,
            duration: Math.min(0.5 + final.length * 0.025, 1.4),
            ease: "none",
            onUpdate: () => {
              const shown = Math.floor(state.p * final.length);
              el.textContent =
                final.slice(0, shown) +
                final
                  .slice(shown)
                  .replace(/\S/g, () => GLYPHS[Math.floor(Math.random() * GLYPHS.length)]);
            },
            onComplete: () => {
              el.textContent = final;
            },
          });
        });
      });

      /* clip: wipe children left to right */
      anim("clip").forEach((el) => {
        const items = kids(el);
        gsap.set(el, { opacity: 1 });
        gsap.set(items, { opacity: 1, clipPath: "inset(0 100% 0 0)" });
        onEnter(el, () =>
          gsap.to(items, { clipPath: "inset(0 0% 0 0)", duration: 1.2, ease: "power4.inOut", stagger: 0.14 }),
        );
      });

      /* tilt: swing up from a 3D lean */
      anim("tilt").forEach((el) => {
        const items = kids(el);
        gsap.set(el, { opacity: 1 });
        gsap.set(items, { opacity: 0, y: 80, rotationX: -50, transformPerspective: 900, transformOrigin: "50% 100%" });
        onEnter(el, () =>
          gsap.to(items, {
            opacity: 1,
            y: 0,
            rotationX: 0,
            duration: 1.1,
            ease: "power3.out",
            stagger: 0.1,
            clearProps: "transform",
          }),
        );
      });

      /* flip: rotate in around Y */
      anim("flip").forEach((el) => {
        const items = kids(el);
        gsap.set(el, { opacity: 1 });
        gsap.set(items, { opacity: 0, rotationY: -70, x: -40, transformPerspective: 1200, transformOrigin: "0% 50%" });
        onEnter(el, () =>
          gsap.to(items, { opacity: 1, rotationY: 0, x: 0, duration: 1.2, ease: "expo.out", stagger: 0.14, clearProps: "transform" }),
        );
      });

      /* pop: elastic scale */
      anim("pop").forEach((el) => {
        const items = kids(el);
        gsap.set(el, { opacity: 1 });
        gsap.set(items, { opacity: 0, scale: 0.4 });
        onEnter(el, () =>
          gsap.to(items, {
            opacity: 1,
            scale: 1,
            duration: 0.9,
            ease: "back.out(2.2)",
            stagger: { each: 0.05, from: "random" },
            clearProps: "transform",
          }),
        );
      });

      /* alt: alternate sides */
      anim("alt").forEach((el) => {
        const items = kids(el);
        gsap.set(el, { opacity: 1 });
        // Smaller sideways travel on phones so cards don't start half off-screen.
        const shift = Math.min(120, window.innerWidth * 0.12);
        items.forEach((item, i) => gsap.set(item, { opacity: 0, x: i % 2 ? shift : -shift }));
        onEnter(el, () =>
          gsap.to(items, { opacity: 1, x: 0, duration: 1.1, ease: "power3.out", stagger: 0.1, clearProps: "transform" }),
        );
      });

      /* grid: cells cascade in diagonally from the top-left, sharpening out of a blur */
      anim("grid").forEach((el) => {
        const items = kids(el).filter((c) => !c.hidden);
        gsap.set(el, { opacity: 1 });
        gsap.set(items, { opacity: 0, y: 40, scale: 0.94, filter: "blur(8px)" });
        onEnter(el, () =>
          gsap.to(items, {
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.9,
            ease: "power3.out",
            stagger: { grid: "auto", from: "start", amount: 0.7 },
            clearProps: "transform,filter",
            onComplete: () => el.classList.add("is-in"),
          }),
        );
      });

      /* curtain: rise behind a mask */
      anim("curtain").forEach((el) => {
        const items = kids(el);
        gsap.set(el, { opacity: 1 });
        gsap.set(items, { opacity: 1, clipPath: "inset(100% 0 0 0)", y: 30 });
        onEnter(el, () =>
          // Drop the clip once revealed so glows and shadows can spill past the box.
          gsap.to(items, { clipPath: "inset(0% 0 0 0)", y: 0, duration: 1, ease: "power4.out", stagger: 0.09, clearProps: "clipPath,transform" }),
        );
      });

      /* blur: sharpen into focus */
      anim("blur").forEach((el) => {
        gsap.set(el, { opacity: 0, filter: "blur(24px)", scale: 1.06 });
        onEnter(el, () => gsap.to(el, { opacity: 1, filter: "blur(0px)", scale: 1, duration: 1.4, ease: "power2.out", clearProps: "filter,transform" }));
      });

      /* sequence: light up one at a time, like checks passing */
      anim("sequence").forEach((el) => {
        const items = kids(el);
        gsap.set(el, { opacity: 1 });
        gsap.set(items, { opacity: 0.15, x: -16 });
        onEnter(el, () => {
          const tl = gsap.timeline();
          items.forEach((item, i) => {
            tl.to(item, { opacity: 1, x: 0, duration: 0.5, ease: "power2.out" }, i * 0.35).add(
              () => item.classList.add("is-on"),
              i * 0.35 + 0.3,
            );
          });
        });
        restore.push(() => items.forEach((i) => i.classList.remove("is-on")));
      });

      /* scrub: children drift at different speeds */
      anim("scrub").forEach((el) => {
        gsap.set(el, { opacity: 1 });
        kids(el).forEach((item, i) => {
          gsap.set(item, { opacity: 1 });
          gsap.fromTo(
            item,
            { y: 90 + (i % 5) * 45 },
            { y: 0, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "center 55%", scrub: 0.6 } },
          );
        });
      });

      /* draw: a progress line tied to scroll */
      anim("draw").forEach((el) => {
        gsap.set(el, { opacity: 1 });
        gsap.fromTo(
          el,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            transformOrigin: "left center",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top 75%", end: "bottom 60%", scrub: true },
          },
        );
      });

      /* Default fade-up for anything not inside an animated group. */
      const reveals = all("[data-reveal]").filter((el) => !el.parentElement?.closest("[data-anim]"));
      reveals.forEach((el) => {
        if (el.closest(".hero, .page-hero")) {
          gsap.fromTo(el, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, ease: motion.ease, delay: introDelay + 0.45 });
        }
      });
      ScrollTrigger.batch(
        reveals.filter((el) => !el.closest(".hero, .page-hero")),
        {
          start: "top 88%",
          once: true,
          onEnter: (batch) =>
            gsap.fromTo(batch, { opacity: 0, y: 36 }, { opacity: 1, y: 0, duration: motion.dur, ease: motion.ease, stagger: motion.stagger }),
        },
      );

      /* Count-ups */
      counts.forEach((el) => {
        const end = Number(el.dataset.count);
        const obj = { v: 0 };
        el.textContent = formatCount(0, el);
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () =>
            gsap.to(obj, {
              v: end,
              duration: 2.2,
              ease: "power3.out",
              onUpdate: () => (el.textContent = formatCount(obj.v, el)),
              // Settle on the exact source text (e.g. "1M" rather than "1.0M").
              onComplete: () => {
                if (el.dataset.final) el.textContent = el.dataset.final;
              },
            }),
        });
      });

      /* Parallax */
      all("[data-parallax]").forEach((el) => {
        gsap.to(el, {
          yPercent: Number(el.dataset.parallax) || -12,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });

      /* media: photos unclip from a rounded window, then drift (parallax) while in view */
      anim("media").forEach((el) => {
        const img = el.querySelector("img");
        gsap.set(el, { opacity: 1, clipPath: "inset(10% 8% 10% 8% round 28px)" });
        onEnter(el, () => gsap.to(el, { clipPath: "inset(0% 0% 0% 0% round 28px)", duration: 1.4, ease: "expo.out" }), "top 92%");
        if (img && !el.classList.contains("media-full")) {
          gsap.fromTo(
            img,
            { scale: 1.16, yPercent: -5 },
            { scale: 1.04, yPercent: 5, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }
      });

      /* Marquees: constant pixel speed whatever their length, a boost and lean while
         scrolling, and back to normal shortly after scrolling stops. */
      const tracks = all(".marquee-track");
      if (tracks.length) {
        const setSpeed = () =>
          tracks.forEach((t) => {
            const pxPerSecond = t.closest(".marquee-big") ? 150 : 110;
            // The track holds two copies and animates by -50%, so one loop is half its width.
            t.style.animationDuration = `${Math.max(8, t.scrollWidth / 2 / pxPerSecond)}s`;
          });
        setSpeed();
        window.addEventListener("resize", setSpeed);
        restore.push(() => window.removeEventListener("resize", setSpeed));

        const lean = gsap.quickTo(tracks, "--skew", { duration: 0.4, ease: "power3" });
        const setRate = (rate: number) => tracks.forEach((t) => t.getAnimations().forEach((a) => (a.playbackRate = rate)));
        const settle = gsap.delayedCall(0.18, () => {
          lean(0);
          setRate(1);
        }).pause();
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const v = self.getVelocity();
            lean(gsap.utils.clamp(-8, 8, v / -260));
            setRate(1 + Math.min(Math.abs(v) / 900, 3));
            settle.restart(true);
          },
        });
      }

      /* Pointer-driven: card tilt + spotlight, magnetic buttons */
      if (fine) {
        /* spot: a light that follows the pointer across a whole grid */
        all("[data-spot]").forEach((el) => {
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty("--sx", `${e.clientX - r.left}px`);
            el.style.setProperty("--sy", `${e.clientY - r.top}px`);
          };
          el.addEventListener("pointermove", move);
          restore.push(() => el.removeEventListener("pointermove", move));
        });

        all("[data-tilt]").forEach((el) => {
          const rx = gsap.quickTo(el, "rotationX", { duration: 0.5, ease: "power3" });
          const ry = gsap.quickTo(el, "rotationY", { duration: 0.5, ease: "power3" });
          gsap.set(el, { transformPerspective: 900 });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            const px = (e.clientX - r.left) / r.width;
            const py = (e.clientY - r.top) / r.height;
            ry((px - 0.5) * 12);
            rx((0.5 - py) * 12);
            el.style.setProperty("--mx", `${px * 100}%`);
            el.style.setProperty("--my", `${py * 100}%`);
          };
          const leave = () => {
            rx(0);
            ry(0);
          };
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          restore.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
          });
        });

        all("[data-magnetic]").forEach((el) => {
          const x = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
          const y = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
          const move = (e: PointerEvent) => {
            const r = el.getBoundingClientRect();
            x((e.clientX - r.left - r.width / 2) * 0.3);
            y((e.clientY - r.top - r.height / 2) * 0.4);
          };
          const leave = () => {
            x(0);
            y(0);
          };
          const enter = () => window.dispatchEvent(new Event("particles:shock"));
          el.addEventListener("pointermove", move);
          el.addEventListener("pointerleave", leave);
          if (el.classList.contains("btn-cta")) el.addEventListener("pointerenter", enter);
          restore.push(() => {
            el.removeEventListener("pointermove", move);
            el.removeEventListener("pointerleave", leave);
            el.removeEventListener("pointerenter", enter);
          });
        });
      }
    });

    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => {
      window.clearTimeout(refresh);
      ctx.revert();
      restore.forEach((fn) => fn());
    };
  }, [pathname]);

  return null;
}

/** Wrap each word (and optionally each character) of an element's text in masked spans, keeping nested markup. */
function split(el: HTMLElement, mode: "words" | "chars", restore: (() => void)[]) {
  const original = el.innerHTML;
  restore.push(() => {
    if (el.isConnected) el.innerHTML = original;
  });
  const targets: HTMLElement[] = [];
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  nodes.forEach((node) => {
    const frag = document.createDocumentFragment();
    (node.textContent ?? "").split(/(\s+)/).forEach((part) => {
      if (!part) return;
      if (/^\s+$/.test(part)) {
        frag.append(document.createTextNode(part));
        return;
      }
      const mask = document.createElement("span");
      mask.className = "split-mask";
      if (mode === "words") {
        const inner = document.createElement("span");
        inner.className = "split-word";
        inner.textContent = part;
        mask.append(inner);
        targets.push(inner);
      } else {
        for (const ch of part) {
          const c = document.createElement("span");
          c.className = "split-char";
          c.textContent = ch;
          mask.append(c);
          targets.push(c);
        }
      }
      frag.append(mask);
    });
    node.replaceWith(frag);
  });
  if (!el.getAttribute("aria-label")) el.setAttribute("aria-label", el.textContent ?? "");
  restore.push(() => el.removeAttribute("aria-label"));
  return targets;
}

function formatCount(v: number, el: HTMLElement) {
  const decimals = Number(el.dataset.decimals ?? 0);
  const n = decimals ? v.toFixed(decimals) : Math.round(v).toLocaleString("en-IN");
  return `${el.dataset.prefix ?? ""}${n}${el.dataset.suffix ?? ""}`;
}
