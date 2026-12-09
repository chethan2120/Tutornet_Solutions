import { emailHref, site, whatsappHref } from "@/config/site";
import { pageMeta, pageUrl } from "@/lib/seo";
import { languages } from "@/content/home-data";
import { careersFaq, roles } from "@/content/careers";
import { FaqSection } from "@/components/sections/faq-section";
import { JsonLd, Label, Marquee, PageHero, SectionHead, breadcrumbLd } from "@/components/shared/ui";
import { EnquiryForm, type Field } from "@/components/forms/enquiry-form";

export const metadata = pageMeta({
  title: "Careers | Language, Subject & AI Data Roles",
  description:
    "Join the Tutornet Solutions network as a speech contributor, linguist or translator, LLM AI response evaluator, transcriber, data annotator, SME, educator or academic writer",
  path: "/careers",
});

const perks = [
  { title: "Work in your language", body: "Projects are sourced language by language, so your fluency in an Indian language is what counts" },
  { title: "Clear instructions", body: "Every project starts with structured onboarding, written guidelines and a point of contact for questions" },
  { title: "Flexible allocation", body: "Work is allocated project by project, so you can contribute around study, teaching or another job" },
  { title: "Varied projects", body: "Speech, image, evaluation, transcription, localization and education projects for teams around the world" },
];


const steps = [
  { code: "01", title: "Apply", body: "Tell us your languages, skills and availability using the form below" },
  { code: "02", title: "Eligibility", body: "We match you to projects by language and the eligibility each brief requires" },
  { code: "03", title: "Onboarding", body: "Structured onboarding and clear task instructions before you start" },
  { code: "04", title: "Contribute", body: "Work on live tasks with progress tracking and agreed quality checks" },
];

const fields: Field[] = [
  { name: "name", label: "Full name", type: "name", required: true, placeholder: "Your name" },
  { name: "email", label: "Email", type: "email", required: true, placeholder: "you@example.com" },
  { name: "phone", label: "Phone number", type: "phone", required: true, placeholder: "10-digit mobile" },
  { name: "city", label: "City", type: "text", placeholder: "Where you are based", autoComplete: "address-level2" },
  { name: "role", label: "Role you are applying for", type: "select", required: true, options: [...roles.map((r) => r.title), "Other / open application"] },
  { name: "languages", label: "Languages you work in", type: "text", required: true, placeholder: "e.g. Hindi, English, Marathi" },
  { name: "experience", label: "Years of relevant experience", type: "select", required: true, options: ["Less than 1 year", "1–3 years", "3–5 years", "5–10 years", "More than 10 years"] },
  { name: "profile", label: "CV or LinkedIn link", type: "url", placeholder: "https://" },
  { name: "message", label: "Tell us about yourself", type: "textarea", required: true, rows: 5, placeholder: "Your background, skills, availability and when you can start" },
];

export default function CareersPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([{ name: "Careers", path: "/careers" }])} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: `Roles at ${site.name}`,
          url: pageUrl("/careers"),
          itemListElement: roles.map((r, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "Occupation", name: r.title, description: r.body, occupationLocation: { "@type": "Country", name: "India" } },
          })),
        }}
      />
      <PageHero
        shape="network"
        label="Careers"
        title="Join our network of"
        accent="150K+ contributors"
        lead="We work with native speakers, linguists, AI evaluators, transcribers, writers and educators across India on multilingual AI data, localization and EdTech projects for global teams"
        crumbs={[{ href: "/careers", label: "Careers" }]}
      >
        <div className="btn-row" data-reveal>
          <a className="btn btn-cta" href="#apply" data-magnetic>
            Apply now <span aria-hidden="true">→</span>
          </a>
          <a className="btn btn-ghost" href="#roles" data-magnetic>
            See roles
          </a>
        </div>
      </PageHero>

      <Marquee items={languages} />

      <section className="section" aria-labelledby="why">
        <div className="container">
          <SectionHead
            label="Why Tutornet"
            title={
              <span id="why">
                Your language skills, <span className="accent">put to real use</span>
              </span>
            }
            lead="The quality of our work depends on the people who do it, so every project is set up to help you do it well"
          />
          <div className="feature-grid" data-anim="tilt">
            {perks.map((p, i) => (
              <article key={p.title} className="card feature-card" data-tilt>
                <span className="label">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="roles" aria-labelledby="roles-title">
        <div className="container">
          <SectionHead
            label="Ways to contribute"
            title={
              <span id="roles-title">
                Find the work that <span className="accent">fits you</span>
              </span>
            }
            lead="We source contributors by language and eligibility as new projects start, apply once and we will match you to suitable work"
          />
          <ul className="service-rows role-rows" data-anim="alt">
            {roles.map((r) => (
              <li key={r.code}>
                <a href="#apply" className="service-row" data-prefill-field="role" data-prefill-value={r.title} aria-label={`Apply as ${r.title}`}>
                  <span className="label">{r.code}</span>
                  <span className="service-row-title">{r.title}</span>
                  <span className="service-row-body">{r.body}</span>
                  <span className="chips">
                    <span className="chip">{r.type}</span>
                  </span>
                  <span className="card-arrow" aria-hidden="true">
                    ↗
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="hiring">
        <div className="container">
          <SectionHead center label="How hiring works" title={<span id="hiring">From application to your first task</span>} />
          <ol className="method-grid method-compact method-4" data-anim="scrub">
            {steps.map((s) => (
              <li key={s.code} className="card method-card">
                <span className="method-num">{s.code}</span>
                <h3>{s.title}</h3>
                <p className="method-lead">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <FaqSection
        groups={[careersFaq]}
        title="Careers"
        accent="questions"
        lead="Quick answers about roles, remote work, languages and how to apply"
        structuredData
      />

      <section className="section" id="apply" aria-labelledby="apply-title">
        <div className="container contact-grid">
          <div>
            <Label>Apply</Label>
            <h2 id="apply-title" className="h2" data-anim="words">
              Send your <span className="accent">application</span>
            </h2>
            <EnquiryForm kind="careers" subject="Job application from tutornetsolution.com" fields={fields} submitLabel="Submit application" />
          </div>
          <div className="contact-aside">
            <aside className="side-panel card" data-anim="blur" aria-label="Before you apply">
              <p className="label">Before you apply</p>
              <ul className="next-steps">
                <li>Add a link to your CV, LinkedIn or a portfolio if you have one</li>
                <li>List every language you can read and write fluently</li>
                <li>Subject matter experts and educators: mention your qualifications and subjects</li>
              </ul>
              <dl className="panel-facts">
                <div>
                  <dt>Questions?</dt>
                  <dd>
                    <a href={emailHref("Careers question", "Hi Tutornet,\r\n\r\nI have a question about working with you.\r\n\r\nThank you")}>{site.email}</a>
                  </dd>
                </div>
                <div>
                  <dt>WhatsApp</dt>
                  <dd>
                    <a href={whatsappHref("Hi Tutornet, I have a question about working with you")} target="_blank" rel="noopener noreferrer">
                      {site.phone}
                    </a>{" "}
                    <small className="muted">WhatsApp only</small>
                  </dd>
                </div>
                <div>
                  <dt>Office</dt>
                  <dd>{site.city.replace(" · IN", ", India")}</dd>
                </div>
              </dl>
            </aside>
            <p className="aside-credit">
              Design and Developed By{" "}
              <a href="https://webnxt.co" target="_blank" rel="noopener noreferrer">
                WebNxt
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
