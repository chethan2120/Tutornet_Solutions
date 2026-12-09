import { pageMeta } from "@/lib/seo";
import { caseStudies } from "@/content/case-studies";
import { CtaBand, JsonLd, PageHero, breadcrumbLd } from "@/components/shared/ui";
import { CaseFilter } from "./case-filter";

export const metadata = pageMeta({
  title: "Case Studies: LLM Evaluation, Speech Data & Localization",
  description:
    "Tutornet Solutions projects in Hindi LLM evaluation, speech and image data, transcription, 3D annotation, medical imaging, egocentric video, environmental sound and EdTech content",
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Case studies", path: "/case-studies" }], "CollectionPage")} />
      <PageHero
        shape="galaxy"
        label="Case studies"
        title="Work That Speaks For Itself"
        accent="Real Projects. Measurable Impact."
        lead="A closer look at the projects, scale and outcomes behind the work we deliver across AI/ML, Localization and EdTech"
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
