import Image from "next/image";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/config/site";
import { industries } from "@/content/industries";
import { media } from "@/content/media";
import { AssuranceStrip, CtaBand, JsonLd, PageHero, SectionHead, breadcrumbLd } from "@/components/shared/ui";
import { StickyReveal } from "@/components/ui/sticky-reveal";

export const metadata = pageMeta({
  title: "Industries: AI/ML, Localization & EdTech",
  description:
    "AI technologies and machine learning solutions, language-driven localization across languages, cultures and regions, and digital education solutions from Tutornet Solutions",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Industries", path: "/industries" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Industries served by Tutornet Solutions",
          itemListElement: industries.map((ind, i) => ({ "@type": "ListItem", position: i + 1, name: ind.title, url: `${site.url}/industries/${ind.slug}` })),
        }}
      />
      <PageHero
        shape="clusters"
        shapeScale={0.9}
        label="Industries"
        title="Three industries"
        accent="One careful team"
        lead="AI/ML · Localization · EdTech"
        crumbs={[{ href: "/industries", label: "Industries" }]}
      >
        <ul className="hero-facts" data-reveal>
          {industries.map((ind) => (
            <li key={ind.slug}>
              <Link href={`/industries/${ind.slug}`} className="hero-fact-link">
                <span className="hero-fact-code">{ind.code}</span>
                {ind.title}
              </Link>
            </li>
          ))}
        </ul>
      </PageHero>

      <section className="section" id="industries" data-shape="network" data-shape-x="0.5" data-shape-scale="0.85" aria-labelledby="ind-list">
        <div className="container">
          <SectionHead label="Where we work" title={<span id="ind-list">Industries we serve</span>} />
          <StickyReveal
            label="Industry photos"
            items={industries.map((ind) => {
              // The AI/ML photo is taller than this 16:9 panel, so use the wide version of the same brain.
              const m = media[ind.image === "aiBrain" ? "industryTechnology" : ind.image];
              return {
                id: `ind-${ind.slug}`,
                kicker: `${ind.code} / Industry`,
                title: ind.title,
                caption: ind.hero.accent ?? ind.title,
                body: <p>{ind.short}</p>,
                extra: (
                  <>
                    <ul className="chips">
                      {ind.tags.map((t) => (
                        <li key={t} className="chip chip-accent">
                          {t}
                        </li>
                      ))}
                    </ul>
                    <div className="btn-row">
                      <Link className="btn btn-cta" href={`/industries/${ind.slug}`} data-magnetic>
                        Explore {ind.title} <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </>
                ),
                visual: <Image src={m.src} alt={m.alt} width={m.w} height={m.h} sizes="(max-width: 960px) 100vw, 640px" />,
              };
            })}
          />
        </div>
      </section>

      <AssuranceStrip />

      <CtaBand />
    </>
  );
}
