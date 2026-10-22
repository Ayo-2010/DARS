import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check, Info } from "lucide-react";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { CrossLink } from "@/components/sections/CrossLink";
import { CtaBand } from "@/components/sections/CtaBand";
import { LearningAreaIcon } from "@/components/ui/EntityIcon";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { school } from "@/data/school";

export const metadata: Metadata = {
  title: "Morning School",
  description:
    "The Morning School at DARS: a structured academic education for children, with clear teaching, broad subject learning and a calm, purposeful school day.",
};

const quickLinks = [
  {
    label: "Academic programme",
    description: "Subjects, curriculum and teaching approach",
    href: "/school/academics",
    image: "/images/school-learning.webp",
    alt: "Children writing at their desks.",
  },
  {
    label: "Teachers",
    description: "The school faculty and how it is organised",
    href: "/school/teachers",
    image: "/images/school-classroom-2.webp",
    alt: "A classroom with children and a teacher.",
  },
  {
    label: "Admissions",
    description: "The separate school admissions journey",
    href: "/school/admissions",
    image: "/images/school-early-years.webp",
    alt: "Books and alphabet blocks for early learning.",
  },
  {
    label: "Calendar & facilities",
    description: "Terms, rhythm and spaces for learning",
    href: "/school/calendar",
    image: "/images/school-empty-class.webp",
    alt: "An orderly classroom prepared for the day.",
  },
];

