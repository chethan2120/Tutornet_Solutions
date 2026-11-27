import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { MotionProvider } from "@/components/layout/motion-provider";
import { Preloader } from "@/components/layout/preloader";
import { Cursor } from "@/components/layout/cursor";
import { WhatsAppFloat } from "@/components/layout/whatsapp-float";
import { HoverPreview } from "@/components/layout/hover-preview";
import { ParticleStage } from "@/components/particles/particle-stage";
import { ParticleMotifs } from "@/components/particles/particle-motifs";
import { JsonLd } from "@/components/shared/ui";

const sans = Geist({ subsets: ["latin"], display: "swap", variable: "--font-sans" });
const mono = Geist_Mono({ subsets: ["latin"], display: "swap", variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | Multilingual AI Data & Localization`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  robots: { index: true, follow: true },
  icons: { icon: "/icon.png", apple: "/icon.png" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#00040c" },
    { media: "(prefers-color-scheme: light)", color: "#f4f7fb" },
  ],
  colorScheme: "dark light",
};

const bootScript = `(function(){var r=document.documentElement;r.classList.add("js");var t;try{t=localStorage.getItem("tutornet-theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: light)").matches?"light":"dark";r.setAttribute("data-theme",t);r.style.colorScheme=t;try{history.scrollRestoration="manual"}catch(e){}try{if(!sessionStorage.getItem("tn-intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches)r.classList.add("intro")}catch(e){}})();`;

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  legalName: site.legalName,
  url: site.url,
  logo: `${site.url}${site.logo}`,
  email: site.email,
  telephone: site.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "62 Amitesh Nagar, Khatiwala Tank",
    addressLocality: "Indore",
    addressRegion: "Madhya Pradesh",
    postalCode: "452014",
    addressCountry: "IN",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <JsonLd data={orgLd} />
        <ParticleStage />
        <div className="stage-vignette" aria-hidden="true" />
        <ParticleMotifs />
        <Preloader />
        <MotionProvider />
        <Cursor />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <WhatsAppFloat />
        <HoverPreview />
      </body>
    </html>
  );
}
