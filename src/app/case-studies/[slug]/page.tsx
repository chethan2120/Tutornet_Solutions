import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import { caseStudies, getCaseStudy } from "@/content/case-studies";
import { getService } from "@/content/services";
import { getIndustry } from "@/content/industries";
import { CtaBand, EngagementPanel, JsonLd, Label, MediaBand, PageHero, SectionHead, breadcrumbLd } from "@/components/shared/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata(props: PageProps<"/case-studies/[slug]">) {
  const { slug } = await props.params;
  const c = getCaseStudy(slug);
  if (!c) return {};
  return pageMeta({ title: `${c.title} (Case Study)`, description: c.summary, path: `/case-studies/${c.slug}` });
}

export default async function CaseStudyPage(props: PageProps<"/case-studies/[slug]">) {
  const { slug } = await props.params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  const service = getService(c.service);
  const industry = getIndustry(c.industry);
  const next = caseStudies[(caseStudies.indexOf(c) + 1) % caseStudies.length];

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Case studies", path: "/case-studies" }, { name: c.title, path: `/case-studies/${c.slug}` }])} />
      <PageHero
        shape={service?.shape ?? "galaxy"}
        shapeScale={0.9}
        label={`Case ${c.num} · ${industry?.title} · ${c.period}`}
        title={c.title}
        lead={c.summary}
        crumbs={[
          { href: "/case-studies", label: "Case studies" },
          { href: `/case-studies/${c.slug}`, label: c.title },
        ]}
      >
        <dl className="metric-band" data-anim="curtain">
          {c.metrics.map((m) => (
            <div key={m.label}>
              <dd>{m.value}</dd>
              <dt>{m.label}</dt>
            </div>
          ))}
        </dl>
        <p className="label muted" data-reveal>
          Client: {c.client} · Service:{" "}
          {service && <Link href={`/services/${service.slug}`}>{service.title}</Link>}
        </p>
      </PageHero>

      <MediaBand name={c.image} />

      <section className="section" data-shape="lattice" data-shape-x="0.5" data-shape-scale="0.75" aria-labelledby="challenge">
        <div className="container narrow">
          <Label>The challenge</Label>
          <h2 id="challenge" className="h2" data-anim="words">
            What wasn&apos;t working
          </h2>
          <p className="lead" data-reveal>
            {c.challenge}
          </p>
        </div>
      </section>

      <section className="section" data-shape="wave" data-shape-y="-0.6" aria-labelledby="approach">
        <div className="container">
          <SectionHead label="The approach" title={<span id="approach">How we ran it</span>} />
          <ol className="method-grid method-compact method-3" data-anim="tilt">
            {c.approach.map((a, i) => (
              <li key={a.title} className="card method-card">
                <span className="method-num">0{i + 1}</span>
                <h3>{a.title}</h3>
                <p className="method-lead">{a.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" data-shape="network" data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby="results">
        <div className="container results-grid">
          <EngagementPanel study={c} />
          <div>
            <Label>The results</Label>
            <h2 id="results" className="h2" data-anim="words">
              What changed
            </h2>
            <ul className="result-list" data-anim="alt">
              {c.results.map((r) => (
                <li key={r}>
                  {r}
                </li>
              ))}
            </ul>
            <figure className="quote card" data-anim="blur">
              <blockquote>“{c.quote.text}”</blockquote>
              <figcaption className="label">
                {c.quote.role}, {c.client}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section className="section section-tight" data-shape="galaxy" aria-label="Next case study">
        <div className="container">
          <Link href={`/case-studies/${next.slug}`} className="next-case" data-anim="blur">
            <span className="label">Next · Case {next.num}</span>
            <span className="next-title">{next.title} →</span>
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
