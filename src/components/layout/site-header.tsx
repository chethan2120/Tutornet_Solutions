"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { contactHref, mainNav, partnerHref, partnerOption, site } from "@/config/site";
import { serviceGroups, services } from "@/content/services";
import { industries } from "@/content/industries";
import { ThemeToggle } from "@/components/theme-toggle";

type Menu = "services" | "industries" | null;

export function SiteHeader() {
  const pathname = usePathname();
  const [menu, setMenu] = useState<Menu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<Menu>(null);
  const [scrolled, setScrolled] = useState(false);
  const [lastPath, setLastPath] = useState(pathname);
  const closeTimer = useRef<number | null>(null);

  // Open immediately, close after a short grace period so the pointer can travel
  // from the nav link down into the dropdown without it snapping shut.
  const openMenu = useCallback((next: Menu) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
    setMenu(next);
  }, []);
  const scheduleClose = useCallback(() => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setMenu(null), 220);
  }, []);
  useEffect(() => () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
  }, []);

  // Close menus when the route changes (adjusting state during render, not in an effect).
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMenu(null);
    setMobileOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(null);
        setMobileOpen(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("menu-open", mobileOpen);
  }, [mobileOpen]);

  // A link to the page already open never changes the route, so close the menus on any link click.
  const closeOnLink = (e: React.MouseEvent) => {
    if (!(e.target as Element).closest("a")) return;
    setMenu(null);
    setMobileOpen(false);
  };

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className={`site-header${scrolled ? " is-scrolled" : ""}`} onMouseLeave={scheduleClose} onClick={closeOnLink}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <nav className="nav-pill" aria-label="Main">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <Image className="brand-logo brand-logo-dark" src={site.logoDark} alt="" width={980} height={192} priority />
          <Image className="brand-logo brand-logo-light" src={site.logo} alt="" width={2848} height={562} priority />
        </Link>

        <ul className="nav-links">
          {mainNav.map((item) => (
            <li key={item.href} className="nav-item" onMouseEnter={() => openMenu(item.menu ?? null)}>
              <Link
                href={item.href}
                className={`nav-link${isActive(item.href) ? " is-active" : ""}`}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
              {item.menu && (
                <button
                  type="button"
                  className="nav-caret"
                  aria-expanded={menu === item.menu}
                  aria-controls={`menu-${item.menu}`}
                  aria-label={`Show ${item.label} menu`}
                  onClick={() => setMenu(menu === item.menu ? null : item.menu!)}
                >
                  <svg viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
                  </svg>
                </button>
              )}
            </li>
          ))}
        </ul>

        <ThemeToggle />
        <Link className="btn btn-cta nav-cta" href={partnerHref} data-prefill-field="enquiry" data-prefill-value={partnerOption}>
          Partner with us <span aria-hidden="true">→</span>
        </Link>
        <button
          type="button"
          className="nav-burger"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => setMobileOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </nav>

      <div id="menu-services" className={`mega${menu === "services" ? " is-open" : ""}`} onMouseEnter={() => openMenu("services")} data-lenis-prevent>
        <div className="mega-grid mega-services">
          {serviceGroups.map((group) => (
            <div key={group.id}>
              <p className="label">[ {group.name} ]</p>
              <ul>
                {services
                  .filter((s) => s.group === group.name)
                  .map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`} className="mega-link mega-link-plain">
                        <span>
                          <strong>{s.title}</strong>
                          <small>{s.short}</small>
                        </span>
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mega-foot">
          <Link href="/services">All services →</Link>
          <Link href={contactHref}>Discuss a project →</Link>
        </div>
      </div>

      <div id="menu-industries" className={`mega mega-narrow${menu === "industries" ? " is-open" : ""}`} onMouseEnter={() => openMenu("industries")} data-lenis-prevent>
        <ul className="mega-grid mega-industries">
          {industries.map((i) => (
            <li key={i.slug}>
              <Link href={`/industries/${i.slug}`} className="mega-card">
                <span className="mega-code">{i.code}</span>
                <strong>{i.title}</strong>
                <span className="mega-tags">{i.tags.join(" · ")}</span>
                <span className="mega-explore">Explore Industry →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div id="mobile-menu" className={`mobile-menu${mobileOpen ? " is-open" : ""}`} hidden={!mobileOpen} data-lenis-prevent>
        <ul>
          {mainNav.map((item) => (
            <li key={item.href}>
              <div className="mobile-row">
                <Link href={item.href}>{item.label}</Link>
                {item.menu && (
                  <button
                    type="button"
                    aria-expanded={mobileSection === item.menu}
                    aria-label={`Toggle ${item.label}`}
                    onClick={() => setMobileSection(mobileSection === item.menu ? null : item.menu!)}
                  >
                    {mobileSection === item.menu ? "−" : "+"}
                  </button>
                )}
              </div>
              {item.menu === "services" && mobileSection === "services" && (
                <ul className="mobile-sub">
                  {services.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/services/${s.slug}`}>{s.title}</Link>
                    </li>
                  ))}
                </ul>
              )}
              {item.menu === "industries" && mobileSection === "industries" && (
                <ul className="mobile-sub">
                  {industries.map((i) => (
                    <li key={i.slug}>
                      <Link href={`/industries/${i.slug}`}>{i.title}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <Link className="btn btn-cta" href={partnerHref} data-prefill-field="enquiry" data-prefill-value={partnerOption}>
          Partner with us →
        </Link>
      </div>
    </header>
  );
}
