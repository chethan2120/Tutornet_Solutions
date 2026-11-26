import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { serviceGroups, services } from "@/content/services";
import { method } from "@/content/home-data";
import { CtaBand, JsonLd, Label, PageHero, breadcrumbLd } from "@/components/shared/ui";
import { media } from "@/content/media";

export const metadata = pageMeta({
  title: "Services: Speech Data, LLM Evaluation, Transcription & Localization",
  description:
    "Six service lines from Tutornet Solutions: speech and audio data, image and multimodal data, LLM and AI evaluation, medical transcription, localization and EdTech content.",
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
        lead="Integrated language services and human data operations for AI development workflows. Scope, staffing, volumes and quality criteria are confirmed against each brief before work begins."
        crumbs={[{ href: "/services", label: "Services" }]}
      />

      {serviceGroups.map((group, gi) => (
        <section
          key={group}
          className="section section-tight"
          data-shape={["network", "lattice", "rings"][gi] as string}
          data-shape-x="0.5"
          data-shape-scale="0.85"
          aria-labelledby={`group-${gi}`}
        >
          <div className="container">
            <Label>{`0${gi + 1} — ${group}`}</Label>
            <h2 id={`group-${gi}`} className="sr-only">
              {group}
            </h2>
            <ul className="service-rows" data-anim="alt">
              {services
                .filter((s) => s.group === group)
                .map((s) => {
                  const n = services.indexOf(s) + 1;
                  return (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="service-row" data-preview={media[s.image].src}>
                        <span className="label">
                          {String(n).padStart(2, "0")} / {s.code}
                        </span>
                        <span className="service-row-title">{s.title}</span>
                        <span className="service-row-body">{s.short}</span>
                        <span className="chips">
                          {s.formats.slice(0, 3).map((f) => (
                            <span key={f} className="chip">
                              {f}
                            </span>
                          ))}
                        </span>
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
          <Label>Our delivery process</Label>
          <h2 id="how" className="h2" data-anim="words">
            Recruit · Enable · Monitor · <span className="accent">Validate</span>
          </h2>
          <ol className="method-grid method-compact method-4" data-anim="tilt">
            {method.map((m) => (
              <li key={m.code} className="card method-card">
                <span className="method-num">{m.code}</span>
                <h3>{m.title}</h3>
                <p className="method-lead">{m.lead}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
