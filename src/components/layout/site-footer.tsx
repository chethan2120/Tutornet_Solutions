import Link from "next/link";
import Image from "next/image";
import { emailHref, site, whatsappHref } from "@/config/site";
import { LinkedInIcon, MailIcon, WhatsAppIcon } from "@/components/shared/brand-icons";
import { serviceGroups, services } from "@/content/services";
import { industries } from "@/content/industries";

export function SiteFooter() {
  return (
    <>
      <footer className="site-footer">
        <div className="container footer-grid" data-anim="curtain">
          <div className="footer-brand">
            <Link href="/" className="brand brand-lg" aria-label={`${site.name} home`}>
              <Image className="brand-logo brand-logo-dark" src={site.logoStackedDark} alt="" width={2556} height={1848} />
              <Image className="brand-logo brand-logo-light" src={site.logoStacked} alt="" width={2368} height={1712} />
            </Link>
            <p>{site.tagline}, training, evaluation and localization data, built by experts and native speakers in India</p>
            <p className="label">{site.city} · HQ</p>
            <div className="footer-social">
              <a href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
                <WhatsAppIcon />
              </a>
              <a href={site.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Tutornet Solutions on LinkedIn">
                <LinkedInIcon />
              </a>
            </div>
          </div>
          <nav aria-label="Services">
            <p className="label">[ Services ]</p>
            <ul>
              {serviceGroups.map((g) => (
                <li key={g.id}>
                  <Link href={`/services#${g.id}`}>{g.name}</Link>
                </li>
              ))}
              {services
                .filter((s) => ["data-collection", "ai-training-evaluation", "multimedia-localization"].includes(s.slug))
                .map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`}>{s.title}</Link>
                  </li>
                ))}
              <li>
                <Link href="/services">All services →</Link>
              </li>
            </ul>
          </nav>
          <nav aria-label="Industries">
            <p className="label">[ Industries ]</p>
            <ul>
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`}>{i.title}</Link>
                </li>
              ))}
              <li>
                <Link href="/case-studies">Case studies</Link>
              </li>
              <li>
                <Link href="/careers">Careers</Link>
              </li>
              <li>
                <Link href="/#faq">FAQ</Link>
              </li>
            </ul>
          </nav>
          <div>
            <p className="label">[ Talk to us ]</p>
            <ul>
              <li>
                <a className="footer-contact" href={emailHref()}>
                  <MailIcon />
                  {site.email}
                </a>
              </li>
              <li>
                <a className="footer-contact" href={whatsappHref()} target="_blank" rel="noopener noreferrer" aria-label={`${site.phone}, WhatsApp only`}>
                  <WhatsAppIcon />
                  <span>
                    {site.phone} <small>WhatsApp only</small>
                  </span>
                </a>
              </li>
              <li>
                <a className="footer-contact" href={site.linkedin} target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon />
                  LinkedIn
                </a>
              </li>
              <li>
                <Link href="/contact">Contact form →</Link>
              </li>
              <li>
                <address>{site.address}</address>
              </li>
            </ul>
          </div>
        </div>
        <div className="container footer-base">
          <span>
            © {new Date().getFullYear()} {site.name} · All rights reserved
          </span>
          <span className="credit-quiet">
            Design and Developed By{" "}
            <a href="https://webnxt.co" target="_blank" rel="noopener noreferrer">
              WebNxt
            </a>
          </span>
        </div>
      </footer>
      {/* Empty stage at the very end: the particle field gathers into the wordmark here. */}
      <div className="footer-wordmark" data-shape="logo" aria-hidden="true" />
    </>
  );
}
