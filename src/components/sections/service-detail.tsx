import Image from "next/image";
import Link from "next/link";
import type { Service, ServiceGroup } from "@/content/services";
import type { ServiceDetail } from "@/content/service-details";
import { media } from "@/content/media";
import { contactHref } from "@/config/site";
import { SectionHead, StatRow } from "@/components/shared/ui";
import { ServiceArt } from "@/components/sections/service-art";
import { AudioAnnotationFigure } from "@/components/sections/audio-annotation-figure";
import { AnnotationToggle, Tabs } from "@/components/sections/service-tabs";
import { AiTrainingLoop, AiTrainingSections, OtsSections } from "@/components/sections/service-extras";
import { StickyReveal } from "@/components/ui/sticky-reveal";
import { ChapterSections, ContentBlocks } from "@/components/sections/service-blocks";
import { EdtechAudienceSection, EdtechSubjectsSection, EdtechWhySection } from "@/components/sections/industry-sections";
import type { NavItem } from "@/components/ui/section-nav";

/** In-page nav entries for the service-specific sections, in page order. */
export function detailNav(d: ServiceDetail | undefined): NavItem[] {
  if (!d) return [];
  const out: NavItem[] = [];
  if (d.capabilities) out.push({ id: "capabilities", label: "Capabilities" });
  if (d.aiTraining) out.push({ id: "workspace", label: "Workspace" }, { id: "configure", label: "Configure" }, { id: "console", label: "Evaluation" });
  if (d.ots) out.push({ id: "ots-categories", label: "Datasets" }, { id: "egocentric", label: "Egocentric" }, { id: "audio", label: "Speech & audio" }, { id: "licensing", label: "Licensing" }, { id: "ots-trade", label: "Buy & sell" });
  if (d.collect) out.push({ id: "collect", label: "What we collect" });
  if (d.projects) out.push({ id: "projects", label: "Projects" });
  if (d.stats) out.push({ id: "scale", label: "Scale" });
  if (d.samples) out.push({ id: "samples", label: "Samples" });
  if (d.specialty) out.push({ id: "specialty", label: "Core specialty" });
  if (d.annotationOutput) out.push({ id: "output", label: "Output" });
  for (const c of d.chapters ?? []) if (c.nav !== false) out.push({ id: c.id, label: c.nav ?? c.label });
  if (d.edtechExtras) out.push({ id: "audiences", label: "Who we support" }, { id: "why", label: "Why us" }, { id: "subjects", label: "Subjects" });
  return out;
}

