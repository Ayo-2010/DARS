import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Info, Moon, Users } from "lucide-react";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { ProgrammeCard } from "@/components/sections/ProgrammeCard";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { madrasah } from "@/data/madrasah";

export const metadata: Metadata = {
  title: "Programmes",
  description:
    "The published programme framework for the DARS Evening Madrasah: Qur'an studies, Hifz, Tajweed, Arabic and Islamic studies, with placement by readiness.",
};

const lessonShape = [
  {
    icon: BookOpen,
    title: "Reading & revision",
    body: "Each session begins with what the child already knows: reading, recitation and the revision that keeps it secure.",
  },
  {
    icon: Users,
    title: "Small-group teaching",
    body: "Groups are kept small enough for individual listening, correction and the practice each child actually needs.",
  },
  {
    icon: Moon,
    title: "Practice at home",
    body: "Short, consistent home practice is part of the programme. The madrasah explains the routine for each level at registration.",
  },
];

export default function MadrasahProgrammesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Evening Madrasah", href: "/madrasah" },
          { label: "Programmes" },
        ]}
        eyebrow="The programme framework"
        title={
          <>
            Knowledge,
            <em>taught in sequence.</em>
          </>
        }
        lede="Qur'an studies, Hifz, Tajweed, Arabic and Islamic studies are taught as connected parts of one madrasah education. Each programme has its own focus, level and pace."
        image={{
          src: "/images/madrasah-book.webp",
          alt: "A decorated Qur'an resting on a dark surface.",
          caption: "A framework for learning, confirmed at placement.",
        }}
        variant="sand"
        actions={
          <>
            <WhatsAppButton
              division="madrasah"
              label="Ask about programmes"
              variant="primary"
            />
            <Link href="/madrasah/admissions" className="btn btn--outline">
              <span>Admissions</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={["Qur'an · Hifz · Tajweed", "Arabic", "Islamic studies"]}
      />
      <DivisionNav division="madrasah" />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Programmes"
            title={
              <>
                Five routes,
                <em>one foundation.</em>
              </>
            }
            lede={madrasah.programmeNote}
          />

          <div className="programme-grid">
            {madrasah.programmes.map((programme, index) => (
              <Reveal key={programme.slug} delay={(index % 3) * 60}>
                <ProgrammeCard programme={programme} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <SectionHeading
            eyebrow="Levels"
            title={
              <>
                Beginning, building,
                <em>deepening.</em>
              </>
            }
            lede="The framework is organised into three broad levels. A child may study different programmes at different levels, depending on their reading and understanding."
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
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="note-panel section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>
              Placement is confirmed after a readiness conversation and, for
              Qur'an programmes, listening to your child read. The madrasah does
              not place children by age alone.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="How learning works"
            title={
              <>
                Careful teaching,
                <em>regular practice.</em>
              </>
            }
            lede="Every programme is built on the same habits: attentive teaching, individual correction and steady revision."
          />

          <div className="feature-grid">
            {lessonShape.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 70}>
                  <article className="feature-card">
                    <span className="feature-card__icon">
                      <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="feature-card__number">0{index + 1}</span>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="section-cta">
            <div className="section-cta__copy">
              <h3>See how the evening is organised</h3>
              <p>
                Session times follow the seasonal prayer timetable and each
                group&apos;s allocation.
              </p>
            </div>
            <Link href="/madrasah/schedule" className="btn btn--outline">
              <span>Madrasah schedule</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Programme enquiries"
        title="Not sure which programme fits?"
        lede="Tell the madrasah office your child's age, current Qur'an reading and what you would like them to learn. The office can explain the options and the placement step."
        division="madrasah"
        primaryLabel="Ask about a programme"
        secondary={{ label: "Madrasah admissions", href: "/madrasah/admissions" }}
      />
    </>
  );
}
