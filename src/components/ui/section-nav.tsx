"use client";

import { useEffect, useRef, useState } from "react";
import { scrollToElement } from "@/lib/scroll";

export type NavItem = { id: string; label: string };

/**
 * Sticky in-page section bar with scroll-spy: a sliding pill marks the section in view,
 * and a hairline under the bar shows how far through the page you are.
 */
export function SectionNav({ items, label = "On this page" }: { items: NavItem[]; label?: string }) {
  const [active, setActive] = useState(items[0]?.id);
  const list = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);

  // Scroll-spy: the last section whose top has passed 40% of the viewport is current.
  useEffect(() => {
    const targets = items.map((i) => document.getElementById(i.id)).filter((x): x is HTMLElement => !!x);
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let current = targets[0]?.id;
      for (const t of targets) if (t.getBoundingClientRect().top <= line) current = t.id;
      setActive(current);
      const first = targets[0]?.getBoundingClientRect().top ?? 0;
      const last = targets[targets.length - 1];
      const end = last ? last.getBoundingClientRect().bottom : 1;
      const p = Math.min(1, Math.max(0, (line - first) / Math.max(1, end - first)));
      bar.current?.style.setProperty("--nav-progress", p.toFixed(4));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [items]);

  // Move the pill under the active link and keep it scrolled into view on narrow screens.
  useEffect(() => {
    const ul = list.current;
    const a = ul?.querySelector<HTMLAnchorElement>(`a[href="#${active}"]`);
    if (!ul || !a) return;
    setPill({ x: a.offsetLeft, w: a.offsetWidth });
    const left = a.offsetLeft - ul.clientWidth / 2 + a.offsetWidth / 2;
    ul.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  const go = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    scrollToElement(el);
    history.replaceState(null, "", `#${id}`);
  };

  if (items.length < 2) return null;
  return (
    <nav ref={bar} className="snav" aria-label={label}>
      <div className="container snav-inner">
        <span className="snav-label" aria-hidden="true">
          {label}
        </span>
        <div ref={list} className="snav-track">
          {pill && <span className="snav-pill" aria-hidden="true" style={{ transform: `translateX(${pill.x}px)`, width: pill.w }} />}
          <ul className="snav-list">
          {items.map((it) => (
            <li key={it.id}>
              <a href={`#${it.id}`} className={it.id === active ? "is-active" : undefined} aria-current={it.id === active ? "location" : undefined} onClick={(e) => go(e, it.id)}>
                {it.label}
              </a>
            </li>
          ))}
          </ul>
        </div>
        <span className="snav-progress" aria-hidden="true" />
      </div>
    </nav>
  );
}
