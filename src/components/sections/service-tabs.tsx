"use client";

import { useId, useState, type ReactNode } from "react";

/** Pill tabs that switch between panels. Arrow keys move between tabs. */
export function Tabs({ label, tabs, className }: { label: string; tabs: { id: string; tab: string; content: ReactNode }[]; className?: string }) {
  const [active, setActive] = useState(tabs[0]?.id);
  const uid = useId();

  const onKey = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    const i = tabs.findIndex((t) => t.id === active);
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
    setActive(next.id);
    document.getElementById(`${uid}-tab-${next.id}`)?.focus();
  };

  return (
    <div className={`svc-tabs${className ? ` ${className}` : ""}`}>
      <div className="svc-tablist" role="tablist" aria-label={label} onKeyDown={onKey}>
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            id={`${uid}-tab-${t.id}`}
            aria-controls={`${uid}-panel-${t.id}`}
            aria-selected={active === t.id}
            tabIndex={active === t.id ? 0 : -1}
            className={`chip chip-btn${active === t.id ? " is-active" : ""}`}
            onClick={() => setActive(t.id)}
          >
            {t.tab}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          id={`${uid}-panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`${uid}-tab-${t.id}`}
          hidden={active !== t.id}
          className="svc-panel"
        >
          {t.content}
        </div>
      ))}
    </div>
  );
}

/** A street scene that switches between the raw input and its annotated version. */
export function AnnotationToggle() {
  const [annotated, setAnnotated] = useState(true);
  return (
    <div className="anno-view">
      <div className="anno-switch" role="group" aria-label="Annotation view">
        <button type="button" aria-pressed={!annotated} className={!annotated ? "is-active" : undefined} onClick={() => setAnnotated(false)}>
          Raw Image
        </button>
        <button type="button" aria-pressed={annotated} className={annotated ? "is-active" : undefined} onClick={() => setAnnotated(true)}>
          Annotated
        </button>
      </div>
      <figure className={`anno-scene${annotated ? " is-annotated" : ""}`}>
        <svg viewBox="0 0 640 300" role="img" aria-label={annotated ? "Street scene with a car and a pedestrian in bounding boxes and the road shaded as a segmented region" : "Street scene with a car, a pedestrian and the road, before annotation"}>
          <defs>
            <linearGradient id="anno-sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--brand)" stopOpacity="0.35" />
              <stop offset="1" stopColor="var(--panel-solid)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="640" height="300" fill="url(#anno-sky)" />
          {/* Buildings */}
          {[
            [20, 40, 70, 130], [96, 70, 56, 100], [160, 24, 80, 146], [420, 50, 70, 120], [500, 20, 60, 150], [566, 64, 60, 106],
          ].map(([x, y, w, h], i) => (
            <g key={i}>
              <rect className="anno-bldg" x={x} y={y} width={w} height={h} />
              {Array.from({ length: Math.floor(h / 26) }, (_, r) => (
                <rect key={r} className="anno-win" x={x + 10} y={y + 12 + r * 26} width={w - 20} height="8" />
              ))}
            </g>
          ))}
          {/* Road */}
          <path className="anno-road" d="M0 300 L250 170 H390 L640 300Z" />
          <path className="anno-lane" d="M320 176v18M320 206v24M320 244v32" />
          <path className="anno-kerb" d="M0 300 L250 170M640 300 L390 170" />
          {/* Car */}
          <g className="anno-car">
            <path d="M362 232l16-30h86l22 30v26H362z" />
            <path className="anno-glass" d="M386 208h70l14 20h-96z" />
            <circle cx="392" cy="258" r="13" />
            <circle cx="458" cy="258" r="13" />
          </g>
          {/* Pedestrian */}
          <g className="anno-person">
            <circle cx="214" cy="172" r="9" />
            <path d="M214 182v40M214 194l-14 16M214 194l14 14M214 222l-12 30M214 222l12 30" />
          </g>
          {/* Annotation layer */}
          <g className="anno-layer">
            <path className="anno-seg" d="M0 300 L250 170 H390 L640 300Z" />
            <rect className="anno-box" x="354" y="196" width="142" height="80" />
            <rect className="anno-tag" x="354" y="176" width="124" height="20" />
            <text className="anno-tag-t" x="361" y="190">Car 01 · Vehicle</text>
            <rect className="anno-box" x="192" y="156" width="44" height="100" />
            <rect className="anno-tag" x="150" y="136" width="146" height="20" />
            <text className="anno-tag-t" x="157" y="150">Person 01 · Pedestrian</text>
            <rect className="anno-tag is-seg" x="268" y="278" width="104" height="18" />
            <text className="anno-tag-t" x="275" y="291">Road Surface</text>
          </g>
        </svg>
        <figcaption>
          <span className="chip">{annotated ? "Annotated output" : "Original image"}</span>
          <span className="muted">{annotated ? "Bounding boxes and road segmentation applied" : "Raw visual input before annotation"}</span>
        </figcaption>
      </figure>
    </div>
  );
}