export default function SchoolPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Morning School" }]}
        eyebrow="Formal academic education"
        title={
          <>
            The Morning
            <em>School.</em>
          </>
        }
        lede={school.intro}
        image={{
          src: "/images/school-classroom.webp",
          alt: "A teacher working with children in a bright classroom.",
          caption: "A morning shaped by teaching, attention and purpose.",
        }}
        mediaShape="rect"
        actions={
          <>
            <WhatsAppButton division="school" label="Enquire about the school" />
            <Link href="/school/admissions" className="btn btn--outline">
              <span>Admissions</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={["Academic programme", "Morning division", "Separate admissions"]}
      />
      <DivisionNav division="school" />

      <section className="section">
        <div className="container split">
          <Reveal className="split__copy">
            <p className="eyebrow">Our approach</p>
            <h2>
              An education with
              <em>foundations and horizons.</em>
            </h2>
            {school.philosophy.body.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
            <div className="actions-row">
              <Link href="/school/academics" className="text-link">
                The academic programme
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link href="/school/classes" className="text-link">
                Class stages
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal className="split__art" delay={100}>
            <div className="split__image split__image--rect">
              <Image
                src="/images/school-empty-class.webp"
                alt="An ordered classroom with desks and natural light."
                fill
                sizes="(max-width: 1020px) 100vw, 46vw"
              />
            </div>
            <p className="split__caption">
              Prepared for the day · A calm environment for sustained attention
            </p>
          </Reveal>
        </div>

        <div className="container">
          <div className="feature-grid approach-grid">
            {school.philosophy.points.map((point, index) => (
              <Reveal key={point.title} delay={index * 70}>
                <article className="feature-card">
                  <span className="feature-card__icon">
                    <Check size={17} strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <span className="feature-card__number">
                    0{index + 1}
                  </span>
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
            eyebrow="Learning areas"
            title={
              <>
                A broad curriculum,
                <em>carefully sequenced.</em>
              </>
            }
            lede="These are the academic learning areas that shape the school programme. The subject set for each stage is confirmed by the school office."
          />

          <div className="learning-grid">
            {school.learningAreas.map((area, index) => (
              <Reveal key={area.id} delay={(index % 3) * 70}>
                <article className="learning-card">
                  <div className="learning-card__top">
                    <span className="learning-card__icon">
                      <LearningAreaIcon name={area.icon} size={20} />
                    </span>
                    <span className="learning-card__index">
                      0{index + 1}
                    </span>
                  </div>
                  <h3>{area.title}</h3>
                  <p>{area.detail}</p>
                  <ul className="pill-list">
                    {area.topics.map((topic) => (
                      <li className="pill" key={topic}>
                        {topic}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="note-panel section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>
              Class-by-class subject provision, curriculum resources and
              assessment arrangements are confirmed by the school office. The
              administration can share the current curriculum overview for your
              child&apos;s stage.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Class stages"
            title={
              <>
                The right next step,
                <em>at the right time.</em>
              </>
            }
            lede="The school is organised by stage. Placement is confirmed after the admissions process, with attention to age, readiness and availability."
          />

          <div className="stage-grid">
            {school.stages.map((stage, index) => (
              <Reveal key={stage.id} delay={index * 80}>
                <article className="stage-card">
                  <div className="stage-card__top">
                    <span className="stage-card__number">0{index + 1}</span>
                    <span>{stage.kicker}</span>
                  </div>
                  <h3>{stage.name}</h3>
                  <p className="stage-card__summary">{stage.summary}</p>
                  <ul className="stage-card__focus">
                    {stage.focus.map((item) => (
                      <li key={item}>
                        <span aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <p className="stage-card__experience">{stage.experience}</p>
                  <WhatsAppButton
                    division="school"
                    topic={`${stage.name} placement`}
                    variant="ghost"
                    size="sm"
                    arrow={false}
                    label={`Ask about ${stage.name}`}
                  />
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="note-panel section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>
              Age ranges, class sizes and current availability are confirmed by
              the admissions office. The school does not publish placement
              criteria that have not been verified for the current year.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <SectionHeading
            eyebrow="The school day"
            title={
              <>
                A rhythm
                <em>made for learning.</em>
              </>
            }
            lede="A typical shape to the day. Exact timings are published in the current school timetable and confirmed by the school office."
          />

          <div className="dayline">
            {school.dayRhythm.map((item, index) => (
              <Reveal key={item.label} delay={index * 70} className="dayline__item">
                <span className="dayline__dot" aria-hidden="true" />
                <span className="dayline__label">{item.label}</span>
                <h3>{item.title}</h3>
                <p>{item.detail}</p>
              </Reveal>
            ))}
          </div>

          <div className="section-cta">
            <div className="section-cta__copy">
              <h3>See the full term calendar</h3>
              <p>
                Term dates, holidays and the weekly rhythm are issued by the
                school office.
              </p>
            </div>
            <Link href="/school/calendar" className="btn btn--outline">
              <span>Calendar &amp; term dates</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Continue exploring"
            title={
              <>
                The school,
                <em>in more detail.</em>
              </>
            }
            lede="Each part of the division has its own page — from the academic programme and faculty to the admissions journey and campus."
          />

          <div className="link-cards">
            {quickLinks.map((link, index) => (
              <Reveal key={link.href} delay={index * 60}>
                <Link href={link.href} className="link-card">
                  <span className="link-card__image">
                    <Image
                      src={link.image}
                      alt={link.alt}
                      fill
                      sizes="(max-width: 720px) 100vw, 25vw"
                    />
                  </span>
                  <span className="link-card__body">
                    <span className="link-card__label">{link.label}</span>
                    <span className="link-card__description">{link.description}</span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CrossLink
        title="A different rhythm, in the evening."
        description="The Evening Madrasah offers Qur'an studies, Hifz, Tajweed, Arabic and Islamic studies — with its own teachers, timetable and admissions journey."
        href="/madrasah"
        label="Explore the Evening Madrasah"
      />

      <CtaBand
        eyebrow="School admissions"
        title="Begin with a conversation about your child."
        lede="Tell us your child's age and the stage you are considering. The administration will explain the school's current availability, visit arrangements and next steps."
        division="school"
        kind="admissions"
        primaryLabel="Ask about school admissions"
        secondary={{ label: "The full admissions journey", href: "/school/admissions" }}
      />
    </>
  );
}
