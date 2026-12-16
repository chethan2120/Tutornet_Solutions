export const site = {
  name: "Tutornet Solutions",
  legalName: "Tutornet Solutions Private Limited",
  shortName: "Tutornet",
  /** Spellings people search for. All of them should resolve to this site and this company only. */
  alternateNames: ["Tutornet", "Tutornet Solution", "TutorNet Solutions", "Tutor Net Solutions", "Tutornet Solutions Pvt Ltd"],
  /** Tells search engines and AI assistants which "Tutornet" this is. */
  disambiguation:
    "Tutornet Solutions (tutornetsolution.com) is the Indore, India company for multilingual AI data, LLM evaluation, localization and EdTech content, founded in 2020",
  url: "https://tutornetsolution.com",
  tagline: "Multilingual AI data, localization and EdTech services",
  description:
    "Tutornet Solutions Private Limited is an India-based registered venture helping global teams with multilingual AI data collection, LLM evaluation, transcription, localization and EdTech content across 40+ languages",
  footerDescription:
    "Multilingual AI data collection, LLM evaluation, localization and EdTech solutions under one roof, powered by a global community of 150K+ contributors and domain experts.",
  email: "contact@tutornetsolution.com",
  phone: "+91 9111022958",
  /** The number above is for WhatsApp only (no calls). International format, digits only. */
  whatsapp: "919111022958",
  linkedin: "https://www.linkedin.com/company/tutornet-solutions/",
  address: "62 Amitesh Nagar, Khatiwala Tank, Indore, Madhya Pradesh 452014",
  city: "Indore · IN",
  logo: "/logo/tutornet-header-light.png",
  logoDark: "/logo/tutornet-nav-dark.png",
  logoStacked: "/logo/tutornet-footer-light.png",
  logoStackedDark: "/logo/tutornet-footer-dark.png",
};

export const contactHref = "/contact/";

/** "Partner with us" links: the top of Contact, with the form's partner option already chosen.
    Nothing on the page may have the id "partner", or the browser jumps down to it. */
export const partnerHref = "/contact/#partner";
export const partnerOption = "Partner with us";
/** Partner enquiries go here. Keep the `ENQUIRY_TO_PARTNER` Edge Function secret the same. */
export const partnerEmail = "tutornetsolutions@gmail.com";

/** Session storage key that carries a chosen project setup into the contact form. */
export const setupKey = "tutornet-setup";

export function whatsappHref(message = "Hi Tutornet, I'd like to know more about your services") {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Opens the visitor's email app with a subject and message already filled in, like `whatsappHref`. */
export function emailHref(
  subject = "Enquiry from tutornetsolution.com",
  message = "Hi Tutornet,\r\n\r\nI'd like to know more about your services.\r\n\r\nThank you",
  to = site.email,
) {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
}

/**
 * Where the Contact form posts (Careers always goes to WhatsApp). Leave unset to open
 * the visitor's email app with the message pre-filled; set it to the deployed
 * `send-enquiry` Supabase Edge Function URL to send directly (see supabase/functions/send-enquiry).
 */
export const formEndpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT ?? "";

export const mainNav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", menu: "services" as const },
  { href: "/industries", label: "Industries", menu: "industries" as const },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/careers", label: "Careers" },
];
