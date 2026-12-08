import Image from "next/image";
import { Fragment } from "react";
import type { Block, CardItem, Chapter } from "@/content/blocks";
import { media } from "@/content/media";
import { ScriptWall, SectionHead } from "@/components/shared/ui";
import { FeatureGrid } from "@/components/ui/feature-grid";
import type { CSSProperties } from "react";
import { StickyReveal } from "@/components/ui/sticky-reveal";

const pad = (i: number) => String(i + 1).padStart(2, "0");
const isExternal = (href: string) => /^https?:/.test(href);
const ext = (href: string) => (isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {});

/** Background particle shapes cycled through the chapters so neighbouring sections differ. */
const shapes = ["lattice", "wave", "rings", "network", "clusters"] as const;

/** Card-grid entrances cycled through the chapters, so each chapter arrives differently. */
const gridAnims = ["grid", "tilt", "flip", "curtain", "alt"] as const;
type GridAnim = (typeof gridAnims)[number];

/**
 * Chapter header layouts, cycled (with a per-page offset) so consecutive chapters — and the
 * domain pages that share one template — never repeat the same structure back to back.
 *   index  heading left, a large outlined chapter number on the right that drifts on scroll
 *   center heading and block headings centred over the content
 *   split  label + heading left, lead right, a rule drawing across beneath them
 */
const headVariants = ["index", "center", "split"] as const;

/**
 * Columns for a row of `n` equal items, at most `max` per row: an exact divisor when there is
 * one (6 → 3, 8 → 4), otherwise `max` with the short last row centred (7 → 4 + 3), so rows
 * are always symmetrical instead of leaving an orphan hanging on the left.
 */
function balanced(n: number, max = 4): CSSProperties {
  let cols = Math.min(n, max);
  if (n > max) for (let c = max; c >= 2; c--) if (n % c === 0 && c >= max - 1) { cols = c; break; }
  return { ["--cols" as string]: cols } as CSSProperties;
}

function BlockHead({ title, lead, first }: { title?: string; lead?: string; first?: boolean }) {
  if (!title && !lead) return null;
  return (
    <div className={`blk-head${first ? " is-first" : ""}`}>
      {title && <h3 className="svc-subhead">{title}</h3>}
      {lead && <p className="muted svc-sublead">{lead}</p>}
    </div>
  );
}

