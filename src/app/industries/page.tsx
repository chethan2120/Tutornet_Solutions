import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { industries } from "@/content/industries";
import { CtaBand, IndustryPanel, JsonLd, PageHero, StatRow, breadcrumbLd } from "@/components/shared/ui";

export const metadata = pageMeta({
  title: "Industries: AI/ML, EdTech & Localization",
  description:
    "Tutornet Solutions supports AI/ML teams with multilingual data and evaluation, EdTech platforms with learning content, and global products with localization in 25 Indian languages.",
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
        lead="AI data, localization and EdTech: the three areas Tutornet Solutions was built around, each supported by the same contributor network and delivery process."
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
                <br />
                <span className="accent">{ind.tagline}</span>
              </h2>
              <p className="lead" data-reveal>
                {ind.summary}
              </p>
              <StatRow stats={ind.stats} />
              <div className="btn-row" data-reveal>
                <Link className="btn btn-ghost" href={`/industries/${ind.slug}`} data-magnetic>
                  Explore {ind.title} →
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
