import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, Info, Sun } from "lucide-react";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { school } from "@/data/school";

export const metadata: Metadata = {
  title: "Calendar & Term Dates",
  description:
    "The academic year at the DARS Morning School: three terms, the weekly rhythm and how official term dates, holidays and events are published by the school office.",
};

export default function SchoolCalendarPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Morning School", href: "/school" },
          { label: "Calendar" },
        ]}
        eyebrow="The academic year"
        title={
          <>
            A year with
            <em>a clear rhythm.</em>
          </>
        }
        lede={school.calendar.intro}
        image={{
          src: "/images/school-empty-class.webp",
          alt: "An orderly classroom prepared for the day.",
          caption: "Term dates are issued before each academic year.",
        }}
        mediaShape="rect"
        actions={
          <>
            <WhatsAppButton
              division="school"
              topic="current term dates and school calendar"
              label="Ask for current term dates"
            />
            <Link href="/school/admissions" className="btn btn--outline">
              <span>Admissions</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={["Three terms", "Weekly rhythm", "Official dates from the office"]}
      />
      <DivisionNav division="school" />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The three terms"
            title={
              <>
                A structured year,
                <em>with room to consolidate.</em>
              </>
            }
            lede="The year is organised into three terms. Each has its own teaching focus, while assessment and reporting run throughout."
          />

          <div className="stage-grid">
            {school.calendar.terms.map((term, index) => (
              <Reveal key={term.name} delay={index * 80}>
                <article className="stage-card">
                  <div className="stage-card__top">
                    <span className="stage-card__number">0{index + 1}</span>
                    <span>Term</span>
                  </div>
                  <h3>{term.name}</h3>
                  <p className="stage-card__summary">{term.detail}</p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="note-panel section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>{school.calendar.note}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container split split--wide-left">
          <Reveal className="split__copy">
            <p className="eyebrow">The school week</p>
            <h2>
              Five days of learning,
              <em>anchored by routine.</em>
            </h2>
            <p>
              The weekly rhythm gives the clearest thinking time to the subjects
              that need it, while making space for prayer, movement and
              community.
            </p>

            <div className="list-rows">
              {school.calendar.week.map((day, index) => (
                <div className="list-row" key={day.label}>
                  <span className="list-row__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{day.label}</h3>
                    <p>{day.detail}</p>
                  </div>
                  <span className="list-row__meta">Weekly</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal className="aside-card" delay={100}>
            <div className="aside-card__head">
              <p className="eyebrow">How dates are published</p>
              <h3>Official, not estimated</h3>
            </div>
            <p className="aside-card__text">
              The school does not publish provisional term dates as if they were
              confirmed. The official calendar is issued by the school office
              before each academic year.
            </p>
            <ul>
              <li>
                <span>Term dates</span>
                <span>Issued annually</span>
              </li>
              <li>
                <span>Holidays</span>
                <span>In the official calendar</span>
              </li>
              <li>
                <span>Events</span>
                <span>Shared with families</span>
              </li>
              <li>
                <span>Changes</span>
                <span>Confirmed by the office</span>
              </li>
            </ul>
            <WhatsAppButton
              division="school"
              topic="the current school calendar"
              variant="outline"
              size="sm"
              label="Request the calendar"
            />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Planning ahead"
            title={
              <>
                Dates families
                <em>ask about.</em>
              </>
            }
            lede="A few practical points about how the calendar works. The school office confirms the dates that apply to your child."
          />

          <div className="feature-grid">
            {[
              {
                icon: CalendarDays,
                title: "Term start & end",
                body: "Opening and closing dates are published in the official term calendar before the year begins.",
              },
              {
                icon: Sun,
                title: "Holidays & breaks",
                body: "Holiday dates are included in the official calendar. The school confirms any change directly with families.",
              },
              {
                icon: Info,
                title: "Events & consultations",
                body: "Enrichment days, assemblies and parent consultations are shared through the school's usual channels.",
              },
            ].map((item, index) => {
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
              <h3>See the spaces where the year happens</h3>
              <p>Classrooms, library, science, arts, prayer and outdoor play.</p>
            </div>
            <Link href="/school/facilities" className="btn btn--outline">
              <span>School facilities</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Calendar enquiries"
        title="Ask the school office for the current calendar."
        lede="If you need confirmed term dates, holiday arrangements or the date of a particular event, the administration can share the official position directly."
        division="school"
        topic="the current school calendar"
        primaryLabel="Ask about term dates"
        secondary={{ label: "School admissions", href: "/school/admissions" }}
      />
    </>
  );
}
