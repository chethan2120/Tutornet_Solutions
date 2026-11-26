import Link from "next/link";
import { notFound } from "next/navigation";
import { contactHref, site } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { getService, services } from "@/content/services";
import { caseStudies } from "@/content/case-studies";
import { framework, workflow } from "@/content/home-data";
import { CaseCard, CtaBand, JsonLd, Label, MediaBand, PageHero, SectionHead, ServiceCard, StatRow, breadcrumbLd } from "@/components/shared/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.title, description: `${s.summary.slice(0, 150)}…`, path: `/services/${s.slug}` });
}

// Project framework phases, each with its three workflow steps.
const phases = framework.map((f, i) => ({ ...f, steps: workflow.slice(i * 3, i * 3 + 3) }));

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s) notFound();
  const index = services.indexOf(s);
  const related = caseStudies.filter((c) => c.service === s.slug).slice(0, 2);
  // Same-group services first, then the rest, so the row is never empty.
  const others = [...services.filter((o) => o.slug !== s.slug && o.group === s.group), ...services.filter((o) => o.group !== s.group)].slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.summary,
          serviceType: s.title,
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: "Worldwide",
        }}
      />
      <JsonLd data={breadcrumbLd([{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }])} />

      <PageHero
        shape={s.shape}
        label={`${String(index + 1).padStart(2, "0")} / ${s.code} · ${s.group}`}
        title={s.title}
        accent={s.tagline}
        lead={s.summary}
        crumbs={[
          { href: "/services", label: "Services" },
          { href: `/services/${s.slug}`, label: s.title },
        ]}
      >
        <div className="btn-row" data-reveal>
          <Link className="btn btn-cta" href={contactHref} data-magnetic>
            Discuss this service <span aria-hidden="true">→</span>
          </Link>
        </div>
        <StatRow stats={s.stats} />
      </PageHero>

      <MediaBand name={s.image} />

      <section className="section" data-shape={s.shape} data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby="what">
        <div className="container">
          <SectionHead label="What it covers" title={<span id="what">Capabilities</span>} />
          <div className="feature-grid" data-anim="tilt">
            {s.features.map((f, i) => (
              <article key={f.title} className="card feature-card" data-tilt>
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3>{f.title}</h3>
                <p>{f.body}</p>
              </article>
            ))}
          </div>
          <div className="two-col">
            <div data-reveal>
              <Label>Delivery formats</Label>
              <ul className="tag-cloud" data-anim="pop">
                {s.formats.map((f) => (
                  <li key={f} className="chip">
                    {f}
                  </li>
                ))}
              </ul>
            </div>
            <div data-reveal>
              <Label>Use cases</Label>
              <ul className="tag-cloud" data-anim="pop">
                {s.useCases.map((u) => (
                  <li key={u} className="chip chip-accent">
                    {u}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" data-shape="lattice" data-shape-x="0.5" data-shape-scale="0.75" aria-labelledby="tiers">
        <div className="container">
          <SectionHead
            label="Project framework"
            title={<span id="tiers">Scope. Align. Deliver.</span>}
            lead="Scope, acceptance criteria, milestones, timelines, data handling and commercial terms are agreed with you before the project starts."
          />
          <div className="tier-grid" data-anim="flip">
            {phases.map((p, i) => (
              <article key={p.code} className={`card tier-card${i === 0 ? " is-featured" : ""}`} data-tilt>
                <p className="label">
                  {p.code} · {p.metric}
                </p>
                <h3>{p.title}</h3>
                <p className="muted">{p.body}</p>
                <ul>
                  {p.steps.map((st) => (
                    <li key={st}>{st}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="section" data-shape="galaxy" aria-labelledby="proof">
          <div className="container">
            <SectionHead label="Proof" title={<span id="proof">{s.code} in production</span>} />
            <div className="card-grid card-grid-2" data-anim="flip">
              {related.map((c) => (
                <CaseCard key={c.slug} study={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section" data-shape="network" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="more">
        <div className="container">
          <div className="split-head">
            <SectionHead label="More services" title={<span id="more">Related services</span>} />
            <Link href="/services" className="btn btn-ghost" data-reveal data-magnetic>
              All services →
            </Link>
          </div>
          <div className="card-grid" data-anim="tilt">
            {others.map((o) => (
              <ServiceCard key={o.slug} service={o} index={services.indexOf(o)} />
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
