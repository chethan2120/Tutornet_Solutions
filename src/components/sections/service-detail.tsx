import Image from "next/image";
import type { ServiceDetail } from "@/content/service-details";
import { media } from "@/content/media";
import { SectionHead, StatRow } from "@/components/shared/ui";
import { ServiceArt } from "@/components/sections/service-art";
import { AnnotationToggle, Tabs } from "@/components/sections/service-tabs";
import { AiTrainingLoop, AiTrainingSections, OtsSections } from "@/components/sections/service-extras";

/** The extra, service-specific sections that sit between the hero photo and the SPRINT process. */
export function ServiceDetailSections({ detail: d, title }: { detail: ServiceDetail; title: string }) {
  return (
    <>
      {(d.intro || d.capabilities) && (
        <section className="section" data-shape="lattice" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="svc-intro">
          <div className="container">
            {d.intro ? (
              <SectionHead label={d.intro.label} title={<span id="svc-intro">{d.intro.title}</span>} lead={d.intro.lead} />
            ) : (
              <SectionHead label={title} title={<span id="svc-intro">{d.capabilities!.title}</span>} />
            )}
            {d.capabilities && (
              <>
                {d.intro && <h3 className="svc-subhead">{d.capabilities.title}</h3>}
                <ol className="cap-grid" data-anim="tilt">
                  {d.capabilities.items.map((c) => (
                    <li key={c.code} className="card cap-card" data-tilt>
                      <span className="cap-art">
                        {c.image ? (
                          <Image
                            src={media[c.image].src}
                            alt={media[c.image].alt}
                            width={media[c.image].w}
                            height={media[c.image].h}
                            sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
                          />
                        ) : (
                          <ServiceArt name={c.art} />
                        )}
                      </span>
                      <span className="num-card-n">{c.code}</span>
                      <h3>{c.title}</h3>
                      <p className="muted">{c.body}</p>
                      <p className="cap-examples">
                        <span className="label">Examples</span> {c.examples}
                      </p>
                    </li>
                  ))}
                </ol>
              </>
            )}
            {d.aiTraining && <AiTrainingLoop data={d.aiTraining} />}
          </div>
        </section>
      )}

      {d.aiTraining && <AiTrainingSections data={d.aiTraining} title={title} />}
      {d.ots && <OtsSections data={d.ots} title={title} />}

      {d.collect && (
        <section className="section" data-shape="wave" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="svc-collect">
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
        <section className="section section-tight" data-shape="network" data-shape-x="-0.5" data-shape-scale="0.75" aria-labelledby="svc-projects">
          <div className="container">
            <SectionHead label={title} title={<span id="svc-projects">{d.projects.title}</span>} />
          </div>
          {d.projects.items.some((p) => p.image) ? (
            <ul className="project-grid container">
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
            <ul className="hscroll container" tabIndex={0} aria-label={d.projects.title}>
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
        <section className="section section-tight" data-shape="dust" aria-labelledby="svc-stats">
          <div className="container">
            <SectionHead label={title} title={<span id="svc-stats">{d.stats.title}</span>} />
            <StatRow stats={d.stats.items} xl />
          </div>
        </section>
      )}

      {d.samples && (
        <section className="section" data-shape="rings" data-shape-x="0.5" data-shape-scale="0.8" aria-labelledby="svc-samples">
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
                        <span className="chip">Illustrative sample</span>
                      </div>
                      <p className="muted">{s.caption}</p>
                      <dl className="sample-lines">
                        {s.lines.map((l, i) => (
                          <div key={i}>
                            {l.k && <dt>{l.k}</dt>}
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

      {d.annotationOutput && (
        <section className="section" data-shape="lattice" data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby="svc-output">
          <div className="container">
            <SectionHead label={title} title={<span id="svc-output">{d.annotationOutput.title}</span>} lead="From raw image to annotated output" />
            <div className="anno-grid" data-reveal>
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
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
