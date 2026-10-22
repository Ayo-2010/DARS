import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BookOpen,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  MoonStar,
  Phone,
  Sun,
} from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { generalFaqs } from "@/data/faq";
import { siteConfig } from "@/data/site";
import { whatsappHref, whatsappNumberDisplay } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact DARS School & Madrasah. One shared administration for the Morning School and the Evening Madrasah, reached through WhatsApp, phone or email.",
};

const channels = [
  {
    icon: Sun,
    division: "school" as const,
    eyebrow: "Morning School",
    title: "School enquiries",
    body: "Classes, curriculum, school hours, visits and the school admissions journey.",
    label: "Message the school",
  },
  {
    icon: MoonStar,
    division: "madrasah" as const,
    eyebrow: "Evening Madrasah",
    title: "Madrasah enquiries",
    body: "Qur'an, Hifz, Tajweed, Arabic, Islamic studies and madrasah placement.",
    label: "Message the madrasah",
  },
  {
    icon: MessageCircle,
    division: "general" as const,
    eyebrow: "General",
    title: "Not sure who to ask?",
    body: "Ask about the institution, the difference between divisions or where to begin.",
    label: "Ask a general question",
  },
];

export default function ContactPage() {
  const { contact } = siteConfig;
  const numberLabel = whatsappNumberDisplay();

  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Contact us" }]}
        eyebrow="One shared administration"
        title={
          <>
            Ask us
            <em>directly.</em>
          </>
        }
        lede="The Morning School and the Evening Madrasah share one administration and one official WhatsApp number. Choose the context for your question and the website will prepare the right message."
        variant="sand"
        compact
        meta={[numberLabel, "Visits by arrangement", "Two divisions, one team"]}
      />

      <section className="section section--tight">
        <div className="container">
          <SectionHeading
            eyebrow="How to reach us"
            title={
              <>
                Choose the
                <em>right conversation.</em>
              </>
            }
            lede="A context-specific message helps the team route your question without a round of clarification."
          />

          <div className="feature-grid">
            {channels.map((channel, index) => {
              const Icon = channel.icon;
              return (
                <Reveal key={channel.title} delay={index * 70}>
                  <article className="feature-card contact-channel">
                    <span className="feature-card__icon">
                      <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="feature-card__number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <p className="eyebrow">{channel.eyebrow}</p>
                    <h3>{channel.title}</h3>
                    <p>{channel.body}</p>
                    <WhatsAppButton
                      division={channel.division}
                      variant={channel.division === "general" ? "outline" : "primary"}
                      size="sm"
                      label={channel.label}
                    />
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="note-panel section-note">
            <BookOpen size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>
              Admissions enquiries can also be sent through the dedicated forms
              on the{" "}
              <Link href="/school/admissions" className="text-link">
                school
              </Link>{" "}
              and{" "}
              <Link href="/madrasah/admissions" className="text-link">
                madrasah
              </Link>{" "}
              admissions pages. Those forms prepare a fuller message for the
              office.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container split split--wide-left">
          <Reveal className="split__copy">
            <p className="eyebrow">The campus</p>
            <h2>
              Visits are arranged
              <em>in advance.</em>
            </h2>
            <p>
              Campus visits and meetings with the administration are arranged
              individually. This allows the right team to be available and keeps
              the learning day undisturbed.
            </p>
            <p>
              Tell us which division you would like to visit, your child&apos;s
              age and the questions you hope to answer. If you are considering
              both divisions, say so and the team can advise on the practical
              arrangements.
            </p>
            <div className="actions-row">
              <WhatsAppButton
                division="general"
                kind="visit"
                variant="primary"
                label="Arrange a visit"
              />
              <Link href="/gallery" className="text-link">
                View the campus gallery
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal className="aside-card" delay={100}>
            <div className="aside-card__head">
              <p className="eyebrow">Contact details</p>
              <h3>{siteConfig.contact.campusName}</h3>
            </div>
            <ul>
              <li>
                <span>WhatsApp</span>
                <span>
                  <a
                    href={whatsappHref({ division: "general" })}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {numberLabel}
                  </a>
                </span>
              </li>
              {contact.phone ? (
                <li>
                  <span>Phone</span>
                  <span>
                    <a href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
                  </span>
                </li>
              ) : null}
              {contact.email ? (
                <li>
                  <span>Email</span>
                  <span>
                    <a href={`mailto:${contact.email}`}>{contact.email}</a>
                  </span>
                </li>
              ) : null}
              <li>
                <span>Address</span>
                <span>{contact.addressLines.join(", ")}</span>
              </li>
              <li>
                <span>Visits</span>
                <span>By arrangement</span>
              </li>
            </ul>
            <p className="aside-card__text">{contact.visitNote}</p>
            <p className="aside-card__text">{contact.responseNote}</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split split--wide-left">
          <Reveal>
            <p className="eyebrow">Before you message</p>
            <h2 className="faq-heading">
              Common
              <em>questions.</em>
            </h2>
            <div className="contact-details">
              <div>
                <MapPin size={17} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3>Campus address</h3>
                  <p>
                    {contact.addressLines.join(", ")}. The full address is shared
                    when a visit is arranged.
                  </p>
                </div>
              </div>
              <div>
                <Clock size={17} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3>Response times</h3>
                  <p>{contact.responseNote}</p>
                </div>
              </div>
              <div>
                <Phone size={17} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3>One number, two divisions</h3>
                  <p>
                    The same number receives messages for both divisions. Your
                    context-specific message tells the team where to route it.
                  </p>
                </div>
              </div>
              <div>
                <Mail size={17} strokeWidth={1.5} aria-hidden="true" />
                <div>
                  <h3>Written enquiries</h3>
                  <p>
                    {contact.email
                      ? `Email ${contact.email} for written correspondence.`
                      : "Ask the administration for the current email address if you need written correspondence."}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Faq items={generalFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Begin a conversation"
        title="One institution. Two paths. A single point of contact."
        lede="Tell us whether your question is about the Morning School, the Evening Madrasah or both. Your WhatsApp message will carry the right context to the shared administration team."
        division="general"
        primaryLabel={`Message ${numberLabel}`}
        secondary={{ label: "Admissions", href: "/admissions" }}
        tone="night"
      />
    </>
  );
}
