import Link from "next/link";
import { Anek_Latin } from "next/font/google";
import { contactHref } from "@/config/site";
import { hero } from "@/content/home-data";
import { VoiceWave } from "@/components/sections/voice-wave";

// Anek is drawn as one family across India's scripts. Its width axis lets all three headline
// lines share one size and still fill the same measure. Loaded on the homepage only.
const anek = Anek_Latin({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--font-anek" });

/** Homepage hero: a justified headline over a voice wave written in Indian scripts. */
export function HomeHero() {
  const [first, second] = hero.lines;
  // The long last line breaks in two on phones.
  const cut = hero.accent.lastIndexOf(" of ");
  return (
    <section className={`hero ${anek.variable}`} data-shape="orb" data-shape-scale="1.3">
      <div className="container hero-top">
        <div className="hero-strip">
          <p>{hero.kicker}</p>
          <ul aria-label="Industries we serve">
            {hero.areas.map((a) => (
              <li key={a.href}>
                <Link href={a.href}>{a.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <h1 className="hero-title" aria-label={[...hero.lines, hero.accent].join(" ")}>
          <span className="hero-line is-wide">{first}</span>
          <span className="hero-line is-wider">{second}</span>
          <span className="hero-line is-narrow">
            <span>{hero.accent.slice(0, cut)}</span> <span>{hero.accent.slice(cut + 1)}</span>
          </span>
        </h1>
      </div>

      <VoiceWave />

      <div className="container hero-foot">
        <p className="lead">{hero.lead}</p>
        <div className="hero-actions">
          <Link className="hero-cta" href={contactHref} data-magnetic>
            Start a project <span aria-hidden="true">→</span>
          </Link>
          <Link className="hero-more" href="/services">
            Explore services
          </Link>
        </div>
      </div>
    </section>
  );
}