/** The extra, service-specific sections that sit between the overview and the SPRINT process. */
export function ServiceDetailSections({ detail: d, title }: { detail: ServiceDetail; title: string }) {
  return (
    <>
      {d.capabilities && (
        <section className="section" id="capabilities" data-section data-shape="lattice" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="svc-cap">
          <div className="container">
            <SectionHead label={title} title={<span id="svc-cap">{d.capabilities.title}</span>} />
            <StickyReveal
              label={d.capabilities.title}
              items={d.capabilities.items.map((c) => ({
                id: `cap-${c.code}`,
                kicker: c.code,
                title: c.title,
                caption: c.title,
                body: <p>{c.body}</p>,
                extra: (
                  <p className="cap-examples">
                    <span className="label">Examples</span> {c.examples}
                  </p>
                ),
                visual: c.image ? (
                  <Image src={media[c.image].src} alt={media[c.image].alt} width={media[c.image].w} height={media[c.image].h} sizes="(max-width: 960px) 100vw, 640px" />
                ) : (
                  <span className="sr-art">
                    <ServiceArt name={c.art} />
                  </span>
                ),
              }))}
            />
          </div>
        </section>
      )}

      {d.aiTraining && <AiTrainingSections data={d.aiTraining} title={title} />}
      {d.ots && <OtsSections data={d.ots} title={title} />}

      {d.collect && (
        <section className="section" id="collect" data-section data-shape="wave" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="svc-collect">
          <div className="container">
            <SectionHead label={title} title={<span id="svc-collect">{d.collect.title}</span>} />
            <div className="card svc-tabs-card" data-reveal>
              <Tabs
                label="Data types"
                tabs={d.collect.tabs.map((t) => ({
                  id: t.id,
                  tab: t.tab,
                  content: (
                    <div className="collect-panel">
                      <div>
                        <h3>{t.title}</h3>
                        <p className="muted">{t.body}</p>
                        <div className="collect-note">
                          <p className="label">Where it is used</p>
                          <p>{t.note}</p>
                        </div>
                      </div>
                      <div>
                        <p className="label">What we collect</p>
                        <ul className="tick-list is-accent">
                          {t.items.map((it) => (
                            <li key={it}>{it}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ),
                }))}
              />
            </div>
          </div>
        </section>
      )}

      {d.projects && (
        <section className="section section-tight" id="projects" data-section data-shape="network" data-shape-x="-0.5" data-shape-scale="0.75" aria-labelledby="svc-projects">
          <div className="container">
            <SectionHead label={title} title={<span id="svc-projects">{d.projects.title}</span>} />
          </div>
          {d.projects.items.some((p) => p.image) ? (
            <ul className="project-grid container" data-anim="curtain">
              {d.projects.items.map((p) => {
                const shot = p.image ? media[p.image] : undefined;
                return (
                  <li key={p.title} className="card project-card">
                    <span className="project-art">
                      {shot ? (
                        <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(max-width: 720px) 100vw, 40vw" />
                      ) : (
                        <ServiceArt name={p.art} />
                      )}
                    </span>
                    <h3>{p.title}</h3>
                    <p className="muted">{p.body}</p>
                  </li>
                );
              })}
            </ul>
          ) : (
            <ul className="hscroll container" tabIndex={0} aria-label={d.projects.title} data-anim="flip">
              {d.projects.items.map((p) => (
                <li key={p.title} className="card hscroll-card">
                  <span className="hscroll-art">
                    <ServiceArt name={p.art} />
                  </span>
                  <h3>{p.title}</h3>
                  <p className="muted">{p.body}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}

      {d.stats && (
        <section className="section section-tight" id="scale" data-section data-shape="dust" aria-labelledby="svc-stats">
          <div className="container">
            <SectionHead label={title} title={<span id="svc-stats">{d.stats.title}</span>} />
            <StatRow stats={d.stats.items} xl />
          </div>
        </section>
      )}

      {d.samples && (
        <section className="section" id="samples" data-section data-shape="rings" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="svc-samples">
          <div className="container">
            <SectionHead label={title} title={<span id="svc-samples">{d.samples.title}</span>} lead="Explore sample deliverables by data type" />
            <div className="card svc-tabs-card" data-reveal>
              <Tabs
                label="Sample deliverables"
                tabs={d.samples.tabs.map((s) => ({
                  id: s.id,
                  tab: s.tab,
                  content: (
                    <div className="sample-panel">
                      <div className="sample-head">
                        <h3>{s.title}</h3>
                        <a
                          className="pair-btn sample-file"
                          href={s.href ?? contactHref}
                          {...(s.href ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        >
                          <strong>{s.file}</strong> {s.href ? s.action : "Request sample"} <span aria-hidden="true">→</span>
                        </a>
                      </div>
                      {s.caption && <p className="muted">{s.caption}</p>}
                      <dl className="sample-lines">
                        {s.lines.map((l) => (
                          <div key={l.k}>
                            <dt>{l.k}</dt>
                            <dd>{l.v}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  ),
                }))}
              />
            </div>
          </div>
        </section>
      )}

      {d.specialty && (
        <section className="section" id="specialty" data-section data-shape="wave" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="svc-specialty">
          <div className="container">
            <SectionHead label={d.specialty.label} title={<span id="svc-specialty">{d.specialty.title}</span>} lead={d.specialty.lead} />
            <AudioAnnotationFigure />
            <StatRow stats={d.specialty.stats} />
            <h3 className="svc-subhead">{d.specialty.coverageTitle}</h3>
            <ol className="coverage-grid" data-anim="pop">
              {d.specialty.coverage.map((c, i) => (
                <li key={c}>
                  <span className="pair-no">{String(i + 1).padStart(2, "0")}</span>
                  {c}
                </li>
              ))}
            </ol>
          </div>
        </section>
      )}

      {d.annotationOutput && (
        <section className="section" id="output" data-section data-shape="lattice" data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby="svc-output">
          <div className="container">
            <SectionHead label={title} title={<span id="svc-output">{d.annotationOutput.title}</span>} lead="From raw image to annotated output" />
            <div className="anno-grid" data-anim="alt">
              <div className="card anno-card">
                <AnnotationToggle />
              </div>
              <div className="card anno-card">
                <p className="label">Illustrative Annotation Records</p>
                <table className="anno-table">
                  <thead>
                    <tr>
                      <th scope="col">Object</th>
                      <th scope="col">Label</th>
                      <th scope="col">Annotation</th>
                    </tr>
                  </thead>
                  <tbody>
                    {d.annotationOutput.records.map((r) => (
                      <tr key={r.object}>
                        <td>{r.object}</td>
                        <td>{r.label}</td>
                        <td>
                          <span className={`chip${r.annotation === "Segmentation" ? "" : " chip-accent"}`}>{r.annotation}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <a className="pair-btn anno-sample" href={d.annotationOutput.sample.href} target="_blank" rel="noopener noreferrer">
                  Click to Explore Real Sample <strong>{d.annotationOutput.sample.file}</strong> <span aria-hidden="true">→</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Offset by title so pages built from the same template (the domain pages) start on different chapter layouts. */}
      {d.chapters && <ChapterSections chapters={d.chapters} offset={title.length % 3} />}

      {d.edtechExtras && (
        <>
          <EdtechAudienceSection />
          <EdtechWhySection />
          <EdtechSubjectsSection />
        </>
      )}
    </>
  );
}

/** "Translation, transcription and linguistic validation" → ["Translation", "Transcription", "Linguistic validation"] */
function scopeOf(short: string) {
  return short
    .split(/,\s*|\s+and\s+/)
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => x[0].toUpperCase() + x.slice(1));
}

/**
 * Opening section of every service page: what the service is (from the content doc where it
 * has an intro) beside an at-a-glance bento built only from facts already stated on the site.
 */
export function ServiceOverview({
  service: s,
  group,
  detail: d,
}: {
  service: Service;
  group: { name: ServiceGroup; id: string };
  detail?: ServiceDetail;
}) {
  const scope = scopeOf(s.short);
  const process = !d?.hideProcess;
  return (
    <section className="section" id="overview" data-section data-shape="lattice" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="svc-overview">
      <div className="container">
        <div className="overview">
          <div>
            <SectionHead
              label={d?.intro?.label ?? `${group.name} · Overview`}
              title={<span id="svc-overview">{d?.intro?.title ?? `${s.title} at Tutornet Solutions`}</span>}
              lead={
                d?.intro?.lead ??
                `${s.title} is part of our ${group.name} service line${process ? ", delivered through the SPRINT framework and checked through three-tier quality assurance" : ""}`
              }
            />
          </div>
          <dl className="glance" data-anim="pop">
            <div className="card glance-item is-wide">
              <dt className="glance-k">What it covers</dt>
              <dd>
                <ul className="chips">
                  {scope.map((x) => (
                    <li key={x} className="chip chip-accent">
                      {x}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
            <div className={`card glance-item${process ? "" : " is-wide"}`}>
              <dt className="glance-k">Service line</dt>
              <dd className="glance-v is-small">
                <Link href={`/services#${group.id}`}>{group.name} →</Link>
              </dd>
            </div>
            {process && (
              <div className="card glance-item">
                <dt className="glance-k">Delivery</dt>
                <dd>
                  <span className="glance-v">SPRINT</span>
                  <p>Six-stage delivery framework</p>
                </dd>
              </div>
            )}
            {process && (
              <div className="card glance-item">
                <dt className="glance-k">Quality</dt>
                <dd>
                  <span className="glance-v">3-tier QA</span>
                  <p>Language expert, senior QA and final audit</p>
                </dd>
              </div>
            )}
            <div className="card glance-item">
              <dt className="glance-k">Contributor network</dt>
              <dd>
                <span className="glance-v">1.5 Lakh+</span>
                <p>Contributors supporting diverse projects</p>
              </dd>
            </div>
            {!process && (
              <div className="card glance-item">
                <dt className="glance-k">Languages</dt>
                <dd>
                  <span className="glance-v">40+</span>
                  <p>With more languages available on request</p>
                </dd>
              </div>
            )}
          </dl>
        </div>
        {d?.aiTraining && <AiTrainingLoop data={d.aiTraining} />}
        {d?.introBlocks && (
          <div className="overview-blocks">
            <ContentBlocks blocks={d.introBlocks} />
          </div>
        )}
      </div>
    </section>
  );
}
