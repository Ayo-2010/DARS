import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { school } from "@/data/school";

export const metadata: Metadata = {
  title: "Classes",
  description:
    "Early Years, Primary and Middle Years at the DARS Morning School. Explore the focus and experience of each stage, with placement confirmed through admissions.",
};

const stageImages = [
  {
    src: "/images/school-early-years.webp",
    alt: "Books and alphabet blocks arranged for early learning.",
  },
  {
    src: "/images/school-learning.webp",
    alt: "Children writing at their desks.",
  },
  {
    src: "/images/library.webp",
    alt: "A library with shelves of books.",
  },
];

export default function ClassesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Morning School", href: "/school" },
          { label: "Classes" },
        ]}
        eyebrow="Class stages"
        title={
          <>
            The right stage.
            <em>The right next step.</em>
          </>
        }
        lede="The school is organised into Early Years, Primary and Middle Years. Each stage has its own focus, teaching rhythm and expectations — while sharing the same commitment to care and high standards."
        image={{
          src: "/images/school-early-years.webp",
          alt: "Books and alphabet blocks for early learning.",
          caption: "Every stage begins with the child in front of us.",
        }}
        mediaShape="rect"
        actions={
          <>
            <WhatsAppButton
              division="school"
              topic="class placement"
              label="Ask about placement"
            />
            <Link href="/school/admissions" className="btn btn--outline">
              <span>Admissions</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={["Early Years", "Primary", "Middle Years"]}
      />
      <DivisionNav division="school" />

      <section className="section section--tight">
        <div className="container">
          <div className="note-panel">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>
              Class placement is confirmed through the school&apos;s admissions
              process, with attention to age, readiness and availability. Age
              ranges and current class availability are shared by the admissions
              office rather than assumed from a generic chart.
            </p>
          </div>
        </div>
      </section>

      {school.stages.map((stage, index) => (
        <section
          className={`section class-stage${index % 2 === 1 ? " class-stage--alt" : ""}`}
          key={stage.id}
        >
          <div
            className={`container split${index % 2 === 1 ? " split--reverse" : ""}`}
          >
            <Reveal className="split__copy">
              <p className="eyebrow">
                0{index + 1} · {stage.kicker}
              </p>
              <h2>
                {stage.name}
                <em>{stage.kicker}.</em>
              </h2>
              <p>{stage.summary}</p>
              <ul className="detail-list">
                {stage.focus.map((item) => (
                  <li key={item}>
                    <span aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
              <p className="stage-experience">{stage.experience}</p>
              <div className="actions-row">
                <WhatsAppButton
                  division="school"
                  topic={`${stage.name} placement`}
                  variant="outline"
                  size="sm"
                  label={`Ask about ${stage.name}`}
                />
                <Link href="/school/academics" className="text-link">
                  Academics
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>

            <Reveal className="split__art" delay={100}>
              <div className="split__image">
                <Image
                  src={stageImages[index].src}
                  alt={stageImages[index].alt}
                  fill
                  sizes="(max-width: 1020px) 100vw, 46vw"
                />
              </div>
              <p className="split__caption">
                {stage.name} · Learning with purpose, at the right pace
              </p>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section">
        <div className="container split split--wide-left">
          <Reveal className="split__copy">
            <p className="eyebrow">Transition</p>
            <h2>
              Moving up
              <em>with confidence.</em>
            </h2>
            <p>
              Children move through the school with clear expectations and a
              shared understanding of what comes next. Teachers plan transition
              carefully so that a new stage feels like a step forward, not a
              sudden change.
            </p>
            <p>
              Parents are kept informed through the school&apos;s reporting and
              communication arrangements. If you have a question about your
              child&apos;s placement or readiness for a stage, speak with the
              school office.
            </p>
          </Reveal>
          <Reveal className="aside-card" delay={100}>
            <div className="aside-card__head">
              <p className="eyebrow">At a glance</p>
              <h3>Each stage has</h3>
            </div>
            <ul>
              <li>
                <span>A clear learning focus</span>
                <span>Sequenced curriculum</span>
              </li>
              <li>
                <span>A consistent adult</span>
                <span>Known and supported</span>
              </li>
              <li>
                <span>Regular feedback</span>
                <span>Progress shared</span>
              </li>
              <li>
                <span>A transition plan</span>
                <span>Prepared for the next stage</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Placement enquiries"
        title="Tell us about your child."
        lede="Share your child's age, current class and any previous schooling. The admissions office can advise on the appropriate stage and current availability."
        division="school"
        kind="admissions"
        primaryLabel="Enquire about placement"
        secondary={{ label: "How school admissions works", href: "/school/admissions" }}
      />
    </>
  );
}
