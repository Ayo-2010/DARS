import Link from "next/link";
import { ArrowUpRight, Info, Sparkles } from "lucide-react";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProgrammeIcon } from "@/components/ui/EntityIcon";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { getProgramme, madrasah, type MadrasahProgramme } from "@/data/madrasah";

const titleEm: Record<MadrasahProgramme["slug"], string> = {
  quran: "with adab.",
  hifz: "a plan and a habit.",
  tajweed: "in every letter.",
  arabic: "opened with care.",
  "islamic-studies": "knowledge into character.",
};

type ProgrammeDetailProps = {
  slug: MadrasahProgramme["slug"];
};

export function ProgrammeDetail({ slug }: ProgrammeDetailProps) {
  const programme = getProgramme(slug);

  if (!programme) {
    return null;
  }

  const others = madrasah.programmes.filter((item) => item.slug !== programme.slug);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Evening Madrasah", href: "/madrasah" },
          { label: "Programmes", href: "/madrasah/programmes" },
          { label: programme.name },
        ]}
        eyebrow={programme.tagline}
        title={
          <>
            {programme.name}
            <em>{titleEm[programme.slug]}</em>
          </>
        }
        lede={programme.summary}
        image={{
          src: programme.image,
          alt: programme.imageAlt,
          caption: programme.tagline,
        }}
        variant="sand"
        actions={
          <>
            <WhatsAppButton
              division="madrasah"
              topic={programme.whatsappTopic}
              label={`Enquire about ${programme.name}`}
            />
            <Link href="/madrasah/admissions" className="btn btn--outline">
              <span>How to join</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={[
          "Evening programme",
          `${programme.focus.length} areas of focus`,
          "Placement by readiness",
        ]}
      />
      <DivisionNav division="madrasah" />

      <section className="section">
        <div className="container split split--wide-left">
          <Reveal className="split__copy">
            <p className="eyebrow">
              <ProgrammeIcon name={programme.icon} size={14} />
              About the programme
            </p>
            <h2>
              What this
              <em>programme builds.</em>
            </h2>
            <p>{programme.description}</p>
            <p>
              The madrasah teaches this programme as part of a connected
              framework. Children may study it alongside Qur&apos;an reading,
              Arabic or Islamic studies, with placement confirmed for each
              programme separately.
            </p>

            <div className="programme-arabic" lang="ar" dir="rtl">
              {programme.arabic}
            </div>

            <ul className="requirement-list">
              {programme.focus.map((item) => (
                <li key={item}>
                  <span aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            {programme.availabilityNote ? (
              <div className="note-panel">
                <Info size={17} strokeWidth={1.6} aria-hidden="true" />
                <p>{programme.availabilityNote}</p>
              </div>
            ) : null}
          </Reveal>

          <Reveal className="aside-card" delay={100}>
            <div className="aside-card__head">
              <p className="eyebrow">At a glance</p>
              <h3>{programme.name}</h3>
            </div>
            <ul>
              <li>
                <span>Division</span>
                <span>Evening Madrasah</span>
              </li>
              <li>
                <span>Levels</span>
                <span>Beginning to deepening</span>
              </li>
              <li>
                <span>Format</span>
                <span>Evening classes</span>
              </li>
              <li>
                <span>Placement</span>
                <span>Readiness conversation</span>
              </li>
              <li>
                <span>Sessions</span>
                <span>Confirmed by the office</span>
              </li>
            </ul>
            <p className="aside-card__text">{programme.format}</p>
            <WhatsAppButton
              division="madrasah"
              topic={`${programme.name} — session times and placement`}
              variant="outline"
              size="sm"
              label="Ask about this programme"
            />
          </Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <SectionHeading
            eyebrow="Suitability & progression"
            title={
              <>
                The right starting point,
                <em>and the next one.</em>
              </>
            }
            lede="The madrasah places each child where they can make secure progress, then reviews that placement as their reading and understanding develop."
          />

          <div className="info-stack info-stack--grid">
            <Reveal className="info-panel">
              <span className="info-panel__icon">
                <ProgrammeIcon name={programme.icon} size={19} />
              </span>
              <div>
                <p className="eyebrow">Suitable for</p>
                <p>{programme.suitableFor}</p>
              </div>
            </Reveal>
            <Reveal className="info-panel" delay={80}>
              <span className="info-panel__icon">
                <Sparkles size={19} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">Progression</p>
                <p>{programme.progression}</p>
              </div>
            </Reveal>
            <Reveal className="info-panel" delay={160}>
              <span className="info-panel__icon">
                <Info size={19} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">Format</p>
                <p>{programme.format}</p>
              </div>
            </Reveal>
          </div>

          <Reveal className="note-panel section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>
              Programme content is described here as the madrasah&apos;s
              published framework. Current intakes, group sizes, session times
              and level allocation are confirmed by the madrasah office.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Continue exploring"
            title={
              <>
                Other
                <em>programmes.</em>
              </>
            }
            lede="The madrasah's programmes are designed to work together, while each keeps its own focus and level."
          />

          <div className="list-rows">
            {others.map((item, index) => (
              <Reveal key={item.slug}>
                <Link href={`/madrasah/${item.slug}`} className="list-row">
                  <span className="list-row__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{item.name}</h3>
                    <p>{item.summary}</p>
                  </div>
                  <span className="list-row__meta">
                    Explore
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>

          <div className="section-cta">
            <div className="section-cta__copy">
              <h3>See the full programme framework</h3>
              <p>All five programmes, their levels and their place in the evening.</p>
            </div>
            <Link href="/madrasah/programmes" className="btn btn--outline">
              <span>All programmes</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow={`${programme.name} enquiries`}
        title="Ask about readiness, levels and current places."
        lede="The madrasah office can explain what the programme involves, how placement works and whether a place is currently available for your child."
        division="madrasah"
        topic={programme.whatsappTopic}
        primaryLabel={`Enquire about ${programme.name}`}
        secondary={{ label: "Madrasah admissions", href: "/madrasah/admissions" }}
      />
    </>
  );
}
