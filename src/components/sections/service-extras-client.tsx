"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { media } from "@/content/media";
import type { AiTraining, LoopStage } from "@/content/service-details";
import { contactHref, setupKey } from "@/config/site";

/* Small line glyphs for each Learning Loop stage. */
export function StageGlyph({ icon }: { icon: LoopStage["icon"] }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="stage-glyph">
      {icon === "train" && (
        <g {...common}>
          <rect x="8" y="10" width="32" height="28" rx="4" />
          <path d="M14 18h20M14 24h14M14 30h18" />
          <circle cx="36" cy="30" r="2" fill="currentColor" />
        </g>
      )}
      {icon === "guide" && (
        <g {...common}>
          <path d="M10 12h28v18H22l-8 7v-7h-4z" />
          <path d="M16 19h16M16 24h10" />
        </g>
      )}
      {icon === "refine" && (
        <g {...common}>
          <rect x="7" y="12" width="15" height="22" rx="3" />
          <rect x="26" y="12" width="15" height="22" rx="3" />
          <path d="M11 29l3 3 5-6" />
          <path d="M30 26l7 7M37 26l-7 7" />
        </g>
      )}
      {icon === "measure" && (
        <g {...common}>
          <path d="M8 38h32" />
          <rect x="11" y="26" width="6" height="12" rx="1.5" />
          <rect x="21" y="18" width="6" height="20" rx="1.5" />
          <rect x="31" y="10" width="6" height="28" rx="1.5" />
        </g>
      )}
    </svg>
  );
}

const num = (i: number) => String(i + 1).padStart(2, "0");

/** The four-stage loop: a ring of stages on the left, the chosen stage's detail on the right. */
export function LearningLoop({ stages }: { stages: LoopStage[] }) {
  const [active, setActive] = useState(0);
  const s = stages[active];
  // Node positions around the ring: top, right, bottom, left.
  const pos = [
    [160, 34],
    [286, 160],
    [160, 286],
    [34, 160],
  ];

  return (
    <div className="loop" data-reveal>
      <div className="loop-ring">
        <svg viewBox="0 0 320 320" aria-hidden="true">
          <circle className="loop-track" cx="160" cy="160" r="126" />
          <circle className="loop-run" cx="160" cy="160" r="126" />
          {[45, 135, 225, 315].map((a) => {
            const r = (a * Math.PI) / 180;
            const x = 160 + 126 * Math.sin(r);
            const y = 160 - 126 * Math.cos(r);
            return <path key={a} className="loop-arrow" d="M-5 -5 L4 0 L-5 5" transform={`translate(${x} ${y}) rotate(${a})`} />;
          })}
        </svg>
        <div className="loop-core">
          <span className="label">AI model</span>
          <strong>{s.step}</strong>
        </div>
        {stages.map((st, i) => (
          <button
            key={st.id}
            type="button"
            className={`loop-node${i === active ? " is-active" : ""}`}
            style={{ left: `${(pos[i][0] / 320) * 100}%`, top: `${(pos[i][1] / 320) * 100}%` }}
            aria-pressed={i === active}
            aria-controls="loop-panel"
            onClick={() => setActive(i)}
          >
            <StageGlyph icon={st.icon} />
            <span>{st.step}</span>
          </button>
        ))}
      </div>

      <article id="loop-panel" className="card loop-panel" aria-live="polite" key={s.id}>
        <div className="loop-panel-head">
          <span className="chip chip-accent">
            {num(active)} / {s.step}
          </span>
          <span className="loop-panel-art">
            <StageGlyph icon={s.icon} />
          </span>
        </div>
        <h3>{s.title}</h3>
        {s.full && <p className="loop-full">{s.full}</p>}
        <p className="loop-quote">&ldquo;{s.quote.replace(/\.$/, "")}&rdquo;</p>
        <Image className="loop-img" src={media[s.image].src} alt={media[s.image].alt} width={media[s.image].w} height={media[s.image].h} sizes="(max-width: 960px) 100vw, 640px" />
        <div className="loop-block">
          <p className="label">Use cases</p>
          <ul className="tick-list is-accent">
            {s.uses.map((u) => (
              <li key={u}>{u}</li>
            ))}
          </ul>
        </div>
        <div className="loop-block">
          <p className="label">{s.examplesLabel}</p>
          <div className="tag-cloud">
            {s.examples.map((e) => (
              <span key={e} className="chip">
                {e}
              </span>
            ))}
          </div>
        </div>
        <div className="loop-block">
          <p className="label">Possible deliverables</p>
          <p className="loop-deliver">{s.deliverables.join(" · ")}</p>
        </div>
        <div className="loop-steps" role="group" aria-label="Loop stages">
          {stages.map((st, i) => (
            <button key={st.id} type="button" aria-label={`${st.step}: ${st.title}`} aria-pressed={i === active} className={i === active ? "is-active" : undefined} onClick={() => setActive(i)} />
          ))}
        </div>
      </article>
    </div>
  );
}

/** "Your Model. Your Requirements.": pick options per variable and send the setup as an enquiry. */
export function ProjectConfig({ config }: { config: AiTraining["config"] }) {
  const [picked, setPicked] = useState<Record<string, string[]>>({});
  const toggle = (group: string, opt: string) =>
    setPicked((p) => {
      const cur = p[group] ?? [];
      return { ...p, [group]: cur.includes(opt) ? cur.filter((o) => o !== opt) : [...cur, opt] };
    });
  const chosen = config.groups.filter((g) => picked[g.code]?.length);
  const body = chosen.map((g) => `${g.name}: ${picked[g.code].join(", ")}`).join("\n");
  // Hand the picked options to the contact form, which fills them into "Details".
  const carry = () => {
    try {
      if (body) sessionStorage.setItem(setupKey, JSON.stringify({ enquiry: "Start a project", service: "AI Training & Evaluation", message: `${body}\n` }));
      else sessionStorage.removeItem(setupKey);
    } catch {}
  };

  return (
    <div className="card config-card" data-reveal>
      <div className="config-top">
        <span className="chip chip-accent">{config.label}</span>
        <span className="label">Tutornet / AI Lab</span>
      </div>
      <ol className="config-list">
        {config.groups.map((g) => (
          <li key={g.code} className="config-row">
            <p className="config-code">
              {g.code} — {g.name}
            </p>
            <h3>{g.question}</h3>
            <div className="tag-cloud" role="group" aria-label={g.name}>
              {g.options.map((o) => {
                const on = picked[g.code]?.includes(o) ?? false;
                return (
                  <button key={o} type="button" aria-pressed={on} className={`chip chip-btn config-opt${on ? " is-active" : ""}`} onClick={() => toggle(g.code, o)}>
                    {o}
                  </button>
                );
              })}
            </div>
          </li>
        ))}
      </ol>
      <div className="config-foot">
        <p className="muted" aria-live="polite">
          {chosen.length ? `${chosen.reduce((n, g) => n + picked[g.code].length, 0)} requirements selected` : "Select the options that fit your project"}
        </p>
        <Link className={`btn ${chosen.length ? "btn-cta" : "btn-ghost"}`} href={contactHref} onClick={carry} data-magnetic>
          Discuss this setup <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
