import {
  aiMlStats,
  aiTechnologies,
  aiTechnologyList,
  edtechAudiences,
  edtechFocus,
  edtechServices,
  edtechStats,
  edtechSubjects,
  edtechWhy,
  localizationLanguages,
  localizationServices,
  type EdtechFocus,
} from "@/content/industries";
import { Label, SectionHead, StatRow } from "@/components/shared/ui";
import { ParticleBrain } from "@/components/particles/particle-brain";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/\(.*?\)/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
const num = (i: number) => String(i + 1).padStart(2, "0");

/* ---------------------------------------------------------------- AI / ML */

export function AiMlSections() {
  return (
    <>
    <section className="section section-tight" data-shape="dust" aria-labelledby="aiml-stats">
      <div className="container">
        <SectionHead label="AI / ML" title={<span id="aiml-stats">Delivery at Scale</span>} />
        <StatRow stats={aiMlStats} xl />
      </div>
    </section>
    <section className="section" id="technologies" data-shape="network" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="tech-title">
      <div className="container">
        <SectionHead label="AI / ML" title={<span id="tech-title">AI Technologies We Support</span>} />
        <ol className="tech-index" data-anim="pop">
          {aiTechnologyList.map((name, i) => (
            <li key={name}>
              <a href={`#tech-${slugify(aiTechnologies[i].name)}`} className="chip chip-accent">
                <span className="tech-index-num">{num(i)}</span> {name}
              </a>
            </li>
          ))}
        </ol>

        <div className="tech-list">
          {aiTechnologies.map((t, i) => (
            <article key={t.name} id={`tech-${slugify(t.name)}`} className="card tech-block" data-reveal>
              <div className="tech-head">
                <span className="tech-num" aria-hidden="true">
                  {num(i)}
                </span>
                <h3>{t.name}</h3>
                <p className="tech-sub">{t.subtitle}</p>
                <p className="tech-body">{t.body}</p>
              </div>
              <div className="tech-cols">
                <div>
                  <p className="label">Applications &amp; Use Cases</p>
                  <ul className="tick-list">
                    {t.uses.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="label">How Tutornet Solutions Supports It</p>
                  <ul className="tick-list is-accent">
                    {t.support.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}

/* ------------------------------------------------------------ Localization */

export function LocalizationSections() {
  const L = localizationLanguages;
  return (
    <>
      <section className="section" id="languages" data-shape="rings" data-shape-x="-0.5" data-shape-scale="0.85" aria-labelledby="lang-title">
        <div className="container">
          <SectionHead label={L.label} title={<span id="lang-title">{L.title}</span>} lead={L.lead} />
          <div className="lang-grid">
            <div className="card lang-card" data-reveal>
              <p className="label">Indian Languages</p>
              <p className="lang-count" aria-hidden="true">
                {L.indian.length}
              </p>
              <ul className="tag-cloud" data-anim="pop">
                {L.indian.map((l) => (
                  <li key={l} className="chip chip-accent">
                    {l}
                  </li>
                ))}
              </ul>
            </div>
            <div className="card lang-card" data-reveal>
              <p className="label">International Languages</p>
              <p className="lang-count" aria-hidden="true">
                {L.international.length}
              </p>
              <ul className="tag-cloud" data-anim="pop">
                {L.international.map((l, i) => (
                  <li key={`${l}-${i}`} className="chip">
                    {l}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="lang-note" data-reveal>
            {L.note} <strong>{L.more}</strong>
          </p>
        </div>
      </section>

      <section className="section" id="capabilities" data-shape="wave" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="cap-title">
        <div className="container">
          <SectionHead label="Localization" title={<span id="cap-title">Our Services</span>} />
          <ol className="num-grid" data-anim="tilt">
            {localizationServices.map((s, i) => (
              <li key={s.title} className="card num-card" data-tilt>
                <span className="num-card-n">{num(i)}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

/* ------------------------------------------------------------------ EdTech */

const focusClass = (f: EdtechFocus) => `focus-${slugify(f)}`;

/** Stat cards that float around a study scene, like the reference illustration. */
export function EdtechFloat() {
  // Symbol and where it drifts, as % from the left and top of the stage.
  const symbols: [string, number, number][] = [
    ["π", 30, 12],
    ["√x", 64, 16],
    ["∑", 26, 70],
    ["x²", 70, 74],
    ["∫", 38, 88],
    ["△", 58, 90],
    ["a+b", 33, 40],
    ["%", 66, 46],
  ];
  return (
    <section className="edtech-float-wrap" aria-label="EdTech in numbers">
      <div className="container">
        <div className="edtech-float">
          <ul className="ef-symbols" aria-hidden="true">
            {symbols.map(([s, x, y], i) => (
              <li key={s} style={{ left: `${x}%`, top: `${y}%`, ["--i" as string]: i } as React.CSSProperties}>
                {s}
              </li>
            ))}
          </ul>
          <figure className="ef-scene" role="img" aria-label="A glowing network of particles shaped like a brain, wired into circuit lines">
            <ParticleBrain />
          </figure>
          <dl className="ef-cards">
            {edtechStats.map((s, i) => (
              <div key={s.title} className="ef-card" style={{ ["--i" as string]: i } as React.CSSProperties}>
                <dd>{s.value}</dd>
                <dt>
                  <strong>{s.title}</strong>
                  <span>{s.sub}</span>
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function EdtechSections() {
  return (
    <>
      <section className="section" id="edtech-services" data-shape="helix" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="ed-services">
        <div className="container">
          <SectionHead label="EdTech" title={<span id="ed-services">Our EdTech Services</span>} />
          <ul className="focus-legend" aria-label="Focus areas">
            {edtechFocus.map((f) => (
              <li key={f} className={`chip focus-chip ${focusClass(f)}`}>
                <span className="focus-dot" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
          <ol className="num-grid" data-anim="tilt">
            {edtechServices.map((s, i) => (
              <li key={s.title} className={`card num-card ${focusClass(s.focus)}`} data-tilt>
                <span className="num-card-top">
                  <span className="num-card-n">{num(i)}</span>
                  <span className="focus-tag">
                    <span className="focus-dot" aria-hidden="true" />
                    {s.focus}
                  </span>
                </span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section section-tight" data-shape="clusters" data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby="ed-who">
        <div className="container">
          <Label>EdTech</Label>
          <h2 id="ed-who" className="h2" data-anim="words">
            Who We Support
          </h2>
          <ul className="who-grid" data-anim="pop">
            {edtechAudiences.map((a, i) => (
              <li key={a} className="who-item">
                <span className="who-n">{num(i)}</span>
                {a}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" data-shape="network" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="ed-why">
        <div className="container">
          <SectionHead label="Why Tutornet" title={<span id="ed-why">Why Choose Tutornet Solutions?</span>} />
          <div className="feature-grid feature-grid-3" data-anim="alt">
            {edtechWhy.map((w, i) => (
              <article key={w.title} className="card feature-card" data-tilt>
                <span className="label">{num(i)}</span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-shape="lattice" data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby="ed-subjects">
        <div className="container">
          <SectionHead label="EdTech" title={<span id="ed-subjects">{edtechSubjects.title}</span>} lead={edtechSubjects.lead} />
          <ol className="subject-grid" data-anim="tilt">
            {edtechSubjects.items.map((s, i) => (
              <li key={s.name} className="card subject-card" data-tilt>
                <span className="num-card-n">{num(i)}</span>
                <h3>{s.name}</h3>
                <ul className="chips">
                  {s.topics.split(",").map((t) => (
                    <li key={t} className="chip">
                      {t.trim()}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
