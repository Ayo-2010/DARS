import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Star } from "lucide-react";
import { GeoPattern } from "@/components/brand/GeoPattern";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About DARS School & Madrasah: one institution with two educational divisions, shared values, a single administration and a commitment to knowledge, character and faith.",
};

const divisionLinks = {
  school: [
    { label: "Academic programme", href: "/school/academics" },
    { label: "Class stages", href: "/school/classes" },
    { label: "School admissions", href: "/school/admissions" },
  ],
  madrasah: [
    { label: "Programme framework", href: "/madrasah/programmes" },
    { label: "The evening rhythm", href: "/madrasah/schedule" },
    { label: "Madrasah admissions", href: "/madrasah/admissions" },
  ],
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "About us" }]}
        eyebrow="The institution"
        title={
          <>
            One institution.
            <em>Two paths of learning.</em>
          </>
        }
        lede={siteConfig.description}
        image={{
          src: "/images/school-community.webp",
          alt: "Children sitting together in a school courtyard.",
          caption: "One campus, one community, two educational traditions.",
        }}
        mediaShape="rect"
        actions={
          <>
            <Link href="/school" className="btn btn--primary">
              <span>Explore our school</span>
              <ArrowRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
            <Link href="/madrasah" className="btn btn--outline">
              <span>Explore our madrasah</span>
              <ArrowRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={[siteConfig.ethos, "Morning school", "Evening madrasah"]}
      />

      <section className="section">
        <div className="container split">
          <Reveal className="split__copy">
            <p className="eyebrow">Who we are</p>
            <h2>
              Rooted in faith.
              <em>Open to the world.</em>
            </h2>
            <p>
              DARS is one institution with two educational divisions. The Morning
              School provides a formal academic education; the Evening Madrasah
              provides Qur&apos;an, Arabic and Islamic learning. They share a
              campus, an institutional identity and one administration — while
              keeping their programmes, teachers, timetables and admissions
              separate.
            </p>
            <p>
              This structure is deliberate. Families should be able to choose the
              education that fits their child without confusion about what each
              division provides. A school place is a school place; a madrasah
              place is a madrasah place. Where the institution can support both,
              it says so plainly.
            </p>
            <p>
              Our ethos is {siteConfig.ethos.toLowerCase()}. Knowledge is pursued
              with purpose, character is shaped through daily practice, and faith
              gives the whole institution its moral compass.
            </p>
          </Reveal>

          <Reveal className="split__art" delay={100}>
            <div className="split__image">
              <Image
                src="/images/library.webp"
                alt="A library of books beneath a curved ceiling."
                fill
                sizes="(max-width: 1020px) 100vw, 46vw"
              />
            </div>
            <p className="split__caption">
              <Star size={12} strokeWidth={1.6} aria-hidden="true" />
              Knowledge, gathered · Character, practised
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <SectionHeading
            eyebrow="What we hold to"
            title={
              <>
                Values that shape
                <em>ordinary decisions.</em>
              </>
            }
            lede="These are not slogans. They are the standards against which teaching, admissions and communication are measured."
          />

          <div className="feature-grid">
            {siteConfig.values.map((value, index) => (
              <Reveal key={value.title} delay={index * 70}>
                <article className="feature-card">
                  <span className="feature-card__number">0{index + 1}</span>
                  <h3>{value.title}</h3>
                  <p>{value.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Two educational divisions"
            title={
              <>
                One name.
                <em>Two distinct offers.</em>
              </>
            }
            lede="Each division has its own programmes, teachers, timetable and admissions journey. Both share one institutional identity and one administration."
          />

          <div className="division-grid">
            <Reveal>
              <article className="division-card division-card--school">
                <Link
                  href="/school"
                  className="division-card__media"
                  aria-label="Explore the Morning School"
                >
                  <Image
                    src="/images/school-classroom.webp"
                    alt="A teacher working with children in a bright classroom."
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                </Link>
                <span className="division-card__badge">01 · Morning</span>
                <div className="division-card__body">
                  <div className="division-card__meta">
                    <span>Formal academic education</span>
                    <span>Morning</span>
                  </div>
                  <h3>
                    <Link href="/school">The Morning School</Link>
                  </h3>
                  <p>
                    A structured academic education across Early Years, Primary
                    and Middle Years — strong foundations, broad subject learning
                    and a calm, purposeful school day.
                  </p>
                  <ul className="division-card__list">
                    {divisionLinks.school.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>
                          {link.label}
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="division-card__actions">
                    <Link href="/school" className="btn btn--primary btn--sm">
                      <span>Explore our school</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <WhatsAppButton
                      division="school"
                      variant="ghost"
                      size="sm"
                      arrow={false}
                      label="Enquire"
                    />
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={120}>
              <article className="division-card division-card--madrasah">
                <GeoPattern variant="star" opacity={0.07} className="division-card__pattern" />
                <Link
                  href="/madrasah"
                  className="division-card__media"
                  aria-label="Explore the Evening Madrasah"
                >
                  <Image
                    src="/images/madrasah-quran.webp"
                    alt="An open Qur'an with illuminated pages."
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                </Link>
                <span className="division-card__badge">02 · Evening</span>
                <div className="division-card__body">
                  <div className="division-card__meta">
                    <span>Islamic education</span>
                    <span>Evening</span>
                  </div>
                  <h3>
                    <Link href="/madrasah">The Evening Madrasah</Link>
                  </h3>
                  <p>
                    Qur&apos;an studies, Hifz, Tajweed, Arabic and Islamic
                    studies — taught with patience, structure and a deep respect
                    for adab.
                  </p>
                  <ul className="division-card__list">
                    {divisionLinks.madrasah.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>
                          {link.label}
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="division-card__actions">
                    <Link href="/madrasah" className="btn btn--gold btn--sm">
                      <span>Explore our madrasah</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <WhatsAppButton
                      division="madrasah"
                      variant="ghost-light"
                      size="sm"
                      arrow={false}
                      label="Enquire"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container split split--wide-left">
          <Reveal className="split__copy">
            <p className="eyebrow">How we work</p>
            <h2>
              Clear lines,
              <em>one point of contact.</em>
            </h2>
            <p>
              Enquiries for both divisions begin with the shared administration
              team. The website prepares a context-specific WhatsApp message so
              that your question reaches the right office with the right
              information.
            </p>

            <div className="list-rows">
              {siteConfig.offices.map((office, index) => (
                <div className="list-row" key={office.name}>
                  <span className="list-row__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{office.name}</h3>
                    <p>{office.description}</p>
                  </div>
                  <span className="list-row__meta">Shared team</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="aside-card" delay={100}>
            <div className="aside-card__head">
              <p className="eyebrow">Our commitments</p>
              <h3>How we hold ourselves</h3>
            </div>
            <div className="commitments">
              {siteConfig.commitments.map((commitment, index) => (
                <div className="commitment" key={commitment.title}>
                  <span className="commitment__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h4>{commitment.title}</h4>
                    <p>{commitment.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Get to know us"
        title="The best introduction is a conversation."
        lede="Ask about the division that fits your child, arrange a campus visit or request the current information that matters to your family."
        division="general"
        primaryLabel="Speak with the administration"
        secondary={{ label: "Admissions", href: "/admissions" }}
      />
    </>
  );
}
