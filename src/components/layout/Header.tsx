"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/brand/Icons";
import { mainNav, siteConfig } from "@/data/site";
import { whatsappHref } from "@/lib/whatsapp";

function groupIsActive(pathname: string, href: string) {
  if (href === "/admissions") {
    return pathname === "/admissions";
  }
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setMobileSection(null);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("no-scroll", menuOpen);
    return () => document.body.classList.remove("no-scroll");
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const waHref = whatsappHref({ division: "general" });

  return (
    <>
      <header className={`site-header${scrolled ? " is-scrolled" : ""}`}>
        <div className="container header-inner">
          <Logo />

          <nav className="primary-nav" aria-label="Primary navigation">
            <ul className="nav-list">
              {mainNav.map((item) => {
                const active = groupIsActive(pathname, item.href);

                return (
                  <li
                    key={item.href}
                    className={`nav-item${item.children ? " has-panel" : ""}${
                      active ? " is-active" : ""
                    }`}
                  >
                    <Link
                      href={item.href}
                      className="nav-link"
                      aria-current={active ? "page" : undefined}
                    >
                      <span>{item.label}</span>
                      {item.children ? (
                        <ChevronDown size={11} strokeWidth={1.8} aria-hidden="true" />
                      ) : null}
                    </Link>

                    {item.children ? (
                      <div className="nav-panel">
                        <div className="nav-panel__head">
                          <span className="nav-panel__eyebrow">{item.label}</span>
                          <Link href={item.href} className="nav-panel__overview">
                            Overview
                            <ArrowUpRight size={13} aria-hidden="true" />
                          </Link>
                        </div>

                        <ul className="nav-panel__links">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link href={child.href}>
                                <span>{child.label}</span>
                                {child.summary ? <small>{child.summary}</small> : null}
                              </Link>
                            </li>
                          ))}
                        </ul>

                        {item.featured ? (
                          <Link href={item.featured.href} className="nav-panel__featured">
                            <span>{item.featured.label}</span>
                            <ArrowUpRight size={15} aria-hidden="true" />
                          </Link>
                        ) : null}
                      </div>
                    ) : null}
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="header-actions">
            <a
              className="header-wa"
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
            >
              <WhatsAppIcon />
              <span>WhatsApp</span>
            </a>
            <Link href="/admissions" className="btn btn--primary btn--sm header-apply">
              <span>Enquire</span>
              <ArrowUpRight size={14} aria-hidden="true" className="btn__arrow" />
            </Link>
            <button
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen(true)}
            >
              <Menu size={22} strokeWidth={1.6} aria-hidden="true" />
              <span className="sr-only">Open navigation menu</span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div
          className="mobile-menu"
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
        >
          <div className="mobile-menu__top container">
            <Logo />
            <button
              type="button"
              className="nav-toggle"
              onClick={() => setMenuOpen(false)}
            >
              <X size={24} strokeWidth={1.6} aria-hidden="true" />
              <span className="sr-only">Close navigation menu</span>
            </button>
          </div>

          <div className="mobile-menu__scroll container">
            <nav aria-label="Mobile navigation">
              <ul className="mobile-nav-list">
                {mainNav.map((item) => {
                  const active = groupIsActive(pathname, item.href);
                  const expanded = mobileSection === item.href;

                  if (!item.children) {
                    return (
                      <li key={item.href}>
                        <Link
                          href={item.href}
                          className={`mobile-nav-link${active ? " is-active" : ""}`}
                        >
                          <span>{item.label}</span>
                          <ArrowUpRight size={18} aria-hidden="true" />
                        </Link>
                      </li>
                    );
                  }

                  return (
                    <li key={item.href} className="mobile-group">
                      <div className="mobile-group__head">
                        <Link
                          href={item.href}
                          className={`mobile-nav-link${active ? " is-active" : ""}`}
                        >
                          <span>{item.label}</span>
                        </Link>
                        <button
                          type="button"
                          className={`mobile-group__toggle${expanded ? " is-open" : ""}`}
                          aria-expanded={expanded}
                          aria-label={`${expanded ? "Hide" : "Show"} ${item.label} pages`}
                          onClick={() =>
                            setMobileSection(expanded ? null : item.href)
                          }
                        >
                          <ChevronDown size={18} aria-hidden="true" />
                        </button>
                      </div>
                      {expanded ? (
                        <ul className="mobile-subnav">
                          {item.children.map((child) => (
                            <li key={child.href}>
                              <Link href={child.href}>
                                <span>{child.label}</span>
                                {child.summary ? <small>{child.summary}</small> : null}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mobile-menu__cta">
              <a
                className="btn btn--primary"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
              >
                <WhatsAppIcon className="btn__wa" />
                <span>Enquire on WhatsApp</span>
                <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
              </a>
              <Link href="/contact" className="btn btn--outline">
                <span>Contact &amp; visits</span>
                <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
              </Link>
              <p className="mobile-menu__note">{siteConfig.tagline}</p>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
