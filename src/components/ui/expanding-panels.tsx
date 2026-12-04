"use client";

import { useState } from "react";
import Image from "next/image";
import { media, type MediaKey } from "@/content/media";

export type PanelItem = { id: string; name: string; glyph: string; topics: string[]; image?: MediaKey };

/**
 * Expanding cards (after 21st.dev "Expanding Cards" by Vaibhav Kumar Singh). A row of tall panels
 * where one is open at a time: hovering, focusing or clicking a panel widens it to show its topics
 * while the rest fold down to a slim strip with a vertical title. Stacks vertically on phones.
 * Every panel's topics stay in the markup, so nothing is hidden from search or screen readers.
 */
export function ExpandingPanels({ items, label }: { items: PanelItem[]; label: string }) {
  const [open, setOpen] = useState(0);
  return (
    <ol className="xp" aria-label={label}>
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <li key={it.id} className={`xp-panel${isOpen ? " is-open" : ""}`} onMouseEnter={() => {
              // Hover opens panels only in the side-by-side layout; stacked rows would shift under the pointer.
              if (window.matchMedia("(min-width: 1025px)").matches) setOpen(i);
            }}>
            {it.image && (
              <Image className="xp-bg" src={media[it.image].src} alt="" fill sizes="(max-width: 1024px) 100vw, 55vw" />
            )}
            <span className="xp-glyph" aria-hidden="true">
              {it.glyph}
            </span>
            <span className="xp-num" aria-hidden="true">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="xp-spine" aria-hidden="true">
              {it.name}
            </span>
            <div className="xp-body">
              <h3>
                <button type="button" className="xp-btn" aria-expanded={isOpen} aria-controls={`xp-${it.id}`} onClick={() => setOpen(i)} onFocus={() => setOpen(i)}>
                  {it.name}
                </button>
              </h3>
              <ul id={`xp-${it.id}`} className="xp-topics">
                {it.topics.map((t, j) => (
                  <li key={t} className="chip" style={{ ["--j" as string]: j } as React.CSSProperties}>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
