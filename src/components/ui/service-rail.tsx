"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { jumpToY } from "@/lib/scroll";
import { media, type MediaKey } from "@/content/media";

gsap.registerPlugin(ScrollTrigger);

export type RailItem = { title: string; body: string; group: string; groupClass?: string; image?: MediaKey };

/** Small decorative scene per focus area, drawn with CSS (see .hs-art in globals.css). */
function Art({ kind }: { kind: string }) {
  if (kind === "doc")
    return (
      <span className="hs-art hs-art-doc" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
    );
  if (kind === "play")
    return (
      <span className="hs-art hs-art-play" aria-hidden="true">
        <span className="hs-play" />
        <span className="hs-scrub" />
      </span>
    );
  return (
    <span className="hs-art hs-art-check" aria-hidden="true">
      <span />
      <span />
      <span />
    </span>
  );
}

/**
 * Pinned horizontal service rail (after 21st.dev "Horizontal Scroll" by UI Layouts). When the
 * rail reaches the top of the screen it pins, and scrolling down slides the cards sideways;
 * each card swings in from a slight 3D turn as it enters. A filter bar above narrows the set,
 * re-measures the rail and returns to its first card. Phones and reduced motion get a plain
 * swipeable row with snap points instead of the pin.
 */
export function ServiceRail({ items, groups, label, art }: { items: RailItem[]; groups: { name: string; className?: string }[]; label: string; art: Record<string, "doc" | "play" | "check"> }) {
  const [filter, setFilter] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const progress = useRef<HTMLSpanElement>(null);
  const pinStart = useRef<number | null>(null);
  const first = useRef(true);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  const shown = items.filter((it) => !filter || it.group === filter);
  const pad = (n: number) => String(n).padStart(2, "0");

  useLayoutEffect(() => {
    const el = track.current;
    const st = stage.current;
    if (!el || !st) return;
    const cards = (Array.from(el.children) as HTMLElement[]).filter((c) => !c.hidden);
    const total = cards.length;
    const setCount = (p: number) => {
      const i = Math.min(total, Math.max(1, Math.round(p * (total - 1)) + 1));
      if (counter.current) counter.current.textContent = `${pad(i)} / ${pad(total)}`;
      if (progress.current) progress.current.style.transform = `scaleX(${total > 1 ? p : 1})`;
    };
    setCount(0);

    const mm = gsap.matchMedia();
    mm.add({ wide: "(min-width: 761px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" }, (c) => {
      const { wide, reduce } = c.conditions as { wide: boolean; reduce: boolean };
      // Cards arriving after a filter change (not on first paint, where MotionProvider-style reveal is enough).
      if (!first.current && !reduce) gsap.fromTo(cards, { y: 50, opacity: 0, rotateY: -12 }, { y: 0, opacity: 1, rotateY: 0, duration: 0.7, ease: "power3.out", stagger: 0.06 });
      if (!wide) {
        // Swipe row: keep the counter in step with the native horizontal scroll.
        pinStart.current = null;
        const onScroll = () => {
          const max = el.scrollWidth - el.clientWidth;
          setCount(max > 0 ? el.scrollLeft / max : 0);
        };
        el.addEventListener("scroll", onScroll, { passive: true });
        return () => el.removeEventListener("scroll", onScroll);
      }
      const distance = () => Math.max(0, el.scrollWidth - el.clientWidth);
      // Pin just below the sticky section nav (or the site header when there is no nav).
      // Uses the nav's sticky top plus its height, so it is right even before the nav has stuck.
      const pinOffset = () => {
        const nav = document.querySelector<HTMLElement>(".snav");
        const inner = nav?.querySelector<HTMLElement>(".snav-inner");
        if (!nav || !inner) return 120;
        return Math.round((parseFloat(getComputedStyle(nav).top) || 0) + inner.offsetHeight + 18);
      };
      if (distance() < 8) {
        pinStart.current = null;
        return; // Everything already fits: no need to pin.
      }
      const tween = gsap.to(el, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: st,
          pin: true,
          start: () => `top ${pinOffset()}px`,
          end: () => `+=${distance()}`,
          scrub: 0.8,
          invalidateOnRefresh: true,
          anticipatePin: 1,
          onUpdate: (self) => setCount(self.progress),
          onRefresh: (self) => (pinStart.current = self.start),
        },
      });
      cards.forEach((card) => {
        const inner = card.querySelector(".hs-inner");
        if (!inner) return;
        gsap.fromTo(
          inner,
          { rotateY: -24, scale: 0.88, opacity: 0.35 },
          { rotateY: 0, scale: 1, opacity: 1, ease: "none", scrollTrigger: { trigger: card, containerAnimation: tween, start: "left right", end: "left 62%", scrub: true } },
        );
      });
    });

    // After a filter change, measure again and go back to the first card of the new set. The
    // stage sits at the same spot on screen whenever it is pinned, so an instant jump is seamless.
    if (!first.current) {
      ScrollTrigger.refresh();
      if (pinStart.current !== null && window.scrollY > pinStart.current) {
        jumpToY(pinStart.current);
        ScrollTrigger.update();
      }
      el.scrollLeft = 0;
      setCount(0);
    }
    first.current = false;

    const btn = bar.current?.querySelector<HTMLButtonElement>("button[aria-pressed='true']");
    if (btn) setPill({ x: btn.offsetLeft, w: btn.offsetWidth });
    return () => mm.revert();
  }, [filter]);

  const options = [{ name: null as string | null, className: "", count: items.length }, ...groups.map((g) => ({ name: g.name as string | null, className: g.className ?? "", count: items.filter((i) => i.group === g.name).length }))];

  return (
    <div ref={root} className="hs">
      <div ref={stage} className="hs-stage">
        <div className="hs-head">
          <div ref={bar} className="ffg-bar hs-bar" role="group" aria-label={`Filter ${label}`}>
            {pill && <span className="ffg-pill" aria-hidden="true" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} />}
            {options.map((o) => (
              <button key={o.name ?? "all"} type="button" className={`ffg-btn ${o.className}`} aria-pressed={filter === o.name} onClick={() => setFilter(o.name)}>
                {o.name && <span className="focus-dot" aria-hidden="true" />}
                {o.name ?? "All services"}
                <span className="ffg-count">{o.count}</span>
              </button>
            ))}
          </div>
          <p className="hs-meta" aria-hidden="true">
            <span ref={counter}>01 / {pad(shown.length)}</span>
            <span className="hs-progress">
              <span ref={progress} />
            </span>
          </p>
        </div>
        <p className="sr-only" aria-live="polite">
          {filter ? `Showing ${shown.length} ${filter} services` : `Showing all ${items.length} services`}
        </p>
        <ul ref={track} className="hs-track" aria-label={label}>
          {items.map((it, i) => (
            <li key={it.title} className={`hs-card ${it.groupClass ?? ""}`} hidden={!!filter && it.group !== filter}>
              <div className="hs-inner">
                <span className="hs-top">
                  <span className="focus-tag">
                    <span className="focus-dot" aria-hidden="true" />
                    {it.group}
                  </span>
                  <span className="hs-code">{pad(i + 1)}</span>
                </span>
                {it.image ? (
                  <Image className="hs-photo" src={media[it.image].src} alt="" width={media[it.image].w} height={media[it.image].h} sizes="380px" />
                ) : (
                  <Art kind={art[it.group] ?? "doc"} />
                )}
                <h3>{it.title}</h3>
                <p>{it.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
