import type { ReactNode } from "react";
import { pageMeta } from "@/lib/seo";
import { privacyPolicy } from "@/content/privacy-policy";
import { JsonLd, PageHero, breadcrumbLd } from "@/components/shared/ui";

export const metadata = pageMeta({
  title: "Privacy Policy",
  description: "How Tutornet Solutions Private Limited collects, uses, shares and protects personal information, and the rights you have over it",
  path: "/privacy-policy",
});

/** Turns the policy text into headings, lists and paragraphs. */
function blocks(text: string) {
  const out: ReactNode[] = [];
  let items: string[] = [];
  const flush = () => {
    if (!items.length) return;
    out.push(
      <ul key={out.length}>
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>,
    );
    items = [];
  };
  for (const line of text.split("\n").map((l) => l.trim())) {
    if (line.startsWith("- ")) {
      items.push(line.slice(2));
      continue;
    }
    flush();
    if (!line) continue;
    if (line.startsWith("### ")) out.push(<h3 key={out.length}>{line.slice(4)}</h3>);
    else if (line.startsWith("## ")) out.push(<h2 key={out.length}>{line.slice(3)}</h2>);
    else out.push(<p key={out.length}>{line}</p>);
  }
  flush();
  return out;
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Privacy Policy", path: "/privacy-policy" }])} />
      <PageHero
        shape="dust"
        label="Legal"
        title="Privacy Policy"
        lead="How Tutornet Solutions collects, uses, shares and protects personal information"
        crumbs={[{ href: "/privacy-policy", label: "Privacy Policy" }]}
      />
      <section className="section section-tight" aria-label="Privacy Policy">
        <div className="container">
          <div className="legal card">{blocks(privacyPolicy)}</div>
        </div>
      </section>
    </>
  );
}
