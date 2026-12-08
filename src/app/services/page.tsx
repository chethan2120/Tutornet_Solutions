import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";
import { serviceGroups, services } from "@/content/services";
import { CtaBand, JsonLd, Label, PageHero, breadcrumbLd } from "@/components/shared/ui";
import { SectionNav } from "@/components/ui/section-nav";
import { ServiceBento } from "@/components/ui/service-bento";
import { QualityTiers, SprintTimeline } from "@/components/sections/process-sections";

export const metadata = pageMeta({
  title: "Services: AI Data Solutions, Language & Localization, Domain Specific, EdTech & Operations",
  description:
    "Data collection, data annotation & processing, AI training & evaluation, OTS datasets, language & linguistic services, multimedia localization, healthcare & medical, BFSI, telecommunications, e-learning solutions and business process outsourcing",
  path: "/services",
});

const groupShapes = ["network", "rings", "lattice", "helix"] as const;

export default function ServicesPage() {
  const nav = [
    ...serviceGroups.map((g) => ({ id: g.id, label: g.name })),
    { id: "process", label: "SPRINT process" },
    { id: "quality", label: "Quality" },
  ];

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Services", path: "/services" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Tutornet Solutions services",
          itemListElement: services.map((s, i) => ({ "@type": "ListItem", position: i + 1, name: s.title, url: `${site.url}/services/${s.slug}` })),
        }}
      />
      <PageHero
        shape="helix"
        label="Services"
        title="Services for AI data"
        accent="and language projects"
        lead="AI Data Solutions · Language & Localization · Domain Specific · EdTech & Operations"
        crumbs={[{ href: "/services", label: "Services" }]}
      >
        <dl className="hero-facts" data-reveal>
          <div>
            <dt>Services</dt>
            <dd>{services.length}</dd>
          </div>
          <div>
            <dt>Service lines</dt>
            <dd>{serviceGroups.length}</dd>
          </div>
          <div>
            <dt>Delivery stages</dt>
            <dd>6</dd>
          </div>
          <div>
            <dt>QA tiers</dt>
            <dd>3</dd>
          </div>
        </dl>
      </PageHero>

      <SectionNav items={nav} label="Service lines" />

      {serviceGroups.map((group, gi) => {
        const list = services.filter((s) => s.group === group.name);
        return (
          <section
            key={group.id}
            id={group.id}
            data-section
            className="section section-tight"
            data-shape={groupShapes[gi]}
            data-shape-x={gi % 2 ? "-0.5" : "0.5"}
            data-shape-scale="0.85"
            aria-labelledby={`group-${group.id}`}
          >
            <div className="container svc-group">
              <div className="svc-group-side">
                <span className="svc-group-num" aria-hidden="true">
                  {String(gi + 1).padStart(2, "0")}
                </span>
                <Label>
                  {list.length} {list.length === 1 ? "service" : "services"}
                </Label>
                <h2 id={`group-${group.id}`} className="h2" data-anim="words">
                  {group.name}
                </h2>
                <ul className="svc-group-list">
                  {list.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`}>{s.title}</Link>
                    </li>
                  ))}
                </ul>
                {group.id === "domain-specific" && (
                  <Link className="svc-group-more" href="/services/healthcare-medical#other-domains">
                    Explore other domains
                  </Link>
                )}
              </div>
              <ServiceBento items={list} numberOf={(s) => services.indexOf(s) + 1} />
            </div>
          </section>
        );
      })}

      <SprintTimeline />
      <QualityTiers />

      <CtaBand />
    </>
  );
}
