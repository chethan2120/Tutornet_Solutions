import Link from "next/link";
import { notFound } from "next/navigation";
import { contactHref } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { getIndustry, industries } from "@/content/industries";
import { getService, services } from "@/content/services";
import { caseStudies } from "@/content/case-studies";
import { CaseCard, CtaBand, JsonLd, Label, MediaBand, PageHero, SectionHead, ServiceCard, StatRow, breadcrumbLd } from "@/components/shared/ui";
import { media } from "@/content/media";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata(props: PageProps<"/industries/[slug]">) {
  const { slug } = await props.params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return pageMeta({
    title: `${ind.title} Training Data & Services`,
    description: `${ind.summary.slice(0, 150)}…`,
    path: `/industries/${ind.slug}`,
  });
}

export default async function IndustryPage(props: PageProps<"/industries/[slug]">) {
  const { slug } = await props.params;
  const ind = getIndustry(slug);
  if (!ind) notFound();
  const studies = caseStudies.filter((c) => c.industry === ind.slug);
  const related = ind.services.map(getService).filter((s) => s !== undefined);
  const others = industries.filter((o) => o.slug !== ind.slug);

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Industries", path: "/industries" }, { name: ind.title, path: `/industries/${ind.slug}` }])} />
      <PageHero
        shape={ind.shape}
        label={`Industry ${ind.code}`}
        title={ind.title}
        accent={ind.tagline}
        lead={ind.summary}
        crumbs={[
          { href: "/industries", label: "Industries" },
          { href: `/industries/${ind.slug}`, label: ind.title },
        ]}
      >
        <div className="btn-row" data-reveal>
          <Link className="btn btn-cta" href={contactHref} data-magnetic>
            Talk to our team <span aria-hidden="true">→</span>
          </Link>
        </div>
        <StatRow stats={ind.stats} />
      </PageHero>

      <MediaBand name={ind.image} />

      <section className="section" data-shape="lattice" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="problems">
        <div className="container">
          <SectionHead label="The problem" title={<span id="problems">What holds {ind.title} teams back</span>} />
          <div className="feature-grid feature-grid-3" data-anim="alt">
            {ind.challenges.map((c, i) => (
              <article key={c.title} className="card feature-card" data-tilt>
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" data-shape={ind.shape} data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby="help">
        <div className="container">
          <SectionHead label="How we help" title={<span id="help">Services for {ind.title}</span>} />
          <div className="card-grid" data-anim="tilt">
            {related.map((s) => (
              <ServiceCard key={s.slug} service={s} index={services.indexOf(s)} />
            ))}
          </div>
          <div data-reveal className="audiences">
            <Label>Who we work with</Label>
            <ul className="tag-cloud" data-anim="pop">
              {ind.audiences.map((a) => (
                <li key={a} className="chip chip-accent">
                  {a}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {studies.length > 0 && (
        <section className="section" data-shape="galaxy" aria-labelledby="cases">
          <div className="container">
            <SectionHead label="Case studies" title={<span id="cases">{ind.title} in production</span>} />
            <div className="card-grid card-grid-2" data-anim="flip">
              {studies.map((c) => (
                <CaseCard key={c.slug} study={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section section-tight" data-shape="clusters" data-shape-scale="0.7" aria-labelledby="other">
        <div className="container">
          <Label>Other industries</Label>
          <h2 id="other" className="sr-only">
            Other industries
          </h2>
          <ul className="industry-list" data-anim="clip">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/industries/${o.slug}`} className="industry-row" data-preview={media[o.image].src}>
                  <span className="industry-code">{o.code}</span>
                  <span className="industry-title">{o.title}</span>
                  <span className="industry-short">{o.short}</span>
                  <span className="card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
