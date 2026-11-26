import Link from "next/link";
import { contactHref } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { caseStudies } from "@/content/case-studies";
import { framework, governance, heroStats, languages, method, pillars, whyChoose, workflow } from "@/content/home-data";
import { CaseCard, CtaBand, Label, Marquee, Media, ScriptWall, SectionHead, ServiceCard } from "@/components/shared/ui";
import { media } from "@/content/media";
import { MethodRail } from "@/components/sections/method-rail";
import { DataFlow } from "@/components/sections/data-flow";
import { ProblemCloud } from "@/components/sections/problem-cloud";
import { StackCards } from "@/components/sections/stack-cards";

export const metadata = pageMeta({
  title: "Tutornet Solutions | Multilingual AI Data & Localization Services",
  description:
    "India-based provider of multilingual AI data: speech and audio data, image and multimodal data, LLM evaluation, medical transcription, localization and EdTech content in 25 Indian languages.",
  path: "",
});

export default function HomePage() {
  return (
    <>
      {/* Hero: centred copy inside the particle orb; letters assemble like the particles do. */}
      <section className="hero" data-shape="orb" data-shape-scale="1.3">
        <div className="container hero-inner">
          <p className="label hero-kicker" data-reveal>
            <span className="pulse" aria-hidden="true" />
            <span data-anim="scramble">AI data · Localization · EdTech</span>
          </p>
          <h1 className="display display-xl" data-anim="chars">
            Multilingual AI data.
            <br />
            <span className="accent">Built by real people.</span>
          </h1>
          <p className="lead" data-reveal>
            An India-based registered venture helping global teams with multilingual AI data collection, evaluation,
            transcription, localization and language operations, across 25 Indian languages.
          </p>
          <div className="btn-row" data-reveal>
            <Link className="btn btn-cta" href={contactHref} data-magnetic>
              Start a project <span aria-hidden="true">→</span>
            </Link>
            <Link className="btn btn-ghost" href="/services" data-magnetic>
              Explore services
            </Link>
          </div>
          <p className="label muted" data-reveal>
            Scope, staffing and quality criteria agreed before work begins
          </p>
        </div>
        <div className="scroll-cue" aria-hidden="true">
          <span>scroll</span>
        </div>
      </section>

      <Marquee items={languages} />

      {/* Stats: cells rise behind a curtain while the numbers count up. */}
      <section className="section stats-band" data-shape="orb" data-shape-scale="0.9" data-shape-y="0.2" aria-label="Tutornet in numbers">
        <div className="container">
          <dl className="stat-row stat-row-xl" data-anim="curtain">
            {heroStats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd data-count={s.value} data-suffix={s.suffix}>
                  {s.value.toLocaleString("en-IN")}
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Company overview: the three things the business is built on. */}
      <section className="section" id="about" data-shape="orb" data-shape-scale="0.9" aria-labelledby="about-title">
        <div className="container">
          <SectionHead
            label="Company overview"
            title={
              <span id="about-title">
                A registered India-based venture <span className="accent">for language and AI data.</span>
              </span>
            }
            lead="Tutornet Solutions supports multilingual AI data collection, localization and language-led content operations, shaped around each client's requirements."
          />
          <Media name="contributors" className="media-wide overview-media" sizes="(max-width: 1240px) 100vw, 1240px" />
          <div className="feature-grid feature-grid-3" data-anim="tilt">
            {pillars.map((p) => (
              <article key={p.code} className="card feature-card" data-tilt>
                <span className="label">{p.code}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sound familiar? Client problems float at different depths, each links to its fix. */}
      <ProblemCloud />

      {/* Services: cards swing up from a 3D tilt, then follow the pointer. */}
      <section className="section" id="services" data-shape="helix" data-shape-x="-0.55" data-shape-scale="0.95">
        <div className="container">
          <div className="split-head">
            <SectionHead
              label="What we do"
              title={
                <>
                  Six service lines. <span className="accent">One accountable workflow.</span>
                </>
              }
              lead="Integrated language services and human data operations for AI development. Scope, staffing, volumes and quality criteria are confirmed against each brief before work begins."
            />
            <Link href="/services" className="btn btn-ghost" data-reveal data-magnetic>
              All services →
            </Link>
          </div>
          <div className="card-grid" data-anim="tilt">
            {services.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Method: pinned on desktop; the intro shrinks away while the steps slide in sideways. */}
      <MethodRail
        steps={method.map((m, i) => ({ ...m, image: (["contributors", "annotate", "speechField", "quality"] as const)[i] }))}
        label="Our delivery process"
        title="Four steps,"
        accent="every project"
        lead="Good data starts with the right people, clear instructions and checks you agreed to. Here is how every engagement runs."
      />

      {/* Data flow: the process as a live animation, from scripts to a model. */}
      <section className="section section-tight" id="flow" data-shape="network" aria-labelledby="flow-title">
        <div className="container">
          <SectionHead
            center
            label="From voices to a model"
            title={
              <span id="flow-title">
                Watch data <span className="accent">become a dataset.</span>
              </span>
            }
            lead="Contributors work in their own scripts. Their output is labelled, watched, checked at every gate, and only then delivered to train a model."
          />
          <DataFlow />
        </div>
      </section>

      {/* Industries: rows wipe in left to right. */}
      <section className="section" id="industries" data-shape="clusters" data-shape-x="0.45" data-shape-scale="0.85">
        <div className="container">
          <SectionHead
            label="Industries"
            title={
              <>
                Where we <span className="accent">do our best work.</span>
              </>
            }
            lead="Three areas where careful human judgement still makes or breaks the product."
          />
          <ul className="industry-list" data-anim="clip">
            {industries.map((ind) => (
              <li key={ind.slug}>
                <Link href={`/industries/${ind.slug}`} className="industry-row" data-preview={media[ind.image].src}>
                  <span className="industry-code">{ind.code}</span>
                  <span className="industry-title">{ind.title}</span>
                  <span className="industry-short">{ind.short}</span>
                  <span className="card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Project framework: phase cards stack as you scroll, then the governance checklist. */}
      <section className="section" id="framework" data-shape="lattice" data-shape-x="0.5" data-shape-scale="0.9">
        <div className="container">
          <SectionHead
            label="Project framework"
            title={
              <>
                Scope. Align. <span className="accent">Deliver.</span>
              </>
            }
            lead="Each engagement is aligned with your specifications, delivery expectations and acceptance criteria."
          />
          <StackCards
            cards={framework.map((f, i) => ({ ...f, steps: workflow.slice(i * 3, i * 3 + 3), image: (["desk", "studio", "quality"] as const)[i] }))}
          />
          <div className="governance-strip card" data-anim="blur">
            <div>
              <Label>Delivery governance</Label>
              <p className="framework-note">
                Scope, acceptance criteria, milestones, timelines, data handling and commercial terms are agreed with you before the project starts.
              </p>
            </div>
            <ul>
              {governance.map((g) => (
                <li key={g}>
                  <span aria-hidden="true">✓</span> {g}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Why choose: four reasons, cards drift in at different speeds. */}
      <section className="section" id="why" data-shape="network" data-shape-x="-0.4" aria-labelledby="why-title">
        <div className="container">
          <SectionHead
            center
            label="Why Tutornet"
            title={
              <span id="why-title">
                A responsive partner for <span className="accent">multilingual AI data.</span>
              </span>
            }
          />
          <div className="feature-grid why-grid" data-anim="alt">
            {whyChoose.map((w, i) => (
              <article key={w.title} className="card feature-card" data-tilt>
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
          <p className="why-line" data-reveal>
            Clear scope. Accountable workflows. <span className="accent">Quality-led delivery.</span>
          </p>
        </div>
      </section>

      {/* Case studies: cards flip in around their left edge. */}
      <section className="section" id="work" data-shape="galaxy" data-shape-y="0.2" data-shape-scale="1.1">
        <div className="container">
          <div className="split-head">
            <SectionHead
              label="Case studies"
              title={
                <>
                  Real projects. <span className="accent">Measurable change.</span>
                </>
              }
            />
            <Link href="/case-studies" className="btn btn-ghost" data-reveal data-magnetic>
              All case studies →
            </Link>
          </div>
          <div className="card-grid" data-anim="flip">
            {caseStudies.slice(0, 3).map((c) => (
              <CaseCard key={c.slug} study={c} />
            ))}
          </div>
        </div>
      </section>

      {/* Built for: chips pop in with an elastic overshoot. */}
      <section className="section built-for" data-shape="network" data-shape-x="-0.5" aria-labelledby="built-for">
        <div className="container built-grid">
          <ScriptWall />
          <div>
            <Label>Who we work with</Label>
            <h2 id="built-for" className="h2" data-anim="words">
              Global teams building <span className="accent">for every language.</span>
            </h2>
            <ul className="tag-cloud" data-anim="pop">
              {[
                "AI & ML teams",
                "LLM developers",
                "Speech & voice AI",
                "Computer vision",
                "Healthcare & medical AI",
                "Localization teams",
                "EdTech platforms",
                "Publishers",
                "Global product companies",
              ].map((t) => (
                <li key={t} className="chip">
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
