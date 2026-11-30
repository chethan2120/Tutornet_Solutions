import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { serviceGroups, services } from "@/content/services";
import { sprint, sprintProcess } from "@/content/home-data";
import { CtaBand, JsonLd, Label, PageHero, breadcrumbLd } from "@/components/shared/ui";
import { media } from "@/content/media";

export const metadata = pageMeta({
  title: "Services: AI Data Solutions, Language & Localization, Domain Specific, EdTech & Operations",
  description:
    "Data collection, data annotation & processing, AI training & evaluation, OTS datasets, language & linguistic services, multimedia localization, healthcare & medical, BFSI, telecommunications, e-learning solutions and business process outsourcing.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Services", path: "/services" }])} />
      <PageHero
        shape="helix"
        label="Services"
        title="Services for AI data"
        accent="and language projects."
        lead="AI Data Solutions · Language & Localization · Domain Specific · EdTech & Operations"
        crumbs={[{ href: "/services", label: "Services" }]}
      />

      {serviceGroups.map((group, gi) => (
        <section
          key={group.id}
          id={group.id}
          className="section section-tight"
          data-shape={(["network", "rings", "lattice", "helix"] as const)[gi]}
          data-shape-x="0.5"
          data-shape-scale="0.85"
          aria-labelledby={`group-${group.id}`}
        >
          <div className="container">
            <h2 id={`group-${group.id}`} className="label group-label">
              [ {group.name} ]
            </h2>
            <ul className="service-rows" data-anim="alt">
              {services
                .filter((s) => s.group === group.name)
                .map((s) => {
                  const n = services.indexOf(s) + 1;
                  return (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="service-row service-row-plain" data-preview={media[s.image].src}>
                        <span className="label">{String(n).padStart(2, "0")}</span>
                        <span className="service-row-title">{s.title}</span>
                        <span className="service-row-body">{s.short}</span>
                        <span className="card-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </div>
        </section>
      ))}

      <section className="section" data-shape="wave" data-shape-y="-0.6" aria-labelledby="how">
        <div className="container">
          <Label>{sprintProcess.label}</Label>
          <h2 id="how" className="h2" data-anim="words">
            {sprintProcess.title} <span className="accent">{sprintProcess.accent}</span>
          </h2>
          <ol className="method-grid method-compact method-6" data-anim="tilt">
            {sprint.map((m) => (
              <li key={m.code} className="card method-card">
                <span className="method-num">{m.code}</span>
                <h3>{m.title}</h3>
                <p className="method-lead">{m.lead}</p>
                <p className="method-body">{m.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
