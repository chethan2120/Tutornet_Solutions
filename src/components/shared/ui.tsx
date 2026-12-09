import Link from "next/link";
import Image from "next/image";
import { media, type MediaKey } from "@/content/media";
import type { ReactNode } from "react";
import type { ShapeName } from "@/components/particles/shapes";
import { contactHref, site, whatsappHref } from "@/config/site";
import { orgId, pageUrl, websiteId } from "@/lib/seo";
import { ParticleText } from "@/components/particles/particle-text";
import type { CaseStudy } from "@/content/case-studies";
import { getService, type Service } from "@/content/services";
import { getIndustry, type Industry } from "@/content/industries";

type ShapeProps = { shape: ShapeName; shapeX?: number; shapeY?: number; shapeScale?: number };

export function shapeAttrs({ shape, shapeX, shapeY, shapeScale }: ShapeProps) {
  return {
    "data-shape": shape,
    "data-shape-x": shapeX,
    "data-shape-y": shapeY,
    "data-shape-scale": shapeScale,
  };
}

export function Label({ children, still }: { children: ReactNode; still?: boolean }) {
  return (
    <p className="label" data-anim={still ? undefined : "scramble"}>
      [ {children} ]
    </p>
  );
}

export function PageHero({
  label,
  title,
  accent,
  lead,
  children,
  crumbs,
  shape,
  shapeScale,
}: Omit<ShapeProps, "shapeX" | "shapeY"> & {
  label: string;
  title: string;
  accent?: string;
  lead: string;
  children?: ReactNode;
  crumbs?: { href: string; label: string }[];
}) {
  return (
    <section className="page-hero" {...shapeAttrs({ shape, shapeScale: shapeScale ?? 1.15 })}>
      <div className="container">
        {crumbs && (
          <nav className="crumbs" aria-label="Breadcrumb">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              {crumbs.map((c, i) => (
                <li key={c.href}>
                  {i === crumbs.length - 1 ? <span aria-current="page">{c.label}</span> : <Link href={c.href}>{c.label}</Link>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <Label>{label}</Label>
        {/* --chars: the longest line (the accent line renders at 0.6em), used to fit each line on one row on desktop. */}
        <h1
          className="display"
          data-lines
          style={{ ["--chars" as string]: Math.max(title.length, (accent?.length ?? 0) * 0.6) } as React.CSSProperties}
        >
          <span className="line-mask">
            <span>{title}</span>
          </span>
          {accent && (
            <span className="line-mask">
              <span className="accent">{accent}</span>
            </span>
          )}
        </h1>
        <p className="lead" data-reveal>
          {lead}
        </p>
        {children}
      </div>
    </section>
  );
}

export function SectionHead({ label, title, lead, center }: { label: string; title: ReactNode; lead?: string; center?: boolean }) {
  return (
    <div className={`section-head${center ? " is-center" : ""}`}>
      <Label>{label}</Label>
      <h2 className="h2" data-anim="words">
        {title}
      </h2>
      {lead && (
        <p className="lead" data-reveal>
          {lead}
        </p>
      )}
    </div>
  );
}

export function Marquee({ items, big, reverse }: { items: string[]; big?: boolean; reverse?: boolean }) {
  const row = items.map((item, i) => (
    <span key={i} className="marquee-item">
      {item}
      <span className="marquee-dot" aria-hidden="true">
        ✦
      </span>
    </span>
  ));
  return (
    <div className={`marquee${big ? " marquee-big" : ""}${reverse ? " is-reverse" : ""}`}>
      <div className="marquee-track" aria-hidden="true">
        {row}
        {row}
      </div>
      <p className="sr-only">{items.join(", ")}</p>
    </div>
  );
}

/**
 * Split a figure like "150K", "500+" or "4K+" into what the count-up needs.
 * Small whole numbers with a unit (1M, 4K+) count with one decimal so the climb
 * is visible, then settle on the exact original text.
 */
function countProps(value: string) {
  const m = value.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return null;
  const n = Number(m[2].replace(/,/g, ""));
  const given = m[2].split(".")[1]?.length ?? 0;
  const decimals = given || (n < 10 && /[a-z]/i.test(m[3]) ? 1 : 0);
  return {
    "data-count": n,
    "data-prefix": m[1],
    "data-suffix": m[3],
    "data-decimals": decimals || undefined,
    "data-final": value,
  };
}

export function StatRow({ stats, xl }: { stats: { value: string; label: string }[]; xl?: boolean }) {
  return (
    <dl className={`stat-row${xl ? " stat-row-xl" : ""}`} data-anim="curtain">
      {stats.map((s) => {
        const count = countProps(s.value);
        return (
          <div key={s.label}>
            <dt>{s.label}</dt>
            <dd>
              {count ? (
                <span {...count} aria-label={s.value}>
                  {s.value}
                </span>
              ) : (
                s.value
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/** A photo that unclips into view and drifts slowly while you scroll past it. */
export function Media({ name, className, sizes = "(max-width: 960px) 100vw, 50vw", priority, natural }: { name: MediaKey; className?: string; sizes?: string; priority?: boolean; natural?: boolean }) {
  const m = media[name];
  return (
    <figure className={`media${className ? ` ${className}` : ""}${natural ? " media-full" : ""}`} style={natural ? { aspectRatio: `${m.w} / ${m.h}` } : undefined} data-anim="media">
      <Image src={m.src} alt={m.alt} width={m.w} height={m.h} sizes={sizes} priority={priority} />
    </figure>
  );
}

/** Full-width photo band used under detail-page headers. */
export function MediaBand({ name, caption }: { name: MediaKey; caption?: string }) {
  const shot = media[name];
  return (
    <section className="media-band" aria-label={caption ?? shot.alt}>
      <div className="container">
        <Media name={name} className="media-wide" natural={shot.w / shot.h < 1.6 || name === "annotationHero" || name === "projectMedical"} sizes="(max-width: 1240px) 100vw, 1240px" priority />
        {caption && <p className="media-caption label muted">{caption}</p>}
      </div>
    </section>
  );
}

/** Photo at the top of a card; zooms gently when the card is hovered. */
function CardMedia({ name }: { name: MediaKey }) {
  const m = media[name];
  return (
    <span className="card-media">
      <Image src={m.src} alt="" width={m.w} height={m.h} sizes="(max-width: 640px) 100vw, (max-width: 960px) 50vw, 400px" loading="lazy" />
    </span>
  );
}

export function ServiceCard({ service, index }: { service: Service; index: number }) {
  return (
    <Link href={`/services/${service.slug}`} className="card service-card has-media" data-reveal data-tilt>
      <CardMedia name={service.image} />
      <span className="card-top">
        <span className="label">
          {String(index + 1).padStart(2, "0")} / {service.group}
        </span>
        <span className="card-arrow" aria-hidden="true">
          ↗
        </span>
      </span>
      <h3>{service.title}</h3>
      <p>{service.short}</p>
    </Link>
  );
}

export function CaseCard({ study }: { study: CaseStudy }) {
  const industry = getIndustry(study.industry);
  const service = getService(study.service);
  return (
    <Link href={`/case-studies/${study.slug}`} className="card case-card has-media" data-reveal data-tilt>
      <CardMedia name={study.image} />
      <span className="card-top">
        <span className="label">
          Case {study.num} · {industry?.title}
        </span>
        <span className="card-arrow" aria-hidden="true">
          ↗
        </span>
      </span>
      <h3>{study.title}</h3>
      <p>{study.summary}</p>
      <dl className="metric-chips">
        {study.metrics.map((m) => (
          <div key={m.label}>
            <dd>{m.value}</dd>
            <dt>{m.label}</dt>
          </div>
        ))}
      </dl>
      <span className="label muted case-meta">
        {study.client} · {study.serviceLabel ?? service?.title} · {study.period}
      </span>
    </Link>
  );
}

/** Three assurances with small photos at the foot of each industry page. Copy is word for word from the client's content doc. */
const assurances: { image: MediaKey; title: string; body: string }[] = [
  { image: "largeScale", title: "Large-Scale Execution", body: "A global network of 150K+ contributors, with up to 1,000 annotators onboarded within a week of project kickoff" },
  { image: "dataPrivacy", title: "Responsible Data Handling", body: "Contributor consent and confidentiality guided by India's Digital Personal Data Protection (DPDP) Act, 2023" },
  { image: "projectDelivery", title: "Structured Project Delivery", body: "Streamlined execution from team onboarding & training to quality checks and final delivery" },
];

export function AssuranceStrip() {
  return (
    <section className="section section-tight" data-shape="lattice" data-shape-scale="0.7" aria-labelledby="assurance-title">
      <div className="container">
        <Label>Why Tutornet</Label>
        <h2 id="assurance-title" className="sr-only">
          How we work with you
        </h2>
        <div className="feature-grid feature-grid-3" data-anim="alt">
          {assurances.map((a) => (
            <article key={a.title} className="card feature-card has-media assurance-card" data-tilt>
              <CardMedia name={a.image} />
              <h3>{a.title}</h3>
              <p>{a.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CtaBand({ title = "Let's talk" }: { title?: string }) {
  return (
    <section className="cta-band" data-shape="dust" aria-labelledby="cta-title">
      <MarqueeLine />
      <div className="container cta-inner">
        <Label>Start a conversation</Label>
        <h2 id="cta-title" className="sr-only">
          {title}
        </h2>
        <ParticleText text={title} className="cta-text" />
        <p className="lead" data-reveal>
          Share your scope, languages and timelines, we confirm staffing, volumes and quality criteria with you before any work begins
        </p>
        <div className="btn-row" data-anim="pop">
          <Link className="btn btn-cta" href={contactHref} data-magnetic>
            Start a project <span aria-hidden="true">→</span>
          </Link>
          <a className="btn btn-ghost" href={whatsappHref()} target="_blank" rel="noopener noreferrer" data-magnetic>
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}

function MarqueeLine() {
  return <Marquee big reverse items={["Clear scope", "Accountable workflows", "Quality-led delivery", "40+ languages"]} />;
}

/** Greetings in Indian scripts: fills a layout column and shows language reach without a photo. */
const greetings = [
  { text: "नमस्ते", lang: "Hindi" },
  { text: "வணக்கம்", lang: "Tamil" },
  { text: "నమస్కారం", lang: "Telugu" },
  { text: "নমস্কার", lang: "Bengali" },
  { text: "नमस्कार", lang: "Marathi" },
  { text: "નમસ્તે", lang: "Gujarati" },
  { text: "ನಮಸ್ಕಾರ", lang: "Kannada" },
  { text: "നമസ്കാരം", lang: "Malayalam" },
  { text: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", lang: "Punjabi" },
  { text: "ନମସ୍କାର", lang: "Odia" },
  { text: "آداب", lang: "Urdu" },
  { text: "নমস্কাৰ", lang: "Assamese" },
];

export function ScriptWall() {
  return (
    <div className="script-wall card" aria-label="Greetings in twelve of the languages we cover">
      <p className="label">Hello, in 12 of the 40+ languages we cover</p>
      <ul className="script-grid" data-anim="pop">
        {greetings.map((g) => (
          <li key={g.lang}>
            <span className="script-text" lang="und">
              {g.text}
            </span>
            <span className="script-lang">{g.lang}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Side panel for an industry block: a photo of the industry. */
export function IndustryPanel({ industry }: { industry: Industry }) {
  return (
    <aside className="side-panel card industry-photo" data-anim="blur" aria-hidden="true">
      <CardMedia name={industry.image} />
      <p className="label">{industry.title}</p>
    </aside>
  );
}

/** Side panel for a case study's results: headline numbers and the engagement facts. */
export function EngagementPanel({ study }: { study: CaseStudy }) {
  const industry = getIndustry(study.industry);
  const service = getService(study.service);
  return (
    <aside className="side-panel card" data-anim="blur" aria-label="Engagement summary">
      <p className="label">At a glance</p>
      <dl className="panel-metrics">
        {(study.glance ?? study.metrics).map((m) => (
          <div key={m.label}>
            <dd>{m.value}</dd>
            <dt>{m.label}</dt>
          </div>
        ))}
      </dl>
      <dl className="panel-facts">
        <div>
          <dt>Client</dt>
          <dd>{study.client}</dd>
        </div>
        <div>
          <dt>Industry</dt>
          <dd>{industry ? <Link href={`/industries/${industry.slug}`}>{study.industryLabel ?? industry.title}</Link> : "—"}</dd>
        </div>
        <div>
          <dt>Service</dt>
          <dd>{service ? <Link href={`/services/${service.slug}`}>{study.serviceLabel ?? service.title}</Link> : "—"}</dd>
        </div>
        <div>
          <dt>Period</dt>
          <dd>{study.period}</dd>
        </div>
        {study.details?.map((d) => (
          <div key={d.label}>
            <dt>{d.label}</dt>
            <dd>{d.value}</dd>
          </div>
        ))}
      </dl>
    </aside>
  );
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

/**
 * WebPage + BreadcrumbList for one page. The page links to the site-wide WebSite and
 * Organization entities by @id, so every page reinforces the same Tutornet Solutions entity.
 * Pass no items for the home page.
 */
export function breadcrumbLd(items: { name: string; path: string }[], type: "WebPage" | "CollectionPage" | "ContactPage" | "AboutPage" = "WebPage") {
  const crumbs = [{ name: site.name, path: "" }, ...items];
  const url = pageUrl(crumbs[crumbs.length - 1].path);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": type,
        "@id": `${url}#webpage`,
        url,
        name: crumbs[crumbs.length - 1].name,
        isPartOf: { "@id": websiteId },
        about: { "@id": orgId },
        publisher: { "@id": orgId },
        inLanguage: "en-IN",
        ...(items.length ? { breadcrumb: { "@id": `${url}#breadcrumb` } } : {}),
      },
      ...(items.length
        ? [
            {
              "@type": "BreadcrumbList",
              "@id": `${url}#breadcrumb`,
              itemListElement: crumbs.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: i === 0 ? "Home" : it.name, item: pageUrl(it.path) })),
            },
          ]
        : []),
    ],
  };
}
