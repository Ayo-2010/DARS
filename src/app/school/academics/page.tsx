import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { LearningAreaIcon } from "@/components/ui/EntityIcon";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { school } from "@/data/school";

export const metadata: Metadata = {
  title: "Academics",
  description:
    "The academic programme at the DARS Morning School: a broad, carefully sequenced curriculum in language, mathematics, science, humanities, creativity and wellbeing.",
};

const principles = [
  {
    title: "Coherence",
    description:
      "Subjects are connected, and knowledge is sequenced so that new learning has somewhere to land.",
  },
  {
    title: "Depth before speed",
    description:
      "Children are given time to understand, practise and explain — rather than simply cover content.",
  },
  {
    title: "Breadth",
    description:
      "Academic foundations sit alongside science, humanities, creativity, movement and character.",
  },
  {
    title: "Feedback",
    description:
      "Clear, regular feedback helps children know what is strong, what needs work and what to do next.",
  },
];

export default function AcademicsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Morning School", href: "/school" },
          { label: "Academics" },
        ]}
        eyebrow="Curriculum & teaching"
        title={
          <>
            Learning with
            <em>purpose.</em>
          </>
        }
        lede="A broad academic curriculum built on secure foundations: confident language, mathematical reasoning, scientific curiosity, an understanding of people and place, and the courage to create."
        image={{
          src: "/images/school-learning.webp",
          alt: "Children writing at their desks in a classroom.",
          caption: "Knowledge, practised until it becomes confidence.",
        }}
        mediaShape="rect"
        actions={
          <>
            <Link href="/school/admissions" className="btn btn--primary">
              <span>Admissions</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
            <Link href="/school/classes" className="btn btn--outline">
              <span>Class stages</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={["Language & literacy", "Mathematics & science", "Humanities, arts & wellbeing"]}
      />
      <DivisionNav division="school" />

      <section className="section">
        <div className="container split split--wide-left">
          <Reveal className="split__copy">
            <p className="eyebrow">The curriculum</p>
            <h2>
              Foundations first.
              <em>Then the wider world.</em>
            </h2>
            <p>{school.philosophy.body[0]}</p>
            <p>{school.philosophy.body[1]}</p>
            <p>
              The curriculum is planned as a whole. Literacy and numeracy are
              given the time they need, while science, humanities, creativity
              and movement ensure that school is more than preparation for the
              next test.
            </p>
          </Reveal>
          <Reveal className="split__art" delay={100}>
            <div className="split__image split__image--rect">
              <Image
                src="/images/math.webp"
                alt="Handwritten mathematical equations on a page."
                fill
                sizes="(max-width: 1020px) 100vw, 46vw"
              />
            </div>
            <p className="split__caption">
              Reasoning made visible · Learning to explain, not only answer
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <SectionHeading
            eyebrow="Learning areas"
            title={
              <>
                What the school
                <em>teaches.</em>
              </>
            }
            lede="The curriculum is organised into learning areas, each with its own knowledge, skills and habits of thought."
          />

          <div className="subject-list">
            {school.learningAreas.map((area, index) => (
              <Reveal key={area.id}>
                <article className="subject-item">
                  <div className="subject-item__aside">
                    <div className="subject-item__meta">
                      <span className="learning-card__icon">
                        <LearningAreaIcon name={area.icon} size={20} />
                      </span>
                      <span className="subject-item__number">0{index + 1}</span>
                    </div>
                    <h3>{area.title}</h3>
                    <p>{area.summary}</p>
                  </div>
                  <div className="subject-item__body">
                    <p>{area.detail}</p>
                    <ul className="pill-list">
                      {area.topics.map((topic) => (
                        <li className="pill" key={topic}>
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="note-panel section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>
              The subject set, curriculum resources and assessment arrangements
              for each stage are confirmed by the school office. Ask the
              administration for the current curriculum overview for your
              child&apos;s class.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Teaching approach"
            title={
              <>
                Clear teaching.
                <em>Independent thinking.</em>
              </>
            }
            lede="Children learn best when explanation is clear, practice is purposeful and expectations are consistent."
          />

          <div className="feature-grid">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 60}>
                <article className="feature-card">
                  <span className="feature-card__number">0{index + 1}</span>
                  <h3>{principle.title}</h3>
                  <p>{principle.description}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="split approach-detail">
            <Reveal className="split__copy">
              <h2>
                Assessment that
                <em>moves learning forward.</em>
              </h2>
              <p>
                Assessment is part of teaching, not a separate event. Teachers
                use questioning, short checks and extended work to see what has
                been understood, then adapt the next lesson.
              </p>
              <p>
                Families receive progress information through the school&apos;s
                reporting arrangements. Where a child needs additional challenge
                or support, the school discusses this with parents and agrees
                the next step.
              </p>
            </Reveal>
            <Reveal className="aside-card" delay={100}>
              <div className="aside-card__head">
                <p className="eyebrow">In practice</p>
                <h3>A balanced lesson</h3>
              </div>
              <ul>
                <li>
                  <span>Explanation</span>
                  <span>Clear, subject-rich teaching</span>
                </li>
                <li>
                  <span>Guided practice</span>
                  <span>Thinking made visible</span>
                </li>
                <li>
                  <span>Independent work</span>
                  <span>Applying knowledge</span>
                </li>
                <li>
                  <span>Feedback</span>
                  <span>Correction and next steps</span>
                </li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Curriculum enquiries"
        title="Ask about the programme for your child's class."
        lede="The school office can share the current curriculum overview, subject provision and assessment arrangements for the stage you are considering."
        division="school"
        primaryLabel="Ask the school office"
        secondary={{ label: "See class stages", href: "/school/classes" }}
      />
    </>
  );
}
