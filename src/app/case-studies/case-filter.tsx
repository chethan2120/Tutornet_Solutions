"use client";

import { useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { CaseStudy } from "@/content/case-studies";
import { CaseCard } from "@/components/shared/ui";

const filters = [
  { id: "all", label: "All" },
  { id: "ai-ml", label: "AI / ML" },
  { id: "edtech", label: "EdTech" },
  { id: "localization", label: "Localization" },
] as const;

export function CaseFilter({ studies }: { studies: CaseStudy[] }) {
  const [active, setActive] = useState<(typeof filters)[number]["id"]>("all");
  const shown = active === "all" ? studies : studies.filter((s) => s.industry === active);

  const choose = (id: typeof active) => {
    setActive(id);
    requestAnimationFrame(() => {
      gsap.set(".case-grid [data-reveal]", { opacity: 1, y: 0 });
      ScrollTrigger.refresh();
    });
  };

  return (
    <>
      <div className="filter-row" role="group" aria-label="Filter case studies by industry">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`chip chip-btn${active === f.id ? " is-active" : ""}`}
            aria-pressed={active === f.id}
            onClick={() => choose(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>
      <div className="card-grid case-grid" aria-live="polite">
        {shown.map((c) => (
          <CaseCard key={c.slug} study={c} />
        ))}
      </div>
    </>
  );
}
