import Link from "next/link";
import { notFound } from "next/navigation";
import { contactHref } from "@/config/site";
import { orgId, pageMeta, pageUrl } from "@/lib/seo";
import { getService, groupOf, services } from "@/content/services";
import { caseStudies } from "@/content/case-studies";
import { getServiceDetail } from "@/content/service-details";
import { ServiceDetailSections, ServiceOverview, detailNav } from "@/components/sections/service-detail";
import { QualityTiers, SprintTimeline } from "@/components/sections/process-sections";
import { SectionNav, type NavItem } from "@/components/ui/section-nav";
import { ServiceBento } from "@/components/ui/service-bento";
import { FaqSection } from "@/components/sections/faq-section";
import { CaseCard, CtaBand, JsonLd, MediaBand, PageHero, SectionHead, breadcrumbLd } from "@/components/shared/ui";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s) return {};
  return pageMeta({ title: s.seo.title, description: s.seo.description, path: `/services/${s.slug}` });
}

export default async function ServicePage(props: PageProps<"/services/[slug]">) {
  const { slug } = await props.params;
  const s = getService(slug);
  if (!s) notFound();
  const group = groupOf(s);
  const detail = getServiceDetail(s.slug);
  const tagged = caseStudies.filter((c) => c.service === s.slug);
  // Every study for this service, its own first. Pages without a match fall back to two general ones where allowed.
  const matching = [...tagged, ...caseStudies.filter((c) => c.alsoServices?.includes(s.slug))];
  const related = matching.length || !detail?.anyCases ? matching : caseStudies.slice(0, 2);
  const hero = detail?.hero;
  // Same-group services first, then the rest, so the row is never empty.
  const others = [...services.filter((o) => o.slug !== s.slug && o.group === s.group), ...services.filter((o) => o.group !== s.group)].slice(0, 3);
  const process = !detail?.hideProcess;
  const nav: NavItem[] = [
    { id: "overview", label: "Overview" },
    ...detailNav(detail),
    ...(process ? [{ id: "process", label: "Process" }, { id: "quality", label: "Quality" }] : []),
    ...(related.length ? [{ id: "proof-section", label: "Case studies" }] : []),
    ...(detail?.faq ? [{ id: "faq", label: "FAQs" }] : []),
    { id: "related", label: "Related" },
  ];

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.seo.description,
          serviceType: s.title,
          category: s.group,
          url: pageUrl(`/services/${s.slug}`),
          provider: { "@id": orgId },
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
        {hero?.primary && hero.secondary ? (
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

      <SectionNav items={nav} label={s.title} />

      <ServiceOverview service={s} group={group} detail={detail} />

      {detail && <ServiceDetailSections detail={detail} title={s.title} />}

      {process && (
        <>
          {/* Service-specific SPRINT steps replace the generic ones where the doc provides them. */}
          <SprintTimeline steps={detail?.sprint?.steps} accent={detail?.sprint?.accent} />
          <QualityTiers />
        </>
      )}

      {related.length > 0 && (
        <section className="section" id="proof-section" data-section data-shape="galaxy" aria-labelledby="proof">
          <div className="container">
            <SectionHead label="Case studies" title={<span id="proof">{tagged.length ? `${s.title} in production` : "Selected case studies"}</span>} />
            <div className="card-grid card-grid-2 case-grid" data-anim="flip">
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

      <section className="section" id="related" data-section data-shape="network" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="more">
        <div className="container">
          <div className="split-head">
            <SectionHead label="More services" title={<span id="more">Related services</span>} />
            <Link href="/services" className="btn btn-ghost" data-reveal data-magnetic>
              All services →
            </Link>
          </div>
          <ServiceBento items={others} numberOf={(o) => services.indexOf(o) + 1} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
