import Link from "next/link";
import { notFound } from "next/navigation";
import { contactHref } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { getIndustry, industries } from "@/content/industries";
import { CtaBand, JsonLd, Label, MediaBand, PageHero, breadcrumbLd } from "@/components/shared/ui";
import { AiMlSections, EdtechFloat, EdtechSections, LocalizationSections } from "@/components/sections/industry-sections";
import { media } from "@/content/media";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata(props: PageProps<"/industries/[slug]">) {
  const { slug } = await props.params;
  const ind = getIndustry(slug);
  if (!ind) return {};
  return pageMeta({
    title: [ind.hero.title, ind.hero.accent].filter(Boolean).join(" "),
    description: ind.hero.lead,
    path: `/industries/${ind.slug}`,
  });
}

export default async function IndustryPage(props: PageProps<"/industries/[slug]">) {
  const { slug } = await props.params;
  const ind = getIndustry(slug);
  if (!ind) notFound();
  const others = industries.filter((o) => o.slug !== ind.slug);

  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Industries", path: "/industries" }, { name: ind.title, path: `/industries/${ind.slug}` }])} />
      <PageHero
        shape={ind.shape}
        label={ind.hero.label}
        title={ind.hero.title}
        accent={ind.hero.accent}
        lead={ind.hero.lead}
        crumbs={[
          { href: "/industries", label: "Industries" },
          { href: `/industries/${ind.slug}`, label: ind.title },
        ]}
      >
        <div className="btn-row" data-reveal>
          <a className="btn btn-cta" href={ind.hero.explore.href} data-magnetic>
            {ind.hero.explore.label} <span aria-hidden="true">↓</span>
          </a>
          <Link className="btn btn-ghost" href={contactHref} data-magnetic>
            Discuss Your Project →
          </Link>
        </div>
      </PageHero>

      {ind.slug === "edtech" ? <EdtechFloat /> : <MediaBand name={ind.image} />}

      {ind.slug === "ai-ml" && <AiMlSections />}
      {ind.slug === "localization" && <LocalizationSections />}
      {ind.slug === "edtech" && <EdtechSections />}

      <section className="section section-tight" data-shape="clusters" data-shape-scale="0.7" aria-labelledby="other">
        <div className="container">
          <Label>Industries</Label>
          <h2 id="other" className="sr-only">
            Other industries
          </h2>
          <ul className="industry-list" data-anim="clip">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/industries/${o.slug}`} className="industry-row" data-preview={media[o.image].src}>
                  <span className="industry-code">{o.code}</span>
                  <span className="industry-title">{o.title}</span>
                  <span className="industry-short">{o.short}</span>
                  <span className="card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
