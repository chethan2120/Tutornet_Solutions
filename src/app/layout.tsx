import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MotionProvider } from "@/components/layout/motion-provider";
import { Preloader } from "@/components/layout/preloader";
import { Cursor } from "@/components/layout/cursor";
import { HoverPreview } from "@/components/layout/hover-preview";
import { ParticleStage } from "@/components/particles/particle-stage";
import { ParticleMotifs } from "@/components/particles/particle-motifs";
import { JsonLd } from "@/components/shared/ui";
import { orgId, pageUrl, websiteId } from "@/lib/seo";
import { services } from "@/content/services";
import { industries } from "@/content/industries";
import { languages } from "@/content/home-data";

const sans = Geist({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Multilingual AI Data & Localization`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  // Search Console / Bing Webmaster ownership tags, set at build time (see .env.example).
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || undefined,
    other: process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } : undefined,
  },
  // Full snippets and large image previews let search and answer engines quote pages directly.
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#00040c" },
    { media: "(prefers-color-scheme: light)", color: "#f4f7fb" },
  ],
  colorScheme: "dark light",
};

const bootScript = `(function(){var r=document.documentElement;r.classList.add("js");var t;try{t=localStorage.getItem("tutornet-theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";r.setAttribute("data-theme",t);r.style.colorScheme=t;try{history.scrollRestoration="manual"}catch(e){}try{if(!sessionStorage.getItem("tn-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)r.classList.add("intro")}catch(e){}})();`;

/** Organization + WebSite entity graph: one consistent name, address and topic list for search engines and AI assistants. */
const siteLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": orgId,
      name: site.name,
      alternateName: site.alternateNames,
      disambiguatingDescription: site.disambiguation,
      legalName: site.legalName,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}${site.logoStacked}`, width: 2368, height: 1712 },
      description: site.description,
      foundingDate: "2020",
      email: site.email,
      contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: site.email, url: pageUrl("/contact") },
      sameAs: [site.linkedin],
      areaServed: "Worldwide",
      knowsAbout: [...services.map((s) => s.title), ...industries.map((i) => i.title), "Speech data", "LLM evaluation", "Transcription"],
      knowsLanguage: ["English", ...languages],
      address: {
        "@type": "PostalAddress",
        streetAddress: "62 Amitesh Nagar, Khatiwala Tank",
        addressLocality: "Indore",
        addressRegion: "Madhya Pradesh",
        postalCode: "452014",
        addressCountry: "IN",
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${site.url}/`,
      name: site.name,
      alternateName: [site.shortName, "tutornetsolution.com"],
      description: site.tagline,
      inLanguage: "en-IN",
      publisher: { "@id": orgId },
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <JsonLd data={siteLd} />
        <ParticleStage />
        <div className="stage-vignette" aria-hidden="true" />
        <ParticleMotifs />
        <Preloader />
        <MotionProvider />
        <Cursor />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <HoverPreview />
      </body>
    </html>
  );
}
