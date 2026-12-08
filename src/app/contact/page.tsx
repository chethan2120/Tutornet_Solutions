import { emailHref, site, whatsappHref } from "@/config/site";
import { pageMeta } from "@/lib/seo";
import { services } from "@/content/services";
import { JsonLd, Media, PageHero, breadcrumbLd } from "@/components/shared/ui";
import { EnquiryForm, type Field } from "@/components/forms/enquiry-form";

export const metadata = pageMeta({
  title: "Contact Us | Discuss Your AI Data Project",
  description:
    "Tell Tutornet Solutions about your speech data, multimodal data, LLM evaluation, transcription, localization or EdTech project, based in Indore, India, serving global teams",
  path: "/contact",
});

const fields: Field[] = [
  { name: "name", label: "Full name", type: "name", required: true, placeholder: "Your name" },
  { name: "email", label: "Work email", type: "email", required: true, placeholder: "you@company.com" },
  { name: "phone", label: "Phone number", type: "phone", required: true, placeholder: "10-digit mobile" },
  { name: "company", label: "Company", type: "text", placeholder: "Company or team", autoComplete: "organization" },
  { name: "service", label: "What do you need help with?", type: "select", required: true, options: [...services.map((s) => s.title), "Something else"] },
  {
    name: "message",
    label: "Project details",
    type: "textarea",
    required: true,
    rows: 6,
    placeholder: "Languages, volume, deadline and anything else we should know",
  },
];

const channels = [
  { label: "Email", value: site.email, href: emailHref() },
  { label: "Phone", value: site.phone, href: site.phoneHref },
  { label: "WhatsApp", value: "Message us directly", href: whatsappHref(), external: true },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Contact", path: "/contact" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: `Contact ${site.name}`,
          url: `${site.url}/contact`,
        }}
      />
      <PageHero
        shape="dust"
        label="Contact"
        title="Tell us what"
        accent="your model needs"
        lead="Share your requirements, languages and timelines, we will come back with questions, a proposed team and a delivery plan"
        crumbs={[{ href: "/contact", label: "Contact" }]}
      />

      <section className="section section-tight" aria-labelledby="contact-form-title">
        <div className="container contact-grid">
          <div>
            <h2 id="contact-form-title" className="sr-only">
              Send us a message
            </h2>
            <EnquiryForm kind="contact" subject="New enquiry from tutornetsolution.com" fields={fields} submitLabel="Send message" />
          </div>
          <aside className="side-panel card contact-aside" data-anim="blur" aria-label="Other ways to reach us">
            <Media name="projectDelivery" className="media-aside" sizes="(max-width: 960px) 100vw, 400px" />
            <p className="label">Reach us directly</p>
            <ul className="channel-list">
              {channels.map((c) => (
                <li key={c.label}>
                  <span className="channel-label">{c.label}</span>
                  <a href={c.href} {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                    {c.value}
                  </a>
                </li>
              ))}
            </ul>
            <dl className="panel-facts">
              <div>
                <dt>Office</dt>
                <dd>
                  <address>{site.address}</address>
                </dd>
              </div>
              <div>
                <dt>Company</dt>
                <dd>{site.legalName}</dd>
              </div>
            </dl>
            <p className="label muted">What happens next</p>
            <ol className="next-steps">
              <li>We agree requirements, scope and acceptance criteria with you</li>
              <li>We plan resources, onboard contributors and share task instructions</li>
              <li>A trial validation run, then production delivery, quality review and handover</li>
            </ol>
          </aside>
        </div>
      </section>
    </>
  );
}
