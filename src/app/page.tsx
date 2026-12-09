import Link from "next/link";
import { contactHref } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { caseStudies } from "@/content/case-studies";
import { hero, languages, overview, pillars, qa, qaTiers, sprint, sprintIntro, sprintProcess, whyPrefer } from "@/content/home-data";
import { CaseCard, CtaBand, JsonLd, Label, Marquee, ScriptWall, SectionHead, breadcrumbLd } from "@/components/shared/ui";
import { MethodRail } from "@/components/sections/method-rail";
import { SprintRace } from "@/components/sections/sprint-race";
import { ProblemCloud } from "@/components/sections/problem-cloud";
import { StackCards } from "@/components/sections/stack-cards";
import { FaqSection } from "@/components/sections/faq-section";
import { HeroGlobe } from "@/components/hero-globe";
import { faqs } from "@/content/faq";

export const metadata = pageMeta({
  title: "Tutornet Solutions | Multilingual AI Data, Localization & EdTech",
  absoluteTitle: true,
  description:
    "Tutornet Solutions is an India-based company delivering multilingual AI data collection, annotation, LLM evaluation, localization and EdTech content since 2020",
  path: "",
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([])} />
      {/* Hero: centred copy inside the particle orb; letters assemble like the particles do. */}
      <section className="hero" data-shape="orb" data-shape-scale="1.3">
        <div className="container hero-inner">
          <p className="label hero-kicker" data-reveal>
            <span className="pulse" aria-hidden="true" />
            <span data-anim="scramble">{hero.kicker}</span>
          </p>
          <h1
            className="display display-xl hero-title"
            data-anim="chars"
            aria-label={[...hero.lines, hero.accent].join(" ")}
            style={{ ["--chars" as string]: Math.max(...[...hero.lines, hero.accent].map((l) => l.length)) } as React.CSSProperties}
          >
            {hero.lines.map((l) => (
              <span key={l}>
                {l}
                <br />
              </span>
            ))}
            <span className="accent">{hero.accent}</span>
          </h1>
          <p className="lead" data-reveal>
            {hero.lead}
          </p>
          <div className="btn-row" data-reveal>
            <Link className="btn btn-cta" href={contactHref} data-magnetic>
              Start a project <span aria-hidden="true">→</span>
            </Link>
            <Link className="btn btn-ghost" href="/services" data-magnetic>
              Explore services
            </Link>
          </div>
          <p className="label muted hero-areas" data-reveal>
            {hero.areas.map((a, i) => (
              <span key={a}>
                {i > 0 && <span aria-hidden="true"> · </span>}
                {a}
              </span>
            ))}
          </p>
        </div>
      </section>

      <Marquee items={languages} />

      {/* Company overview: the copy beside a particle Earth, with the three tabs below. */}
      <section className="section" id="about" data-shape="orb" data-shape-scale="0.9" aria-labelledby="about-title">
        <div className="container">
          <div className="overview-split">
            <SectionHead
              label={overview.label}
              title={
                <span id="about-title">
                  {overview.title} <span className="accent">{overview.accent}</span>
                </span>
              }
              lead={overview.lead}
            />
            <div className="overview-globe" data-motif-clear>
              <HeroGlobe />
            </div>
          </div>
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

      {/* What brings teams to us: short statements float at different depths. */}
      <ProblemCloud />

      {/* SPRINT animation: a digital athlete runs the delivery framework. */}
      <section className="section section-tight" id="sprint" data-shape="network" aria-labelledby="sprint-title">
        <div className="container">
          <SectionHead
            center
            label={sprintIntro.label}
            title={
              <span id="sprint-title">
                {sprintIntro.title} <span className="accent">{sprintIntro.accent}</span>
              </span>
            }
            lead={sprintIntro.lead}
          />
          <SprintRace />
        </div>
      </section>

      {/* SPRINT detailed process: pinned on desktop; the steps slide in sideways. */}
      <MethodRail
        steps={sprint.map((s, i) => ({ ...s, image: (["sprintScope", "sprintPrepare", "sprintRampUp", "sprintImplement", "sprintNavigate", "projectDelivery"] as const)[i] }))}
        label={sprintProcess.label}
        letters={sprintProcess.letters}
        title={sprintProcess.title}
        accent={sprintProcess.accent}
      />

      {/* Why do clients prefer us. */}
      <section className="section" id="why" data-shape="clusters" data-shape-x="0.45" data-shape-scale="0.85" aria-labelledby="why-title">
        <div className="container">
          <SectionHead
            label="Why Tutornet"
            title={
              <span id="why-title">
                Why do clients <span className="accent">prefer us</span>
              </span>
            }
          />
          <div className="feature-grid feature-grid-3" data-anim="alt">
            {whyPrefer.map((w, i) => (
              <article key={w.title} className="card feature-card" data-tilt>
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Three-Level Quality Assurance Process: cards stack as you scroll. */}
      <section className="section" id="quality" data-shape="lattice" data-shape-x="0.5" data-shape-scale="0.9" aria-labelledby="qa-title">
        <div className="container">
          <SectionHead label={qa.label} title={<span id="qa-title">{qa.title}</span>} lead={qa.lead} />
          <StackCards cards={qaTiers.map((q, i) => ({ ...q, kicker: `Tier ${q.code}`, image: (["conversation", "sprintScope", "sprintNavigate"] as const)[i] }))} />
          <p className="why-line" data-reveal>
            {qa.line.join(" ")} <span className="accent">{qa.lineAccent}</span>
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
                  Real projects <span className="accent">Measurable change</span>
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

      {/* Hello: greetings in Indian scripts beside who we work with. */}
      <section className="section built-for" data-shape="network" data-shape-x="-0.5" aria-labelledby="built-for">
        <div className="container built-grid">
          <ScriptWall />
          <div>
            <Label>Who we work with</Label>
            <h2 id="built-for" className="h2" data-anim="words">
              Global teams building <span className="accent">for every language</span>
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

      {/* FAQ: all three industry FAQ sets, switched by tabs. Each industry page carries its own set (and the FAQ structured data). */}
      <FaqSection groups={faqs} />

      <CtaBand />
    </>
  );
}