function CardFoot({ c }: { c: CardItem }) {
  if (!c.list?.length && !c.example) return null;
  return (
    <>
      {c.list && (
        <ul className="tick-list is-accent blk-list">
          {c.list.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
      )}
      {c.example && (
        <p className="blk-example">
          {c.exampleLabel && <span className="label">{c.exampleLabel}</span>}
          <code>{c.example}</code>
        </p>
      )}
    </>
  );
}

/** Highlights annotation tags such as SOUND:BREATH or PAUSE:SHORT inside a transcript line. */
function TaggedText({ text }: { text: string }) {
  return (
    <>
      {text.split(/([A-Z]+:[A-Z]+)/).map((part, i) =>
        /^[A-Z]+:[A-Z]+$/.test(part) ? (
          <span key={i} className="tsc-tag">
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        ),
      )}
    </>
  );
}

export function ContentBlock({ b, first, anim = "grid" }: { b: Block; first?: boolean; anim?: GridAnim }) {
  const head = <BlockHead title={b.title} lead={b.lead} first={first} />;

  switch (b.kind) {
    case "cards":
      if (b.scroll)
        return (
          <div className="blk">
            {head}
            <ul className="is-balanced blk-tiles" style={balanced(b.items.length, 6)} data-anim="flip" aria-label={b.title}>
              {b.items.map((c, i) => (
                <li key={c.title} className={`card blk-hcard${c.image ? " has-photo" : ""}`}>
                  {c.image && <Image className="blk-hcard-img" src={media[c.image].src} alt="" width={media[c.image].w} height={media[c.image].h} sizes="(max-width: 860px) 50vw, 33vw" />}
                  <span className="num-card-n">{c.code ?? pad(i)}</span>
                  <h4>{c.title}</h4>
                  {c.body && <p>{c.body}</p>}
                  <span className="blk-hcard-glow" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>
        );
      return (
        <div className="blk">
          {head}
          <FeatureGrid
            label={b.title}
            anim={anim}
            cols={b.cols ?? 3}
            seed={b.items.length + (b.title?.length ?? 0)}
            headingLevel={4}
            live={b.live}
            items={b.items.map((c) => ({
              title: c.title,
              code: c.code,
              tag: c.tag,
              emoji: c.emoji,
              body: c.body ? <p>{c.body}</p> : null,
              foot: c.list?.length || c.example ? <CardFoot c={c} /> : undefined,
            }))}
          />
        </div>
      );

    case "flow":
      return (
        <div className="blk">
          {head}
          <ol className={`blk-flow${b.vertical ? " is-vertical" : ""}`} data-anim="sequence" style={{ ["--n" as string]: b.steps.length } as React.CSSProperties}>
            {b.steps.map((s, i) => (
              <li key={s.title} className={`blk-flow-step${s.options ? " has-options" : ""}`}>
                <span className="blk-flow-n">{s.code ?? pad(i)}</span>
                <div className="blk-flow-text">
                  <h4>{s.title}</h4>
                  {s.sub && <p>{s.sub}</p>}
                </div>
                {s.options && (
                  <ul className="blk-flow-options">
                    {s.options.map((o) => (
                      <li key={o.title}>
                        <strong>{o.title}</strong>
                        {o.sub && <span>{o.sub}</span>}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </div>
      );

    case "pairs":
      return (
        <div className="blk">
          {head}
          <div className={`blk-pairs blk-pairs-${Math.min(b.items.length, 3)}`} data-anim="tilt">
            {b.items.map((p) => (
              <article key={p.tag} className="card blk-pair">
                <div className="blk-pair-top">
                  <span className="label">{p.tag}</span>
                  {p.meta && <span className="chip chip-accent">{p.meta}</span>}
                </div>
                {p.body && <p className="blk-pair-body">{p.body}</p>}
                <dl className="blk-pair-rows">
                  {p.rows.map((r) => (
                    <div key={r.k} className={r.tone ? `is-${r.tone}` : undefined}>
                      <dt>{r.k}</dt>
                      <dd lang={r.lang}>{r.v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>
          {b.note && <p className="eval-note">{b.note}</p>}
        </div>
      );

    case "checks":
      return (
        <div className="blk">
          {head}
          <ol
            className={`blk-checks is-balanced${b.items.some((x) => x.body) ? "" : " is-compact"}`}
            style={balanced(b.items.length, b.items.some((x) => x.body) ? 5 : 4)}
            data-anim="sequence"
          >
            {b.items.map((c, i) => (
              <li key={c.title}>
                <span className="blk-check-k">
                  {b.kicker ? `${b.kicker} ` : ""}
                  {pad(i)}
                </span>
                <span className="blk-check-mark" aria-hidden="true">
                  ✓
                </span>
                <h4>{c.title}</h4>
                {c.body && <p>{c.body}</p>}
              </li>
            ))}
          </ol>
        </div>
      );

    case "lists":
      if (b.layout === "spread")
        return (
          <div className="blk blk-spread">
            {head}
            {b.columns.map((col) =>
              col.chips ? (
                <div key={col.title} className="card blk-spread-spec">
                  <div className="blk-spread-spec-head">
                    <p className="label">{col.title}</p>
                    <span className="blk-spread-count">{String(col.items.length).padStart(2, "0")}</span>
                    <span className="blk-spread-count-label">areas covered</span>
                  </div>
                  <ul className="tag-cloud" data-anim="pop" aria-label={col.title}>
                    {col.items.map((x) => (
                      <li key={x} className="chip chip-accent">
                        {x}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div key={col.title} className="blk-spread-row">
                  <p className="label">{col.title}</p>
                  <ol className="is-balanced blk-tiles" style={balanced(col.items.length, 4)} data-anim="flip" aria-label={col.title}>
                    {col.items.map((x, i) => (
                      <li key={x} className="card blk-hcard">
                        <span className="num-card-n">{pad(i)}</span>
                        <h4>{x}</h4>
                        <span className="blk-hcard-glow" aria-hidden="true" />
                      </li>
                    ))}
                  </ol>
                </div>
              ),
            )}
          </div>
        );
      return (
        <div className="blk">
          {head}
          <div className={`blk-lists blk-lists-${b.columns.length}`} data-anim="alt">
            {b.columns.map((col) => (
              <div key={col.title} className="card blk-list-card">
                <p className="label">{col.title}</p>
                {col.chips ? (
                  <ul className="tag-cloud">
                    {col.items.map((x) => (
                      <li key={x} className="chip chip-accent">
                        {x}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <ul className="tick-list is-accent blk-list">
                    {col.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      );

    case "chips":
      return (
        <div className="blk">
          {head}
          <ul className={`blk-chips${b.big ? " is-big" : ""}`} data-anim="pop">
            {b.items.map((x) => (
              <li key={x} className="chip chip-accent">
                {x}
              </li>
            ))}
          </ul>
          {b.cta && (
            <a className="btn btn-ghost blk-cta" href={b.cta.href} {...ext(b.cta.href)} data-magnetic>
              {b.cta.label} <span aria-hidden="true">↗</span>
            </a>
          )}
        </div>
      );

    case "links":
      return (
        <div className="blk">
          {head}
          <div className="card sample-board">
            <div className="sample-board-group">
              {b.label && <p className="sample-board-label">{b.label}</p>}
              <ul className="blk-links is-balanced" style={balanced(b.items.length, 4)} data-anim="curtain">
                {b.items.map((l, i) => (
                  <li key={l.title}>
                    <span className="pair-no">{l.meta ?? `SAMPLE ${pad(i)}`}</span>
                    <h4>{l.title}</h4>
                    {l.sub && <p className="muted">{l.sub}</p>}
                    <a className="pair-btn" href={l.href} {...ext(l.href)} aria-label={`${l.cta ?? "View sample"}: ${l.title}`}>
                      <span aria-hidden="true">▶</span> {l.cta ?? "View sample"}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );

    case "reveal":
      return (
        <div className="blk">
          {head}
          <StickyReveal
            label={b.title ?? "Capabilities"}
            items={b.items.map((c) => {
              const [from, to] = c.example.split("→").map((x) => x.trim());
              return {
                id: `rv-${c.code}`,
                kicker: c.code,
                title: c.title,
                caption: c.title,
                body: (
                  <>
                    <p className="blk-tagline">{c.tagline}</p>
                    <p>{c.body}</p>
                  </>
                ),
                extra: (
                  <ul className="tick-list is-accent blk-list">
                    {c.list.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                ),
                visual: (
                  <span className="blk-swap">
                    <span className="label">Example</span>
                    <span className="blk-swap-from">{from}</span>
                    <span className="blk-swap-arrow" aria-hidden="true">
                      ↓
                    </span>
                    <span className="blk-swap-to">{to}</span>
                  </span>
                ),
              };
            })}
          />
        </div>
      );

    case "tree":
      return (
        <div className="blk">
          {head}
          <div className="card blk-tree" data-reveal>
            <p className="blk-tree-root">{b.root}</p>
            <div className={`blk-tree-branches blk-tree-${b.branches.length}`} data-anim="alt">
              {b.branches.map((br, i) => (
                <div key={br.title} className="blk-tree-branch">
                  <span className="label">Branch {i + 1}</span>
                  <h4>{br.title}</h4>
                  <ul className="tick-list is-accent blk-list">
                    {br.items.map((x) => (
                      <li key={x}>{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="blk-tree-foot">
              <span className="label">{b.footLabel}</span>
              <ul className="tag-cloud" data-anim="pop">
                {b.foot.map((x) => (
                  <li key={x} className="chip chip-accent">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      );

    case "equation": {
      const formula = b.terms.map((t) => `${t.op ? `${t.op === "×" ? "times" : "plus"} ` : ""}${t.base}${t.power ? " cubed" : ""}`).join(" ");
      // Capabilities are numbered across the whole formula, matching the chapters below.
      const starts = b.terms.map((_, i) => b.terms.slice(0, i).reduce((n, t) => n + t.links.length, 0));
      return (
        <div className="blk">
          {head}
          <div className="card blk-eq" data-reveal>
            <p className="blk-eq-line" role="img" aria-label={formula} data-anim="pop">
              {b.terms.map((t, i) => (
                <Fragment key={t.base}>
                  {t.op && <span className="blk-eq-op">{t.op}</span>}
                  <span className="blk-eq-term" style={{ ["--i" as string]: i } as React.CSSProperties}>
                    {t.base}
                    {t.power && <sup>{t.power}</sup>}
                  </span>
                </Fragment>
              ))}
            </p>
            <p className="blk-eq-name">{b.name}</p>
            <p className="muted blk-eq-note">{b.note}</p>
            <div className="blk-eq-groups" data-anim="alt">
              {b.terms.map((t, g) => (
                <div key={t.base} className="blk-eq-group">
                  <p className="label">
                    {t.base}
                    {t.power && <sup>{t.power}</sup>} — {t.title}
                  </p>
                  <ol className="blk-eq-links" start={starts[g] + 1}>
                    {t.links.map((l, i) => (
                      <li key={l.href}>
                        <a href={l.href}>
                          <span className="num-card-n">{pad(starts[g] + i)}</span> {l.label} <span aria-hidden="true">↓</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
    }

    case "tokens":
      return (
        <div className="blk">
          {head}
          <div className="card blk-tokens" data-reveal>
            <div className="blk-token-top">
              <span className="label">{b.label}</span>
              <span className="chip chip-accent">{b.badge}</span>
            </div>
            <p className="blk-token-meta">
              <span>{b.speaker}</span>
              <span>{b.time}</span>
            </p>
            <p className="blk-token-line" data-anim="flip">
              {b.tokens.map((t, i) => (
                <span key={i} className={`blk-token is-${t.lang.toLowerCase()}`}>
                  <span className="blk-token-t">{t.t}</span>
                  <span className="blk-token-l">{t.lang}</span>
                </span>
              ))}
            </p>
            <ul className="blk-token-legend">
              {Object.entries(b.legend).map(([k, v]) => (
                <li key={k} className={`is-${k.toLowerCase()}`}>
                  <span className="blk-token-l">{k}</span> {v}
                </li>
              ))}
              <li>
                <span className="chip">{b.tag}</span>
              </li>
            </ul>
            <dl className="blk-token-stats">
              {b.stats.map((x) => (
                <div key={x.label}>
                  <dt>{x.label}</dt>
                  <dd>{x.value}</dd>
                </div>
              ))}
            </dl>
            {b.note && <p className="eval-note">{b.note}</p>}
          </div>
        </div>
      );

    case "transcript":
      return (
        <div className="blk">
          {head}
          <div className="tsc-grid" data-anim="alt">
            <div className="card tsc-main">
              <div className="tsc-top">
                <span className="label">{b.label}</span>
                <span className="chip">Illustrative sample</span>
              </div>
              <div className="tsc-audio">
                <iframe src={b.audio.embed} title="Audio sample for the annotated transcription" loading="lazy" allow="autoplay" />
                <dl className="tsc-meta">
                  {b.audio.meta.map((m) => (
                    <div key={m.k}>
                      <dt>{m.k}</dt>
                      <dd>{m.v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <a className="sample-link tsc-open" href={b.audio.href} {...ext(b.audio.href)}>
                Open the audio in a new tab <span aria-hidden="true">↗</span>
              </a>
              <p className="label tsc-label">Transcription</p>
              <ol className="tsc-lines" data-anim="sequence">
                {b.lines.map((l, i) => (
                  <li key={i}>
                    <span className="tsc-speaker">{l.speaker}</span>
                    <p lang="hi">
                      <TaggedText text={l.text} />
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <div className="tsc-side">
              <div className="card">
                <p className="label">Annotation Metadata</p>
                <table className="anno-table">
                  <thead>
                    <tr>
                      <th scope="col">Annotation Parameter</th>
                      <th scope="col">Sample Output</th>
                    </tr>
                  </thead>
                  <tbody>
                    {b.metadata.map((m) => (
                      <tr key={m.k}>
                        <td>{m.k}</td>
                        <td>{m.v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="card">
                <p className="label">Annotation Tags</p>
                <ul className="tag-cloud">
                  {b.tags.map((t) => (
                    <li key={t} className="tsc-tag">
                      {t}
                    </li>
                  ))}
                </ul>
                <p className="label tsc-label">Sample Output Structure</p>
                <p className="tsc-structure">
                  {b.structure.map((s, i) => (
                    <Fragment key={s}>
                      {i > 0 && <span aria-hidden="true"> + </span>}
                      <span className="chip">{s}</span>
                    </Fragment>
                  ))}
                </p>
                <p className="muted tsc-note">{b.note}</p>
                <a className="btn btn-ghost blk-cta" href={b.more} {...ext(b.more)} data-magnetic>
                  View more samples <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      );

    case "index":
      return (
        <div className="blk">
          {head}
          <ol className="blk-eq-links blk-index is-balanced" style={balanced(b.links.length, 4)} data-anim="pop">
            {b.links.map((l, i) => (
              <li key={l.href}>
                <a href={l.href}>
                  <span className="num-card-n">{pad(i)}</span> {l.label} <span aria-hidden="true">↓</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      );

    case "greetings":
      return (
        <div className="blk">
          {head}
          <ScriptWall />
        </div>
      );

    case "statement":
      return (
        <div className="blk card blk-statement" data-anim="blur">
          {b.title && <h3>{b.title}</h3>}
          {b.lead && <p>{b.lead}</p>}
          <a className="btn btn-cta" href={b.cta.href} {...ext(b.cta.href)} data-magnetic>
            {b.cta.label} <span aria-hidden="true">→</span>
          </a>
        </div>
      );
  }
}

export function ContentBlocks({ blocks, anim }: { blocks: Block[]; anim?: GridAnim }) {
  return (
    <>
      {blocks.map((b, i) => (
        <ContentBlock key={`${b.kind}-${i}`} b={b} first={i === 0} anim={anim} />
      ))}
    </>
  );
}

export function ChapterSections({ chapters, offset = 0 }: { chapters: Chapter[]; offset?: number }) {
  return (
    <>
      {chapters.map((c, i) => {
        const variant = headVariants[(i + offset) % headVariants.length];
        const shot = c.image ? media[c.image] : undefined;
        const headId = `ch-${c.id}`;
        const title = (
          <span id={headId}>
            {c.title}
            {c.accent && (
              <>
                {" "}
                <span className="accent">{c.accent}</span>
              </>
            )}
          </span>
        );
        return (
          <section
            key={c.id}
            className={`section chapter is-${shot ? "media" : variant}`}
            id={c.id}
            data-section
            data-shape={shapes[i % shapes.length]}
            data-shape-x={i % 2 ? "-0.5" : "0.5"}
            data-shape-scale="0.8"
            aria-labelledby={headId}
          >
            <div className="container">
              {shot ? (
                <div className="chapter-split">
                  <SectionHead label={c.label} title={title} lead={c.lead} />
                  <figure className="media chapter-media" data-anim="media">
                    <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} sizes="(max-width: 960px) 100vw, 40vw" />
                  </figure>
                </div>
              ) : variant === "index" ? (
                <div className="chapter-head">
                  <SectionHead label={c.label} title={title} lead={c.lead} />
                  <span className="chapter-no" aria-hidden="true" data-parallax="-35">
                    {pad(i)}
                  </span>
                </div>
              ) : (
                <div className="chapter-head">
                  <SectionHead label={c.label} title={title} lead={c.lead} center={variant === "center"} />
                  {variant === "split" && <span className="chapter-rule" aria-hidden="true" data-anim="draw" />}
                </div>
              )}
              <ContentBlocks blocks={c.blocks} anim={gridAnims[(i + offset) % gridAnims.length]} />
            </div>
          </section>
        );
      })}
    </>
  );
}

