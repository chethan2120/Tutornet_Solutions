import type { AiTraining, OtsDatasets } from "@/content/service-details";
import { site } from "@/config/site";
import { SectionHead } from "@/components/shared/ui";
import { Tabs } from "@/components/sections/service-tabs";
import { LearningLoop, ProjectConfig } from "@/components/sections/service-extras-client";

const mail = (subject: string, body = "") =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

const icon = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

function Glyph({ name }: { name: "video" | "audio" | "home" | "building" | "wave" | "buy" | "sell" | "people" | "health" | "play" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="ots-glyph">
      <g {...icon}>
        {name === "video" && (
          <>
            <rect x="3" y="6" width="13" height="12" rx="2" />
            <path d="M16 10l5-3v10l-5-3" />
          </>
        )}
        {name === "audio" && <path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2" />}
        {name === "wave" && <path d="M5 10v4M9 7v10M13 9v6M17 6v12M21 11v2" />}
        {name === "home" && <path d="M4 11l8-7 8 7M6 9.5V20h12V9.5M10 20v-6h4v6" />}
        {name === "building" && <path d="M5 21V5l8-2v18M13 9h6v12M8 8h2M8 12h2M8 16h2M16 13h1M16 17h1M3 21h18" />}
        {name === "buy" && (
          <>
            <ellipse cx="12" cy="6" rx="7" ry="3" />
            <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12c0 1.7 3.1 3 7 3s7-1.3 7-3" />
          </>
        )}
        {name === "sell" && <path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9a3.5 3.5 0 0 1 .5 7M12 20v-8M9 15l3-3 3 3" />}
        {name === "people" && <path d="M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 5.2a3 3 0 0 1 0 5.6M18 14.5c1.8.8 3 2.9 3 5.5" />}
        {name === "health" && <path d="M6 3v6a4 4 0 0 0 8 0V3M10 13v2a5 5 0 0 0 10 0v-2M20 13a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />}
        {name === "play" && (
          <>
            <circle cx="12" cy="12" r="9" />
            <path d="M10 8.5l5 3.5-5 3.5z" />
          </>
        )}
      </g>
    </svg>
  );
}

/* ------------------------------------------------------- AI Training & Evaluation */

/** The Learning Loop sits under the intro heading. */
export function AiTrainingLoop({ data }: { data: AiTraining }) {
  return (
    <>
      <h3 className="svc-subhead">{data.loop.title}</h3>
      <p className="muted svc-sublead">{data.loop.lead}</p>
      <LearningLoop stages={data.loop.stages} />
    </>
  );
}

export function AiTrainingSections({ data, title }: { data: AiTraining; title: string }) {
  const { workspace: w, config, console: c } = data;
  return (
    <>
      <section className="section" id="workspace" data-section data-shape="rings" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="svc-workspace">
        <div className="container">
          <SectionHead label={w.label} title={<span id="svc-workspace">{w.title}</span>} />
          <div className="card eval-card" data-reveal>
            <p className="label">{w.instructionLabel}</p>
            <p className="eval-prompt">{w.instruction}</p>
            <div className="eval-grid" data-anim="alt">
              {w.responses.map((r) => (
                <article key={r.name} className={`eval-resp is-${r.tone}`}>
                  <span className="eval-badge">{r.name}</span>
                  <p className="eval-text">{r.text}</p>
                  <div className="eval-review">
                    <h4>Review</h4>
                    <p>{r.review}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="eval-note">{w.note}</p>
          </div>
        </div>
      </section>

      <section className="section" id="configure" data-section data-shape="lattice" data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby="svc-config">
        <div className="container">
          <SectionHead label={title} title={<span id="svc-config">{config.title}</span>} lead={config.lead} />
          <ProjectConfig config={config} />
        </div>
      </section>

      <section className="section" id="console" data-section data-shape="network" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="svc-console">
        <div className="container">
          <SectionHead label={c.label} title={<span id="svc-console">{c.title}</span>} />
          <div className="card svc-tabs-card console-card" data-reveal>
            <div className="console-top">
              <span className="label">AI Quality Control / {String(c.items.length).padStart(2, "0")} Modules</span>
              <span className="chip console-live">Evaluation Layers</span>
            </div>
            <Tabs
              label="Evaluation modules"
              className="console-tabs"
              tabs={c.items.map((it) => ({
                id: it.code,
                tab: it.code,
                content: (
                  <div className="console-panel">
                    <h3>{it.title}</h3>
                    <p className="console-q">{it.question}</p>
                    <p className="label">Evaluation focus</p>
                    <div className="tag-cloud">
                      {it.focus.map((f) => (
                        <span key={f} className="chip chip-accent">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                ),
              }))}
            />
            <div className="console-foot">
              <span>Human-led review</span>
              <span>Quality evaluation</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ OTS Datasets */

export function OtsSections({ data: d, title }: { data: OtsDatasets; title: string }) {
  const e = d.egocentric;
  const a = d.audioSamples;
  return (
    <>
      <section className="section" id="ots-categories" data-section data-shape="clusters" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="ots-cat">
        <div className="container">
          <SectionHead label={title} title={<span id="ots-cat">{d.categories.title}</span>} />
          <div className="card-grid card-grid-2" data-anim="tilt">
            {d.categories.items.map((c) => (
              <article key={c.title} className="card ots-cat" data-tilt>
                <span className="ots-icon">
                  <Glyph name={c.icon} />
                </span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="chips">
                  {c.tags.map((t) => (
                    <span key={t} className="chip chip-accent">
                      {t}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="egocentric" data-section data-shape="rings" data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby="ots-ego">
        <div className="container">
          <SectionHead label="Egocentric video" title={<span id="ots-ego">{e.title}</span>} />
          <div className="ego-grid" data-anim="curtain">
            <div className="card">
              <p className="label">Available Environments</p>
              <ul className="ego-envs">
                {e.environments.map((env, i) => (
                  <li key={env.name}>
                    <span className="ots-icon is-sm">
                      <Glyph name={i === 0 ? "home" : "building"} />
                    </span>
                    <div>
                      <h3>{env.name}</h3>
                      <p>{env.body}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card">
              <p className="label">Capture Configurations</p>
              <ul className="tick-list is-accent">
                {e.capture.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
            <div className="card ego-specs">
              <p className="label">Dataset Specifications</p>
              <div className="tag-cloud">
                {e.specs.map((s) => (
                  <span key={s} className="chip">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <h3 className="svc-subhead">{e.samples.title}</h3>
          <div className="card sample-board" data-reveal>
            {e.samples.groups.map((g) => (
              <div key={g.label} className="sample-board-group">
                <p className="sample-board-label">{g.label}</p>
                <ul className="sample-board-items">
                  {g.items.map((it) => (
                    <li key={it.name}>
                      <span className="ots-icon is-sm">
                        <Glyph name={it.icon} />
                      </span>
                      <h4>{it.name}</h4>
                      {it.href ? (
                        <a className="sample-link" href={it.href} target="_blank" rel="noopener noreferrer" aria-label={`View the ${it.name} sample`}>
                          View Sample <span aria-hidden="true">→</span>
                        </a>
                      ) : (
                        <a className="sample-link" href={mail(`Sample request: egocentric video (${it.name})`)} aria-label={`Request the ${it.name} sample`}>
                          Request Sample <span aria-hidden="true">→</span>
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="audio" data-section data-shape="wave" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="ots-audio">
        <div className="container">
          <SectionHead label="Speech & audio" title={<span id="ots-audio">{d.audio.title}</span>} />
          <div className="audio-grid" data-anim="alt">
            <div className="card">
              <p className="label">Recording Types</p>
              <p className="audio-types">{d.audio.recordingTypes}</p>
              <p className="chip chip-accent audio-lang">{d.audio.languages}</p>
              <p className="label audio-domain-label">Domain-Specific Audio</p>
              <div className="tag-cloud">
                {d.audio.domains.map((x) => (
                  <span key={x} className="chip">
                    {x}
                  </span>
                ))}
              </div>
            </div>
            <div className="card">
              <p className="label">{d.delivery.title}</p>
              <table className="anno-table delivery-table">
                <thead>
                  <tr>
                    <th scope="col">Component</th>
                    <th scope="col">Delivery Format</th>
                  </tr>
                </thead>
                <tbody>
                  {d.delivery.rows.map((r) => (
                    <tr key={r.component}>
                      <td>{r.component}</td>
                      <td>{r.format}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="card tree-card">
              <p className="label">{d.tree.title}</p>
              <pre className="tree" aria-label="Folder structure of a sample audio dataset delivery">
                {d.tree.lines.map((l) => {
                  const m = l.match(/^([│├└─\s]*)(.*)$/)!;
                  return (
                    <span key={l} className="tree-line">
                      <span className="tree-branch">{m[1]}</span>
                      <span className={m[2].endsWith("/") ? "tree-dir" : "tree-file"}>{m[2]}</span>
                      {"\n"}
                    </span>
                  );
                })}
              </pre>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="audio-samples" data-section data-shape="network" data-shape-x="-0.5" data-shape-scale="0.75" aria-labelledby="ots-samples">
        <div className="container">
          <SectionHead label="Speech & audio" title={<span id="ots-samples">{a.title}</span>} />
          <div className="card sample-board" data-reveal>
            <div className="sample-board-group">
              <div className="sample-board-head">
                <p className="sample-board-label">01 / {a.paired.title}</p>
                <span className="chip console-live">{a.paired.count}</span>
              </div>
              <p className="muted">{a.paired.caption}</p>
              <ul className="pair-grid" data-anim="pop">
                {a.paired.languages.map((lang, i) => (
                  <li key={lang} className="pair-card">
                    <div className="pair-top">
                      <h4>{lang}</h4>
                      <span className="pair-no">PAIR {String(i + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="pair-bottom">
                      <span className="muted">Speaker 01 + 02</span>
                      <a className="pair-btn" href={mail(`Sample request: ${lang} paired recording`)} aria-label={`Request the ${lang} paired recording sample`}>
                        Request Sample
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="sample-board-group">
              <div className="sample-board-head">
                <p className="sample-board-label">02 / {a.specialized.title}</p>
              </div>
              <ul className="spec-list">
                {a.specialized.items.map((it, i) => (
                  <li key={it.name}>
                    <div>
                      <h4>{it.name}</h4>
                      <p className="muted">{it.body}</p>
                    </div>
                    <span className="ots-icon is-sm">
                      <Glyph name={i === 0 ? "people" : "health"} />
                    </span>
                    <a className="pair-btn" href={it.href} target="_blank" rel="noopener noreferrer" aria-label={`Play the ${it.name} sample`}>
                      <Glyph name="play" /> Play Sample
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" id="licensing" data-section data-shape="lattice" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="ots-license">
        <div className="container">
          <SectionHead label={title} title={<span id="ots-license">{d.licensing.title}</span>} />
          <ol className="license-grid" data-anim="flip">
            {d.licensing.items.map((l, i) => (
              <li key={l.title} className="card license-card" data-tilt>
                <span className="num-card-n">{String(i + 1).padStart(2, "0")}</span>
                <h3>{l.title}</h3>
                <p>{l.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-tight" id="ots-trade" data-section data-shape="orb" data-shape-scale="0.7" aria-labelledby="ots-trade-title">
        <div className="container">
          <h2 id="ots-trade-title" className="h2 trade-title" data-anim="words">
            {d.trade.title}
          </h2>
          <div className="card-grid card-grid-2" data-anim="tilt">
            {d.trade.items.map((t) => (
              <article key={t.title} className="card trade-card" data-tilt>
                <span className="ots-icon">
                  <Glyph name={t.icon} />
                </span>
                <h3>{t.title}</h3>
                <p>{t.body}</p>
                <p className="trade-tags">{t.tags}</p>
                <a
                  className={`btn ${t.icon === "buy" ? "btn-cta" : "btn-ghost"}`}
                  href={mail(t.icon === "buy" ? "OTS dataset enquiry: buy" : "OTS dataset enquiry: sell")}
                  data-magnetic
                >
                  {t.cta} <span aria-hidden="true">→</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
