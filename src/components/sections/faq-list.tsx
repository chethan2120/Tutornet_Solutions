"use client";

import { useState } from "react";
import type { FaqGroup } from "@/content/faq";

/** Accordions for one or more FAQ groups; with several groups, tabs switch between them. */
export function FaqList({ groups }: { groups: FaqGroup[] }) {
  const [active, setActive] = useState(groups[0]?.id);
  const tabbed = groups.length > 1;

  return (
    <div className="faq-groups" data-reveal>
      {tabbed && (
        <div className="faq-tabs" role="tablist" aria-label="FAQ topics">
          {groups.map((g) => (
            <button
              key={g.id}
              type="button"
              role="tab"
              id={`faq-tab-${g.id}`}
              aria-controls={`faq-panel-${g.id}`}
              aria-selected={active === g.id}
              className={`chip chip-btn${active === g.id ? " is-active" : ""}`}
              onClick={() => setActive(g.id)}
            >
              {g.group}
              <span className="faq-count">{g.items.length}</span>
            </button>
          ))}
        </div>
      )}
      {groups.map((g) => (
        <div
          key={g.id}
          id={`faq-panel-${g.id}`}
          role={tabbed ? "tabpanel" : undefined}
          aria-labelledby={tabbed ? `faq-tab-${g.id}` : undefined}
          hidden={tabbed && active !== g.id}
          className="faq-panel"
        >
          {g.items.map((it, i) => (
            <details key={it.q} className="faq-item" name={`faq-${g.id}`} open={i === 0}>
              <summary>
                <span className="faq-num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="faq-q">{it.q}</span>
                <span className="faq-icon" aria-hidden="true" />
              </summary>
              <p className="faq-a">{it.a}</p>
            </details>
          ))}
        </div>
      ))}
    </div>
  );
}
