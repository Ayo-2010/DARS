import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Info, MoonStar, Sun } from "lucide-react";
import { GeoPattern } from "@/components/brand/GeoPattern";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { generalFaqs } from "@/data/faq";

export const metadata: Metadata = {
  title: "Admissions",
  description:
    "Admissions at DARS: two separate journeys for the Morning School and the Evening Madrasah, beginning with one shared administration team and a context-specific enquiry.",
};

const comparison = [
  {
    label: "Division",
    school: "Morning School",
    madrasah: "Evening Madrasah",
  },
  {
    label: "Focus",
    school: "Formal academic education",
    madrasah: "Qur'an, Arabic and Islamic studies",
  },
  {
    label: "Timing",
    school: "Morning",
    madrasah: "Evening, around prayer times",
  },
  {
    label: "Placement",
    school: "Stage, application and availability",
    madrasah: "Readiness conversation and current reading",
  },
  {
    label: "Admissions route",
    school: "Separate school process",
    madrasah: "Separate madrasah process",
  },
  {
    label: "Fees",
    school: "Shared by the school office",
    madrasah: "Shared by the madrasah office",
  },
];

export default function AdmissionsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Admissions" }]}
        eyebrow="Joining DARS"
        title={
          <>
            Two journeys.
            <em>One conversation.</em>
          </>
        }
        lede="Admission to the Morning School and admission to the Evening Madrasah are separate processes. Begin with the division you need — the same administration team will guide you."
        image={{
          src: "/images/school-early-years.webp",
          alt: "Books and alphabet blocks prepared for early learning.",
          caption: "Every journey begins with a question about the child.",
        }}
        mediaShape="rect"
        actions={
          <>
            <Link href="/school/admissions" className="btn btn--primary">
              <span>School admissions</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
            <Link href="/madrasah/admissions" className="btn btn--outline">
              <span>Madrasah admissions</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={["Separate processes", "One shared WhatsApp", "Verified information only"]}
      />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Choose a journey"
            title={
              <>
                Begin where
                <em>your question is.</em>
              </>
            }
            lede="Each division has its own requirements, timetable and placement decision. A place in one does not create a place in the other."
          />

          <div className="path-grid">
            <Reveal className="path-card">
              <div className="path-card__head">
                <span className="path-card__icon">
                  <Sun size={19} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="eyebrow">Morning School</span>
              </div>
              <h3>School admissions</h3>
              <ol className="path-steps">
                <li>
                  <span>01</span>Start with an enquiry
                </li>
                <li>
                  <span>02</span>Visit and meet the school
                </li>
                <li>
                  <span>03</span>Apply, then confirm placement
                </li>
              </ol>
              <Link href="/school/admissions" className="text-link">
                The school admissions journey
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <WhatsAppButton
                division="school"
                kind="admissions"
                variant="outline"
                size="sm"
                label="Ask about school admission"
              />
            </Reveal>

            <Reveal className="path-card path-card--dark" delay={120}>
              <GeoPattern variant="star" opacity={0.06} className="path-card__pattern" />
              <div className="path-card__head">
                <span className="path-card__icon">
                  <MoonStar size={19} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="eyebrow">Evening Madrasah</span>
              </div>
              <h3>Madrasah admissions</h3>
              <ol className="path-steps">
                <li>
                  <span>01</span>Enquire about a programme
                </li>
                <li>
                  <span>02</span>Meet the madrasah office
                </li>
                <li>
                  <span>03</span>Readiness, placement &amp; registration
                </li>
              </ol>
              <Link href="/madrasah/admissions" className="text-link text-link--light">
                The madrasah admissions journey
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <WhatsAppButton
                division="madrasah"
                kind="admissions"
                variant="gold"
                size="sm"
                label="Ask about madrasah admission"
              />
            </Reveal>
          </div>

          <Reveal className="note-panel section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>
              An enquiry does not reserve a place. Each division confirms a place
              only after its own process is complete and the required details
              have been received.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <SectionHeading
            eyebrow="At a glance"
            title={
              <>
                What differs,
                <em>and what stays the same.</em>
              </>
            }
            lede="A simple comparison. Current requirements, availability and fees are always confirmed by the relevant office."
          />

          <Reveal>
            <div
              className="data-table"
              role="region"
              aria-label="Admissions comparison table"
              tabIndex={0}
            >
              <table>
                <caption className="sr-only">
                  Comparison of Morning School and Evening Madrasah admissions
                </caption>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="sr-only">Admissions area</span>
                    </th>
                    <th scope="col">Morning School</th>
                    <th scope="col">Evening Madrasah</th>
                  </tr>
                </thead>
                <tbody>
                  {comparison.map((row) => (
                    <tr key={row.label}>
                      <th scope="row">{row.label}</th>
                      <td>{row.school}</td>
                      <td>{row.madrasah}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <div className="section-cta">
            <div className="section-cta__copy">
              <h3>Not sure which to choose?</h3>
              <p>
                Send a general enquiry. The administration can explain the
                difference and help you decide which conversation to have first.
              </p>
            </div>
            <WhatsAppButton
              division="general"
              variant="primary"
              label="Ask a general question"
            />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container split split--wide-left">
          <Reveal>
            <p className="eyebrow">Common questions</p>
            <h2 className="faq-heading">
              Admissions
              <em>questions.</em>
            </h2>
            <div className="note-panel faq-aside">
              <CalendarDays size={17} strokeWidth={1.6} aria-hidden="true" />
              <p>
                Fees, term dates and intake details are shared directly by the
                administration. They are not published here until verified for
                the current year.
              </p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <Faq items={generalFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Admissions enquiries"
        title="One administration, two clear processes."
        lede="Tell us which division you are asking about and a little about your child. Your message will arrive with the right context for the team to respond well."
        division="general"
        primaryLabel="Speak with admissions"
        secondary={{ label: "Contact the office", href: "/contact" }}
      />
    </>
  );
}
