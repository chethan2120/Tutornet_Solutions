import Link from "next/link";
import { notFound } from "next/navigation";
import { contactHref, site } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { getService, groupOf, services } from "@/content/services";
import { caseStudies } from "@/content/case-studies";
import { qa, qaTiers, sprint, sprintProcess } from "@/content/home-data";
import { getServiceDetail } from "@/content/service-details";
import { ServiceDetailSections } from "@/components/sections/service-detail";
import { FaqSection } from "@/components/sections/faq-section";
import { CaseCard, CtaBand, JsonLd, MediaBand, PageHero, SectionHead, ServiceCard, breadcrumbLd } from "@/components/shared/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: `${s.title} | ${s.group}`, description: s.short, path: `/services/${s.slug}` });
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s) notFound();
  const group = groupOf(s);
  const detail = getServiceDetail(s.slug);
  // Service-specific SPRINT steps replace the generic ones where the doc provides them.
  const steps: { code: string; title: string; lead: string; body?: string }[] = detail?.sprint?.steps ?? sprint;
  const tagged = caseStudies.filter((c) => c.service === s.slug);
  const related = (tagged.length || !detail?.anyCases ? tagged : caseStudies).slice(0, 2);
  const hero = detail?.hero;
  // Same-group services first, then the rest, so the row is never empty.
  const others = [...services.filter((o) => o.slug !== s.slug && o.group === s.group), ...services.filter((o) => o.group !== s.group)].slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.short,
          serviceType: s.title,
          provider: { "@type": "Organization", name: site.name, url: site.url },
          areaServed: "Worldwide",
        }}
      />
      <JsonLd data={breadcrumbLd([{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }])} />

      <PageHero
        shape={s.shape}
        label={s.group}
        title={hero?.title ?? s.title}
        accent={hero?.accent}
        lead={hero?.lead ?? s.short}
        crumbs={[
          { href: `/services#${group.id}`, label: "Services" },
          { href: `/services/${s.slug}`, label: s.title },
        ]}
      >
        {hero ? (
          <div className="btn-row" data-reveal>
            <a className="btn btn-cta" href={hero.primary.href} data-magnetic>
              {hero.primary.label} <span aria-hidden="true">↓</span>
            </a>
            <a className="btn btn-ghost" href={hero.secondary.href} data-magnetic>
              {hero.secondary.label} →
            </a>
          </div>
        ) : (
          <div className="btn-row" data-reveal>
            <Link className="btn btn-cta" href={contactHref} data-magnetic>
              Discuss Your Project <span aria-hidden="true">→</span>
            </Link>
            <Link className="btn btn-ghost" href={`/services#${group.id}`} data-magnetic>
              All {group.name} →
            </Link>
          </div>
        )}
      </PageHero>

      <MediaBand name={s.image} />

      {detail && <ServiceDetailSections detail={detail} title={s.title} />}

      {!detail?.hideProcess && (
      <>
      <section className="section" data-shape="wave" data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby="process">
        <div className="container">
          <SectionHead label={sprintProcess.label} title={<span id="process">{sprintProcess.title} <span className="accent">{detail?.sprint?.accent ?? sprintProcess.accent}</span></span>} />
          <ol className="method-grid method-compact method-6" data-anim="tilt">
            {steps.map((m) => (
              <li key={m.code} className="card method-card">
                <span className="method-num">{m.code}</span>
                <h3>{m.title}</h3>
                <p className="method-lead">{m.lead}</p>
                {m.body && <p className="method-body">{m.body}</p>}
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" data-shape="lattice" data-shape-x="0.5" data-shape-scale="0.75" aria-labelledby="tiers">
        <div className="container">
          <SectionHead label={qa.label} title={<span id="tiers">{qa.title}</span>} lead={qa.lead} />
          <div className="tier-grid" data-anim="flip">
            {qaTiers.map((q, i) => (
              <article key={q.code} className={`card tier-card${i === 0 ? " is-featured" : ""}`} data-tilt>
                <p className="label">Tier {q.code}</p>
                <h3>{q.title}</h3>
                <p className="muted">{q.body}</p>
              </article>
            ))}
          </div>
          <p className="why-line" data-reveal>
            {qa.line.join(" ")} <span className="accent">{qa.lineAccent}</span>
          </p>
        </div>
      </section>
      </>
      )}

      {related.length > 0 && (
        <section className="section" data-shape="galaxy" aria-labelledby="proof">
          <div className="container">
            <SectionHead label="Case studies" title={<span id="proof">{tagged.length ? `${s.title} in production` : "Selected case studies"}</span>} />
            <div className="card-grid card-grid-2" data-anim="flip">
              {related.map((c) => (
                <CaseCard key={c.slug} study={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      {detail?.faq && (
        <FaqSection
          groups={[detail.faq]}
          title={detail.faq.group}
          accent="FAQs"
          lead={`Common questions about ${detail.faq.group}. Can't find yours? Get in touch and we'll answer it directly`}
          structuredData
        />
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
