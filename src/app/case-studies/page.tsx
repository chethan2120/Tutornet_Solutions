import { pageMeta } from "@/lib/seo";
import { caseStudies } from "@/content/case-studies";
import { CtaBand, JsonLd, PageHero, breadcrumbLd } from "@/components/shared/ui";
import { CaseFilter } from "./case-filter";

export const metadata = pageMeta({
  title: "Case Studies: LLM Evaluation, Speech Data & Localization",
  description:
    "Example Tutornet Solutions projects in Hindi LLM evaluation, multilingual benchmarking, speech data, chatbot localization and EdTech content.",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Case studies", path: "/case-studies" }])} />
      <PageHero
        shape="galaxy"
        label="Case studies"
        title="Production work."
        accent="Measured, not promised."
        lead="Every project ships with a quality report. Here is what those reports said."
        crumbs={[{ href: "/case-studies", label: "Case studies" }]}
      />
      <section className="section section-tight" data-shape="galaxy" data-shape-scale="1.2" aria-label="All case studies">
        <div className="container">
          <CaseFilter studies={caseStudies} />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
