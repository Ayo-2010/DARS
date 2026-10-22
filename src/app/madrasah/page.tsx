import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Info, Moon } from "lucide-react";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { CrossLink } from "@/components/sections/CrossLink";
import { ProgrammeCard } from "@/components/sections/ProgrammeCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { madrasah } from "@/data/madrasah";

export const metadata: Metadata = {
  title: "Evening Madrasah",
  description:
    "The Evening Madrasah at DARS: Qur'an studies, Hifz, Tajweed, Arabic and Islamic studies — taught with patience, precision and adab, with a separate timetable and admissions journey.",
};

export default function MadrasahPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Evening Madrasah" }]}
        eyebrow="Islamic education · Evening division"
        title={
          <>
            The Evening
            <em>Madrasah.</em>
          </>
        }
        lede={madrasah.intro}
        image={{
          src: "/images/madrasah-hero.webp",
          alt: "Warm light falling across an open Qur'an.",
          caption: "Qur'an, language and knowledge — in the evening.",
        }}
        variant="dark"
        mediaShape="arch"
        actions={
          <>
            <WhatsAppButton
              division="madrasah"
              label="Enquire about the madrasah"
              variant="gold"
            />
            <Link href="/madrasah/admissions" className="btn btn--outline-light">
              <span>Admissions</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={["Qur'an · Hifz · Tajweed", "Arabic & Islamic studies", "Separate admissions"]}
      />
      <DivisionNav division="madrasah" />

      <section className="section">
        <div className="container split">
          <Reveal className="split__copy">
            <p className="eyebrow">Our approach</p>
            <h2>
              Qur&apos;an at the centre.
              <em>Adab in practice.</em>
            </h2>
            {madrasah.philosophy.body.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
            <div className="actions-row">
              <Link href="/madrasah/programmes" className="text-link">
                The programme framework
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link href="/madrasah/schedule" className="text-link">
                The evening rhythm
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal className="split__art" delay={100}>
            <div className="split__image">
              <Image
                src="/images/madrasah-quran.webp"
                alt="An open Qur'an with illuminated borders."
                fill
                sizes="(max-width: 1020px) 100vw, 46vw"
              />
            </div>
            <p className="split__caption">
              <Moon size={12} strokeWidth={1.6} aria-hidden="true" />
              A different rhythm · The same standard of care
            </p>
          </Reveal>
        </div>

        <div className="container">
          <div className="feature-grid approach-grid">
            {madrasah.philosophy.points.map((point, index) => (
              <Reveal key={point.title} delay={index * 70}>
                <article className="feature-card">
                  <span className="feature-card__icon">
                    <Check size={17} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="feature-card__number">0{index + 1}</span>
                  <h3>{point.title}</h3>
                  <p>{point.description}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <SectionHeading
            eyebrow="Programmes"
            title={
              <>
                Five programmes,
                <em>one purpose.</em>
              </>
            }
            lede={madrasah.programmeNote}
            action={
              <Link href="/madrasah/programmes" className="text-link">
                All programmes
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            }
          />

          <div className="programme-grid">
            {madrasah.programmes.map((programme, index) => (
              <Reveal key={programme.slug} delay={(index % 3) * 60}>
                <ProgrammeCard programme={programme} index={index} />
              </Reveal>
            ))}
          </div>

          <Reveal className="note-panel section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>
              Current intakes, group sizes and session times are confirmed by the
              madrasah office. Placement is based on a short readiness
              conversation, not age alone.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Levels"
            title={
              <>
                Placed where
                <em>progress is secure.</em>
              </>
            }
            lede="Children move through three broad levels. The madrasah listens to each child read before confirming a starting point."
          />

          <div className="stage-grid">
            {madrasah.levels.map((level, index) => (
              <Reveal key={level.name} delay={index * 80}>
                <article className="stage-card">
                  <div className="stage-card__top">
                    <span className="stage-card__number">0{index + 1}</span>
                    <span>Level</span>
                  </div>
                  <h3>{level.name}</h3>
                  <p className="stage-card__summary">{level.summary}</p>
                  <WhatsAppButton
                    division="madrasah"
                    topic={`${level.name} level placement`}
                    variant="ghost"
                    size="sm"
                    arrow={false}
                    label={`Ask about ${level.name.toLowerCase()} placement`}
                  />
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--night">
        <div className="container">
          <SectionHeading
            tone="light"
            eyebrow="The evening"
            title={
              <>
                Shaped by prayer,
                <em>held by practice.</em>
              </>
            }
            lede={madrasah.schedule.intro}
            action={
              <Link href="/madrasah/schedule" className="text-link text-link--light">
                The full schedule
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            }
          />

          <div className="dayline dayline--night">
            {madrasah.eveningRhythm.map((item, index) => (
              <Reveal key={item.label} delay={index * 70} className="dayline__item">
                <span className="dayline__dot" aria-hidden="true" />
                <span className="dayline__label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </Reveal>
            ))}
          </div>

          <Reveal className="note-panel note-panel--dark section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>{madrasah.schedule.note}</p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Reveal>
            <figure className="quote-panel quote-panel--dark">
              <span className="quote-panel__arabic" lang="ar" dir="rtl">
                {madrasah.quote.arabic}
              </span>
              <blockquote>{madrasah.quote.translation}</blockquote>
              <figcaption>{madrasah.quote.source}</figcaption>
            </figure>
          </Reveal>
        </div>
      </section>

      <CrossLink
        eyebrow="The other division"
        title="A morning of academic learning."
        description="The Morning School offers a formal academic education across Early Years, Primary and Middle Years — with its own teachers, curriculum, calendar and admissions journey."
        href="/school"
        label="Explore the Morning School"
        tone="pine"
      />

      <CtaBand
        eyebrow="Madrasah admissions"
        title="Begin with a conversation about your child's Qur'an learning."
        lede="Tell us your child's age, current reading and the programme you are considering. The madrasah office will explain readiness, placement and current availability."
        division="madrasah"
        kind="admissions"
        primaryLabel="Ask about madrasah admissions"
        secondary={{ label: "The full admissions journey", href: "/madrasah/admissions" }}
        tone="night"
      />
    </>
  );
}
