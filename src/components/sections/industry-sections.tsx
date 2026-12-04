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
import { FeatureGrid } from "@/components/ui/feature-grid";
import { TabExplorer } from "@/components/ui/tab-explorer";
import { ServiceRail } from "@/components/ui/service-rail";
import { OrbitalServices } from "@/components/ui/orbital-services";
import { AudienceRotator } from "@/components/ui/audience-rotator";
import { StackCards } from "@/components/ui/stack-cards";
import { ExpandingPanels } from "@/components/ui/expanding-panels";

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
    <section className="section section-tight" id="scale" data-section data-shape="dust" aria-labelledby="aiml-stats">
      <div className="container">
        <SectionHead label="AI / ML" title={<span id="aiml-stats">Delivery at Scale</span>} />
        <StatRow stats={aiMlStats} xl />
      </div>
    </section>
    <section className="section" id="technologies" data-section data-shape="network" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="tech-title">
      <div className="container">
        <SectionHead label="AI / ML" title={<span id="tech-title">AI Technologies We Support</span>} />
        <TabExplorer
          label="AI technologies"
          items={aiTechnologies.map((t, i) => ({
            id: slugify(t.name),
            name: aiTechnologyList[i] ?? t.name,
            sub: t.subtitle,
            panel: (
              <>
                <div className="tx-panel-head">
                  <div>
                    <p className="tech-sub">{t.subtitle}</p>
                    <h3>{t.name}</h3>
                  </div>
                  <span className="tech-num" aria-hidden="true">
                    {num(i)}
                  </span>
                </div>
                <p className="tech-body">{t.body}</p>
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
              </>
            ),
          }))}
        />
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
      <section className="section" id="languages" data-section data-shape="rings" data-shape-x="-0.5" data-shape-scale="0.85" aria-labelledby="lang-title">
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

      <section className="section" id="capabilities" data-section data-shape="wave" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="cap-title">
        <div className="container">
          <SectionHead label="Localization" title={<span id="cap-title">Our Services</span>} />
          <OrbitalServices
            label="Localization services"
            hub="Localization"
            hubSub={`${localizationServices.length} services`}
            greetings={orbitGreetings}
            items={localizationServices.map((x, i) => ({
              id: slugify(x.title),
              title: x.title,
              body: x.body,
              glyph: orbitGlyphs[i] ?? num(i),
              related: (orbitPairs[i] ?? []).map((j) => slugify(localizationServices[j].title)),
            }))}
          />
          <div className="orb-fallback">
            <FeatureGrid
              cols={2}
              seed={3}
              label="Localization services"
              items={localizationServices.map((x, i) => ({ code: num(i), title: x.title, body: <p>{x.body}</p> }))}
            />
          </div>
        </div>
      </section>
    </>
  );
}

/* Orbit of localization services: decorative marks, editorial "often paired with" links
   (indexes into localizationServices) and greetings for the outer ring. */
const orbitGlyphs = ["अA", "≋", "Alt", "◎", "▶", "CC", "VO", "LQA", "¶", "ক"];
const orbitPairs: number[][] = [[3, 7, 8], [5, 0], [5], [9, 0], [5, 6], [4, 1], [4], [8, 0], [7], [3, 0]];
const orbitGreetings = ["नमस्ते", "வணக்கம்", "నమస్కారం", "নমস্কার", "નમસ્તે", "ನಮಸ್ಕಾರ", "നമസ്കാരം", "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", "ନମସ୍କାର", "آداب", "Hello", "Bonjour"];

/* ------------------------------------------------------------------ EdTech */

/** Decorative marks for the subject panels, in the order of edtechSubjects.items. */
const subjectGlyphs = ["∑", "H₂O", "Aa", "§", "₹", "</>", "?!", "abc"];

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
      <section className="section" id="edtech-services" data-section data-shape="helix" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="ed-services">
        <div className="container">
          <SectionHead label="EdTech" title={<span id="ed-services">Our EdTech Services</span>} />
          <ServiceRail
            label="EdTech services"
            art={{ "Academic content": "doc", "Digital learning": "play", Assessments: "check" }}
            groups={edtechFocus.map((f) => ({ name: f, className: focusClass(f) }))}
            items={edtechServices.map((x) => ({ title: x.title, body: x.body, group: x.focus, groupClass: focusClass(x.focus), image: x.image }))}
          />
        </div>
      </section>

      <EdtechAudienceSection />
      <EdtechWhySection />
      <EdtechSubjectsSection />
    </>
  );
}

export function EdtechAudienceSection() {
  return (
    <section className="section section-tight" id="audiences" data-section data-shape="clusters" data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby="ed-who">
      <div className="container">
        <Label>EdTech</Label>
        <h2 id="ed-who" className="h2" data-anim="words">
          Who We Support
        </h2>
        <AudienceRotator items={edtechAudiences} />
      </div>
    </section>
  );
}

export function EdtechWhySection() {
  return (
    <section className="section" id="why" data-section data-shape="network" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="ed-why">
      <div className="container">
        <SectionHead label="Why Tutornet" title={<span id="ed-why">Why Choose Tutornet Solutions?</span>} />
        <StackCards label="Why choose Tutornet Solutions" items={edtechWhy.map((w) => ({ title: w.title, body: w.body, image: w.image }))} />
      </div>
    </section>
  );
}

export function EdtechSubjectsSection() {
  return (
    <section className="section" id="subjects" data-section data-shape="lattice" data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby="ed-subjects">
      <div className="container">
        <SectionHead label="EdTech" title={<span id="ed-subjects">{edtechSubjects.title}</span>} lead={edtechSubjects.lead} />
        <ExpandingPanels
          label={edtechSubjects.title}
          items={edtechSubjects.items.map((x, i) => ({
            id: slugify(x.name),
            name: x.name,
            glyph: subjectGlyphs[i] ?? num(i),
            image: x.image,
            topics: x.topics.split(",").map((t) => t.trim()).filter(Boolean),
          }))}
        />
      </div>
    </section>
  );
}
