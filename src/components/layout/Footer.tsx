import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { GeoPattern } from "@/components/brand/GeoPattern";
import { Logo } from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/brand/Icons";
import { footerNav, siteConfig } from "@/data/site";
import { whatsappHref, whatsappNumberDisplay } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <GeoPattern variant="arch" opacity={0.055} className="footer__pattern" />

      <div className="container footer__top">
        <div className="footer__brand">
          <Logo tone="light" showArabic />
          <p className="footer__tagline">{siteConfig.tagline}</p>
          <p className="footer__intro">
            A morning school for academic education. An evening madrasah for
            Qur&apos;an, Arabic and Islamic learning. One shared campus and one
            administration.
          </p>

          <div className="footer__contact">
            <a
              href={whatsappHref({ division: "general" })}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon />
              <span>{whatsappNumberDisplay()}</span>
            </a>
            <p>
              <MapPin size={15} aria-hidden="true" />
              <span>
                {siteConfig.contact.campusName} ·{" "}
                {siteConfig.contact.addressLines.join(", ")}
              </span>
            </p>
            {siteConfig.contact.phone ? (
              <a href={`tel:${siteConfig.contact.phone.replace(/\s/g, "")}`}>
                <Phone size={15} aria-hidden="true" />
                <span>{siteConfig.contact.phone}</span>
              </a>
            ) : null}
            {siteConfig.contact.email ? (
              <a href={`mailto:${siteConfig.contact.email}`}>
                <Mail size={15} aria-hidden="true" />
                <span>{siteConfig.contact.email}</span>
              </a>
            ) : null}
          </div>

          {siteConfig.socials.length > 0 ? (
            <div className="footer__socials" aria-label="Official social media">
              {siteConfig.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.label}
                  <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              ))}
            </div>
          ) : null}
        </div>

        <div className="footer__nav">
          {footerNav.map((column) => (
            <div className="footer__column" key={column.title}>
              <h2>{column.title}</h2>
              <ul>
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="container footer__divider" />

      <div className="container footer__bottom">
        <p>
          © {year} {siteConfig.fullName}. All rights reserved.
        </p>
        <div className="footer__legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/contact">Contact</Link>
          <Link href="/admissions">Admissions</Link>
        </div>
        <p className="footer__motto">
          <span lang="ar" dir="rtl">
            {siteConfig.arabicName}
          </span>
          <span>{siteConfig.ethos}</span>
        </p>
      </div>

      <div className="footer__watermark" aria-hidden="true">
        DARS
      </div>
    </footer>
  );
}
