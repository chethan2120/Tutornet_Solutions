import Link from "next/link";
import { contactHref, whatsappHref } from "@/config/site";
import { faqIntro, faqLd, type FaqGroup } from "@/content/faq";
import { JsonLd, SectionHead } from "@/components/shared/ui";
import { FaqList } from "@/components/sections/faq-list";

/**
 * FAQ: sticky heading on the left, accordions on the right (native <details>).
 * `structuredData` adds FAQPage JSON-LD; only one page should mark up each question.
 */
export function FaqSection({
  groups,
  title = faqIntro.title,
  accent = faqIntro.accent,
  lead = faqIntro.lead,
  structuredData,
}: {
  groups: FaqGroup[];
  title?: string;
  accent?: string;
  lead?: string;
  structuredData?: boolean;
}) {
  return (
    <section className="section" id="faq" data-section data-shape="lattice" data-shape-x="-0.55" data-shape-scale="0.8" aria-labelledby="faq-title">
      {structuredData && <JsonLd data={faqLd(groups)} />}
      <div className="container faq-grid">
        <div className="faq-aside">
          <SectionHead
            label={faqIntro.label}
            title={
              <span id="faq-title">
                {title} <span className="accent">{accent}</span>
              </span>
            }
            lead={lead}
          />
          <div className="btn-row" data-reveal>
            <Link className="btn btn-cta" href={contactHref} data-magnetic>
              Ask a question <span aria-hidden="true">→</span>
            </Link>
            <a className="btn btn-ghost" href={whatsappHref("Hi Tutornet, I have a question")} target="_blank" rel="noopener noreferrer" data-magnetic>
              WhatsApp
            </a>
          </div>
        </div>
        <FaqList groups={groups} />
      </div>
    </section>
  );
}
