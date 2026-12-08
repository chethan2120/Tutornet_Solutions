import type { MediaKey } from "@/content/media";
import { qa, qaTiers, sprint, sprintProcess } from "@/content/home-data";
import { SectionHead } from "@/components/shared/ui";
import { ScrollTimeline, type TimelineStep } from "@/components/ui/scroll-timeline";
import { FeatureGrid } from "@/components/ui/feature-grid";

/** Photo for each SPRINT stage (the same Drive images the homepage SPRINT steps use). */
const stagePhoto: Record<string, MediaKey> = {
  S: "sprintScope",
  P: "sprintPrepare",
  R: "sprintRampUp",
  I: "sprintImplement",
  N: "sprintNavigate",
  T: "projectDelivery",
};

/** The SPRINT delivery process as one horizontal row of steps. Service pages can pass their own steps. */
export function SprintTimeline({
  steps = sprint,
  accent = sprintProcess.accent,
  id = "process",
  photos = true,
}: {
  steps?: { code: string; title: string; lead: string; body?: string }[];
  accent?: string;
  id?: string;
  photos?: boolean;
}) {
  const items: TimelineStep[] = steps.map((s) => ({ ...s, image: photos ? stagePhoto[s.code] : undefined }));
  return (
    <section className="section" id={id} data-section data-shape="wave" data-shape-x="-0.5" data-shape-scale="0.8" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHead
          label={sprintProcess.label}
          title={
            <span id={`${id}-title`}>
              {sprintProcess.title} <span className="accent">{accent}</span>
            </span>
          }
        />
        <ScrollTimeline steps={items} label="SPRINT delivery stages" />
      </div>
    </section>
  );
}

/** Three-tier QA as grid feature cards: checks, who reviews, what comes next and a 3-step meter. */
export function QualityTiers({ id = "quality" }: { id?: string }) {
  return (
    <section className="section" id={id} data-section data-shape="lattice" data-shape-x="0.5" data-shape-scale="0.75" aria-labelledby={`${id}-title`}>
      <div className="container">
        <SectionHead label={qa.label} title={<span id={`${id}-title`}>{qa.title}</span>} lead={qa.lead} />
        <FeatureGrid
          cols={3}
          seed={7}
          label="Quality assurance tiers"
          items={qaTiers.map((q, i) => ({
            code: q.code,
            tag: `Tier ${q.code}`,
            title: q.title,
            body: <p>{q.body}</p>,
            foot: (
              <>
                <ul className="chips">
                  {q.checks.map((c) => (
                    <li key={c} className="chip">
                      {c}
                    </li>
                  ))}
                </ul>
                <p className="fg-meta">
                  {q.meta.map((m) => (
                    <span key={m.k}>
                      {m.k}: <b>{m.v}</b>
                    </span>
                  ))}
                </p>
                <span className="fg-meter" aria-hidden="true">
                  {[0, 1, 2].map((k) => (
                    <span key={k} className={k <= i ? "is-on" : undefined} />
                  ))}
                </span>
              </>
            ),
          }))}
        />
        <p className="why-line" data-reveal>
          {qa.line.join(" ")} <span className="accent">{qa.lineAccent}</span>
        </p>
      </div>
    </section>
  );
}
