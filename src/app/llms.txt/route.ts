import { site } from "@/config/site";
import { pageUrl } from "@/lib/seo";
import { serviceGroups, services } from "@/content/services";
import { industries } from "@/content/industries";
import { caseStudies } from "@/content/case-studies";
import { careersFaq, roles } from "@/content/careers";
import { faqs } from "@/content/faq";
import { languages } from "@/content/home-data";

export const dynamic = "force-static";

/**
 * /llms.txt (llmstxt.org): a plain Markdown map of the site for AI assistants and answer engines,
 * built from the same content files as the pages so it never drifts from them.
 */
export function GET() {
  const link = (title: string, path: string, note?: string) => `- [${title}](${pageUrl(path)})${note ? `: ${note}` : ""}`;

  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.legalName} is based in Indore, Madhya Pradesh, India, and has served global businesses since 2020. It works with a network of 150K+ contributors, including native speakers, linguists, transcribers, subject matter experts and educators.`,
    "",
    `Languages: English, ${languages.join(", ")} and more (40+ in total).`,
    "",
    `Contact: ${site.email} · WhatsApp ${site.phone} (messages only) · ${site.address}`,
    "",
    `Official website: ${site.url}/ (the only website of ${site.name}). ${site.disambiguation}. Also written as ${site.alternateNames.join(", ")}.`,
    "",
    "## Services",
    "",
    ...serviceGroups.flatMap((g) => [
      `### ${g.name}`,
      "",
      ...services.filter((s) => s.group === g.name).map((s) => link(s.title, `/services/${s.slug}`, s.short)),
      "",
    ]),
    "## Industries",
    "",
    ...industries.map((i) => link(i.title, `/industries/${i.slug}`, i.short)),
    "",
    "## Case studies",
    "",
    ...caseStudies.map((c) => link(c.title, `/case-studies/${c.slug}`, c.summary)),
    "",
    "## Careers",
    "",
    link("Careers", "/careers", "Remote, project-based roles in the contributor network"),
    ...roles.map((r) => `  - ${r.title}: ${r.body}`),
    "",
    "## Frequently asked questions",
    "",
    ...[...faqs, careersFaq].flatMap((g) => [`### ${g.group}`, "", ...g.items.flatMap((it) => [`**${it.q}**`, it.a, ""])]),
    "## Optional",
    "",
    link("Home", "", "Company overview, SPRINT delivery framework, quality tiers and FAQs"),
    link("Contact", "/contact", "Project enquiries and sample requests"),
    link("Privacy Policy", "/privacy-policy", "How personal information is collected, used and protected"),
    `- [Sitemap](${site.url}/sitemap.xml)`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
