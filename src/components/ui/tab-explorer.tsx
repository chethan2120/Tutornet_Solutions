"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import gsap from "gsap";

export type ExplorerItem = { id: string; name: string; sub?: string; panel: ReactNode };

/**
 * Vertical tab explorer (after 21st.dev animated / sliding tabs): a list of topics with an
 * animated highlight bar on the left and a panel that wipes in on the right. Becomes a horizontal
 * scroller of tabs on small screens. Full keyboard support (arrows, Home, End).
 */
export function TabExplorer({ items, label }: { items: ExplorerItem[]; label: string }) {
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const panels = useRef<(HTMLDivElement | null)[]>([]);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const el = panels.current[active];
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const kids = el.querySelectorAll(":scope > *");
    const tl = gsap.timeline();
    tl.fromTo(el, { clipPath: "inset(0 0 100% 0 round 28px)" }, { clipPath: "inset(0 0 0% 0 round 28px)", duration: 0.7, ease: "expo.out", clearProps: "clipPath" });
    tl.fromTo(kids, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.6, ease: "power3.out", stagger: 0.06, clearProps: "transform" }, 0.08);
    return () => {
      tl.kill();
    };
  }, [active]);

  const select = (i: number, focus = false) => {
    const n = (i + items.length) % items.length;
    setActive(n);
    if (focus) tabs.current[n]?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const map: Record<string, number> = { ArrowDown: active + 1, ArrowRight: active + 1, ArrowUp: active - 1, ArrowLeft: active - 1, Home: 0, End: items.length - 1 };
    if (e.key in map) {
      e.preventDefault();
      select(map[e.key], true);
    }
  };

  return (
    <div className="tx">
      <div className="tx-tabs" role="tablist" aria-label={label} aria-orientation="vertical" onKeyDown={onKey}>
        {items.map((it, i) => (
          <button
            key={it.id}
            ref={(b) => {
              tabs.current[i] = b;
            }}
            id={`tx-tab-${it.id}`}
            role="tab"
            type="button"
            aria-selected={i === active}
            aria-controls={`tx-panel-${it.id}`}
            tabIndex={i === active ? 0 : -1}
            className={`tx-tab${i === active ? " is-active" : ""}`}
            onClick={() => select(i)}
          >
            <span className="tx-num">{String(i + 1).padStart(2, "0")}</span>
            <span className="tx-name">{it.name}</span>
            {it.sub && <span className="tx-sub">{it.sub}</span>}
          </button>
        ))}
      </div>
      {/* Every panel stays in the HTML (for search engines and no-JS); only the active one shows. */}
      {items.map((it, i) => (
        <div
          key={it.id}
          ref={(d) => {
            panels.current[i] = d;
          }}
          id={`tx-panel-${it.id}`}
          role="tabpanel"
          aria-labelledby={`tx-tab-${it.id}`}
          className="tx-panel card"
          tabIndex={0}
          hidden={i !== active}
        >
          {it.panel}
        </div>
      ))}
    </div>
  );
}
