"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";
import { HeroGlobe } from "@/components/hero-globe";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  contact,
  promises,
  quotes,
  samples,
  services,
  statement,
  steps,
  subjects,
} from "@/content/home";

const pictures = [
  {
    src: "/images/textbooks.jpg",
    alt: "A stack of plain navy, white, and blue books.",
    caption: "Textbook solutions",
  },
  {
    src: "/images/lesson-camera.jpg",
    alt: "A camera on a tripod beside a blank open notebook.",
    caption: "Video lessons",
  },
  {
    src: "/images/tutoring-table.jpg",
    alt: "Two chairs at a table with notebooks and pencils.",
    caption: "Live tutoring",
  },
];

const libraryPicture = {
  src: "/images/library-aisle.jpg",
  alt: "A quiet aisle of navy books on white shelves.",
};

function imageFor(title: string) {
  if (title === "Textbook solutions") return pictures[0];
  if (title === "Video solutions") return pictures[1];
  if (title === "Live doubt solving and tutoring") return pictures[2];
  return libraryPicture;
}

const links = [
  { href: "#services", id: "services", label: "Services" },
  { href: "#method", id: "method", label: "Method" },
  { href: "#work", id: "work", label: "Work" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export function Landing() {
  const root = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [current, setCurrent] = useState("");
  const [serviceIndex, setServiceIndex] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [sampleIndex, setSampleIndex] = useState(0);
  const introRef = useRef<HTMLDivElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const service = services[serviceIndex];
  const quote = quotes[quoteIndex];
  const sample = samples[sampleIndex];

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const timer = window.setInterval(() => {
      setSampleIndex((index) => (index + 1) % samples.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const nodes = links
      .map((link) => document.getElementById(link.id))
      .filter((node): node is HTMLElement => Boolean(node));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setCurrent(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.15, 0.4] },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  useGSAP(
    () => {
      gsap.registerPlugin(ScrollTrigger);
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const lenis = new Lenis({
        autoRaf: false,
        anchors: true,
        lerp: reduce ? 1 : 0.085,
      });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => lenis.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      if (progressRef.current) {
        const bar = progressRef.current;
        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => gsap.set(bar, { scaleX: self.progress }),
        });
      }

      const motion = gsap.matchMedia();
      motion.add("(prefers-reduced-motion: no-preference)", () => {
        const count = { n: 0 };
        const intro = gsap.timeline({ defaults: { ease: "power3.out" } });
        if (introRef.current && countRef.current) {
          intro.to(count, {
            n: 100,
            duration: 1.15,
            ease: "power1.inOut",
            onUpdate: () => {
              if (countRef.current) countRef.current.textContent = `${Math.round(count.n)}%`;
            },
          });
          intro.to(introRef.current, { yPercent: -100, duration: 0.7, ease: "power3.inOut" });
        }
        intro
          .from(".hero-word", { yPercent: 110, duration: 0.8, stagger: 0.05 }, "-=0.45")
          .from(".hero-copy, .hero-actions, .scroll-cue", { y: 18, autoAlpha: 0, duration: 0.6 }, "-=0.45")
          .from(".hero-stage", { autoAlpha: 0, duration: 0.9 }, "-=0.7");

        gsap.utils.toArray<HTMLElement>(".split-line").forEach((line) => {
          const words = line.querySelectorAll(".rise-word");
          if (!words.length) return;
          gsap.from(words, {
            yPercent: 110,
            duration: 0.75,
            ease: "power3.out",
            stagger: 0.04,
            immediateRender: false,
            scrollTrigger: {
              trigger: line,
              start: "top 88%",
              once: true,
            },
          });
        });

        gsap.from(".service-names li", {
          y: 18,
          duration: 0.45,
          stagger: 0.04,
          ease: "power2.out",
          immediateRender: false,
          scrollTrigger: {
            trigger: ".service-names",
            start: "top 85%",
            once: true,
          },
        });

        const words = gsap.utils.toArray<HTMLElement>(".mech-word");
        if (words.length) {
          ScrollTrigger.create({
            trigger: ".statement",
            start: "top 70%",
            end: "top 35%",
            onUpdate: (self) => {
              const active = Math.min(words.length - 1, Math.floor(self.progress * words.length));
              words.forEach((word, index) => word.classList.toggle("is-on", index <= active));
            },
          });
        }

        gsap.fromTo(
          ".scroll-cue",
          { autoAlpha: 1 },
          {
            autoAlpha: 0,
            scrollTrigger: {
              trigger: ".hero",
              start: "top top",
              end: "bottom 65%",
              scrub: true,
            },
          },
        );

      });

      motion.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
        const method = document.querySelector<HTMLElement>(".method");
        if (!method) return;
        gsap.set(".method-fill", { scaleX: 0, transformOrigin: "left center" });
        ScrollTrigger.create({
          trigger: method,
          start: "top 72px",
          end: "+=150%",
          pin: true,
          anticipatePin: 1,
          scrub: 0.35,
          onUpdate: (self) => {
            const step = Math.min(steps.length - 1, Math.floor(self.progress * steps.length));
            method.dataset.step = String(step);
            gsap.set(".method-fill", { scaleX: Math.max(self.progress, 0.04) });
          },
        });
      });

      ScrollTrigger.refresh();

      return () => {
        gsap.ticker.remove(tick);
        lenis.destroy();
        motion.revert();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root}>
      <div className="intro" ref={introRef} aria-hidden="true">
        <p>
          Tutornet <span ref={countRef}>0%</span> ready
        </p>
      </div>
      <div className="scroll-progress" aria-hidden="true">
        <span ref={progressRef} />
      </div>
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <header className="site-header">
        <a className="brand" href="#content">
          <img src="/logo/tutornet-horizontal.png" alt="Tutornet Solutions" />
        </a>
        <nav className="desk-nav" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.id}
              href={link.href}
              aria-current={current === link.id ? "true" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <ThemeToggle />
          <a className="cta" href="#contact">
            Let&apos;s talk
          </a>
          <button
            type="button"
            className="icon-button menu-button"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            {menuOpen ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>
      {menuOpen ? (
        <nav id="mobile-nav" className="mobile-nav" aria-label="Primary mobile">
          {links.map((link) => (
            <a key={link.id} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </a>
          ))}
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk
          </a>
        </nav>
      ) : null}

      <main id="content">
        <section className="hero">
          <div className="hero-grid">
            <div>
              <h1>
                <span className="split-line">
                  <Words text="Let's simplify" wordClass="split-word hero-word" />
                </span>
                <span className="split-line">
                  <Words text="learning." wordClass="split-word hero-word accent" />
                </span>
              </h1>
              <p className="hero-copy">
                Textbook solutions, live tutoring, video lessons, and curriculum for
                K-12 and college. One team in Indore for the writing, the teaching,
                and the review.
              </p>
              <div className="hero-actions">
                <a className="cta" href="#contact">
                  Let&apos;s talk
                </a>
                <a className="ghost" href="#services">
                  See the services
                </a>
              </div>
              <p className="hero-note">Indore · Indian and US curricula · K-12 and college</p>
              <p className="scroll-cue" aria-hidden="true">
                <i />
                Scroll to see the work
              </p>
            </div>
            <div className="hero-stage">
              <img
                className="hero-photo"
                src="/images/hero-desk.jpg"
                alt="A desk at night with an open notebook, a laptop, and a blue lamp."
              />
              <HeroGlobe />
              <article className="sample" key={sample.meta}>
                <h2>{sample.title}</h2>
                <p>{sample.body}</p>
                <p className="sample-meta">{sample.meta}</p>
              </article>
            </div>
          </div>
        </section>

        <section className="rail" aria-label="Subjects">
          <p className="sr-only">{subjects.join(", ")}</p>
          <div className="rail-track" aria-hidden="true">
            {[...subjects, ...subjects].map((subject, index) => (
              <span key={`${subject}-${index}`}>{subject}</span>
            ))}
          </div>
        </section>
        <section className="rail" aria-label="Services">
          <p className="sr-only">{services.map((item) => item.title).join(", ")}</p>
          <div className="rail-track reverse" aria-hidden="true">
            {[...services, ...services].map((item, index) => (
              <span key={`${item.title}-${index}`}>{item.title}</span>
            ))}
          </div>
        </section>

        <section className="pictures" aria-label="Pictures of the work">
          {pictures.map((picture) => (
            <figure key={picture.caption}>
              <img src={picture.src} alt={picture.alt} />
              <figcaption>{picture.caption}</figcaption>
            </figure>
          ))}
        </section>

        <section id="services" className="band">
          <div className="band-head">
            <h2>
              <span className="split-line">
                <Words text="The work we take on." wordClass="split-word rise-word" />
              </span>
            </h2>
            <p>
              Academic support and content, from a single chapter to a full
              curriculum. Pick a service to read what it covers.
            </p>
          </div>
          <div className="service-layout">
            <ul className="service-names">
              {services.map((item, index) => (
                <li key={item.title}>
                  <button
                    type="button"
                    aria-pressed={index === serviceIndex}
                    aria-controls="service-detail"
                    onClick={() => setServiceIndex(index)}
                  >
                    {item.title}
                  </button>
                </li>
              ))}
            </ul>
            <div id="service-detail" className="service-detail" aria-live="polite" key={service.title}>
              <img
                className="service-photo"
                src={imageFor(service.title).src}
                alt={imageFor(service.title).alt}
              />
              <h3>{service.title}</h3>
              <p>{service.body}</p>
            </div>
          </div>
        </section>

        <section id="method" className="band method" data-step="0">
          <div className="band-head">
            <h2>
              <span className="split-line">
                <Words text="From the brief to the file you can use." wordClass="split-word rise-word" />
              </span>
            </h2>
            <p>Four passes. The order is the point: nothing is drafted before the brief is clear.</p>
          </div>
          <div className="method-line" aria-hidden="true">
            <span className="method-fill" />
          </div>
          <ol className="steps">
            {steps.map((step, index) => (
              <li className="step" key={step.title}>
                <span className="step-index">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="statement">
          <p>
            {statement.map((word, index) => (
              <span
                className={index === statement.length - 1 ? "mech-word accent" : "mech-word"}
                key={word}
              >
                {word}
              </span>
            ))}
          </p>
        </section>

        <section className="band promises">
          <h2>
            <span className="split-line">
              <Words text="What you can count on." wordClass="split-word rise-word" />
            </span>
          </h2>
          <ul>
            {promises.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="band work">
          <div className="work-top">
            <h2>
              <span className="split-line">
                <Words text="What clients have said." wordClass="split-word rise-word" />
              </span>
            </h2>
            <div className="quote-controls">
              <button
                type="button"
                className="icon-button"
                aria-label="Previous note"
                onClick={() =>
                  setQuoteIndex((index) => (index === 0 ? quotes.length - 1 : index - 1))
                }
              >
                <Arrow direction="left" />
              </button>
              <button
                type="button"
                className="icon-button"
                aria-label="Next note"
                onClick={() => setQuoteIndex((index) => (index + 1) % quotes.length)}
              >
                <Arrow direction="right" />
              </button>
            </div>
          </div>
          <img
            className="work-photo"
            src="/images/library-aisle.jpg"
            alt="A quiet aisle of navy books on white shelves."
          />
          <div className="work-copy">
          <figure className="quote" key={quote.service}>
            <blockquote>
              <p>{quote.text}</p>
            </blockquote>
            <figcaption>{quote.service}</figcaption>
          </figure>
          <p className="quote-count" aria-hidden="true">
            {quoteIndex + 1} / {quotes.length}
          </p>
          </div>
        </section>

        <section id="contact" className="close">
          <div>
            <h2>
              <span className="split-line">
                <Words text="Tell us the subject, the level, and the date." wordClass="split-word rise-word" />
              </span>
            </h2>
            <p>Write or call. We reply from Indore.</p>
            <div className="close-actions">
              <a className="cta" href={`mailto:${contact.email}`}>
                Email Tutornet
              </a>
              <a className="ghost" href={contact.phoneHref}>
                Call {contact.phone}
              </a>
            </div>
          </div>
          <dl className="contact-facts">
            <div>
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>
                <a href={contact.phoneHref}>{contact.phone}</a>
              </dd>
            </div>
            <div>
              <dt>Studio</dt>
              <dd>{contact.address}</dd>
            </div>
          </dl>
        </section>
      </main>

      <footer className="site-footer">
        <img src="/logo/tutornet-horizontal.png" alt="" />
        <p>© {new Date().getFullYear()} Tutornet Solutions. Indore.</p>
      </footer>
    </div>
  );
}

function Words({ text, wordClass }: { text: string; wordClass: string }) {
  return text.split(" ").map((word, index) => (
    <span className="split-mask" key={`${word}-${index}`}>
      <span className={wordClass}>{word}</span>
    </span>
  ));
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function Arrow({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {direction === "left" ? <path d="M15 5 8 12l7 7" /> : <path d="M9 5l7 7-7 7" />}
    </svg>
  );
}
