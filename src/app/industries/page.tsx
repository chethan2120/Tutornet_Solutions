import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { industries } from "@/content/industries";
import { CtaBand, IndustryPanel, JsonLd, PageHero, breadcrumbLd } from "@/components/shared/ui";

export const metadata = pageMeta({
  title: "Industries: AI/ML, Localization & EdTech",
  description:
    "AI technologies and machine learning solutions, language-driven localization across languages, cultures and regions, and digital education solutions from Tutornet Solutions.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Industries", path: "/industries" }])} />
      <PageHero
        shape="clusters"
        shapeScale={0.9}
        label="Industries"
        title="Three industries."
        accent="One careful team."
        lead="AI/ML · Localization · EdTech"
        crumbs={[{ href: "/industries", label: "Industries" }]}
      />
      {industries.map((ind, i) => (
        <section
          key={ind.slug}
          className="section industry-block"
          data-shape={ind.shape}
          data-shape-x={i % 2 ? "-0.5" : "0.5"}
          data-shape-scale="0.85"
          aria-labelledby={`ind-${ind.slug}`}
        >
          <div className={`container industry-block-inner${i % 2 ? " is-flipped" : ""}`}>
            <IndustryPanel industry={ind} />
            <div>
              <p className="industry-code big" data-anim="scramble">
                {ind.code}
              </p>
              <h2 id={`ind-${ind.slug}`} className="h2" data-anim="words">
                {ind.title}
              </h2>
              <p className="lead" data-reveal>
                {ind.short}
              </p>
              <p className="industry-tags" data-reveal>
                {ind.tags.join(" · ")}
              </p>
              <div className="btn-row" data-reveal>
                <Link className="btn btn-ghost" href={`/industries/${ind.slug}`} data-magnetic>
                  Explore Industry →
                </Link>
              </div>
            </div>
          </div>
        </section>
      ))}
      <CtaBand />
    </>
  );
}
