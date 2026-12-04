"use client";

import Image from "next/image";
import { useId, useState, type ReactNode } from "react";
import { media } from "@/content/media";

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
        <div className="anno-frame">
          <Image src={media.annotationOutput.src} alt={media.annotationOutput.alt} width={media.annotationOutput.w} height={media.annotationOutput.h} sizes="(max-width: 960px) 100vw, 60vw" />
          <div className="anno-layer">
            <svg className="anno-road-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <polygon points="0,100 6,84 38,70 62,70 94,84 100,100" />
            </svg>
            <span className="anno-mark anno-person"><span className="anno-tag">Person 01 · Pedestrian</span></span>
            <span className="anno-mark anno-car"><span className="anno-tag">Car 01 · Vehicle</span></span>
            <span className="anno-tag anno-road-tag">Road Surface</span>
          </div>
        </div>
        <figcaption>
          <span className="chip">{annotated ? "Annotated output" : "Original image"}</span>
          <span className="muted">{annotated ? "Bounding boxes and road segmentation applied" : "Raw visual input before annotation"}</span>
        </figcaption>
      </figure>
    </div>
  );
}
