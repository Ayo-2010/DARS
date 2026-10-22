import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Info, MapPin } from "lucide-react";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { school } from "@/data/school";

export const metadata: Metadata = {
  title: "Facilities",
  description:
    "The learning spaces at the DARS Morning School: focused classrooms, a library and reading room, science, arts, prayer space and outdoor play, shared across one campus.",
};

export default function SchoolFacilitiesPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Morning School", href: "/school" },
          { label: "Facilities" },
        ]}
        eyebrow="Spaces for learning"
        title={
          <>
            Rooms that
            <em>hold the work.</em>
          </>
        }
        lede="A calm environment is part of good teaching. The school's spaces are organised to support concentration, practical work, reading, prayer and movement."
        image={{
          src: "/images/library.webp",
          alt: "A warm library with shelves of books.",
          caption: "Space to read, think and return to an idea.",
        }}
        mediaShape="rect"
        actions={
          <>
            <WhatsAppButton
              division="school"
              kind="visit"
              label="Arrange a campus visit"
            />
            <Link href="/school/admissions" className="btn btn--outline">
              <span>Admissions</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={["One shared campus", "Classrooms & library", "Science, arts & prayer"]}
      />
      <DivisionNav division="school" />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="The campus"
            title={
              <>
                Prepared for
                <em>the day's learning.</em>
              </>
            }
            lede="Each space has a clear purpose. Facilities are shared across the institution, with the morning school and evening madrasah using them at different times."
          />

          <div className="facility-grid">
            {school.facilities.map((facility, index) => (
              <Reveal key={facility.name} delay={(index % 3) * 70}>
                <article className="facility-card">
                  <div className="facility-card__media">
                    <Image
                      src={facility.image}
                      alt={facility.imageAlt}
                      fill
                      sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
                    />
                    <span className="facility-card__index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="facility-card__body">
                    <h3>{facility.name}</h3>
                    <p>{facility.summary}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="note-panel section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>{school.facilitiesNote}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container split">
          <Reveal className="split__copy">
            <p className="eyebrow">Seeing the campus</p>
            <h2>
              The best way to understand a school
              <em>is to stand in it.</em>
            </h2>
            <p>
              Campus visits are arranged in advance with the administration. A
              visit is an opportunity to see the learning spaces, ask practical
              questions and understand how the school day is organised.
            </p>
            <p>
              The same campus serves the Evening Madrasah, with its own timetable
              and arrangements. If you are considering both divisions, mention
              this when you enquire so the team can advise you.
            </p>
            <div className="actions-row">
              <WhatsAppButton
                division="school"
                kind="visit"
                variant="outline"
                size="sm"
                label="Arrange a school visit"
              />
              <Link href="/school/calendar" className="text-link">
                Calendar &amp; term dates
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal className="split__art" delay={100}>
            <div className="split__image split__image--rect">
              <Image
                src="/images/school-community.webp"
                alt="Children sitting together in a school courtyard."
                fill
                sizes="(max-width: 1020px) 100vw, 46vw"
              />
            </div>
            <p className="split__caption">
              <MapPin size={12} strokeWidth={1.6} aria-hidden="true" />
              One campus · Shared by both divisions
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Visit enquiries"
        title="Arrange a visit to the campus."
        lede="Tell the administration which division you would like to visit, your child's age and what you would like to see. The team will suggest the next available step."
        division="school"
        kind="visit"
        primaryLabel="Arrange a visit"
        secondary={{ label: "School admissions", href: "/school/admissions" }}
      />
    </>
  );
}
