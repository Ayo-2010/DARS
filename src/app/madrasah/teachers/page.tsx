import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { TeacherDirectory } from "@/components/faculty/TeacherDirectory";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { madrasah } from "@/data/madrasah";

export const metadata: Metadata = {
  title: "Madrasah Teachers",
  description:
    "The teacher directory for the DARS Evening Madrasah. Verified Qur'an, Hifz, Arabic and Islamic studies faculty, kept separate from the school directory.",
};

export default function MadrasahTeachersPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Evening Madrasah", href: "/madrasah" },
          { label: "Teachers" },
        ]}
        eyebrow="Faculty"
        title={
          <>
            Teachers of
            <em>Qur'an and adab.</em>
          </>
        }
        lede="The madrasah faculty directory is kept separate from the school directory. Every profile is published only after the madrasah has verified the teacher's name, role, qualifications and photograph."
        image={{
          src: "/images/madrasah-quran-sand.webp",
          alt: "A gold-covered Qur'an resting in soft light.",
          caption: "Teaching that begins with listening.",
        }}
        variant="sand"
        actions={
          <Link href="/madrasah/admissions" className="btn btn--primary">
            <span>Admissions</span>
            <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
          </Link>
        }
        meta={["Separate directory", "Verified profiles", "Madrasah faculty only"]}
      />
      <DivisionNav division="madrasah" />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Faculty directory"
            title={
              <>
                The people
                <em>who listen.</em>
              </>
            }
            lede="Qur'an teaching depends on attentive listening and careful correction. This directory is ready for the madrasah's verified profiles, with each teacher's programmes, levels, qualifications and short biography."
          />

          <TeacherDirectory
            division="madrasah"
            teachers={madrasah.teachers}
            note={madrasah.teacherNote}
            roles={madrasah.facultyRoles}
          />
        </div>
      </section>

      <section className="section section--sand">
        <div className="container split split--wide-left">
          <Reveal className="split__copy">
            <p className="eyebrow">A shared standard</p>
            <h2>
              Knowledge,
              <em>carried with humility.</em>
            </h2>
            <p>
              Madrasah teachers are expected to know their subject, prepare
              carefully, listen closely and speak about children with respect.
              Correction is given clearly and kindly, and progress is shared
              honestly with families.
            </p>
            <p>
              The school and the madrasah maintain separate faculty directories.
              A teacher is shown in both only where the institution has
              explicitly confirmed a shared appointment.
            </p>
            <Link href="/madrasah/programmes" className="text-link">
              The programme framework
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal className="aside-card" delay={100}>
            <div className="aside-card__head">
              <p className="eyebrow">Safeguarding</p>
              <h3>Children first</h3>
            </div>
            <p className="aside-card__text">
              The wellbeing and protection of every child is the first
              consideration in how the madrasah appoints staff, organises the
              evening and responds to concerns.
            </p>
            <div className="aside-card__badge">
              <ShieldCheck size={18} strokeWidth={1.5} aria-hidden="true" />
              <span>Verified appointments and clear reporting lines</span>
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Faculty enquiries"
        title="Ask for the current faculty list."
        lede="If you would like to know who teaches a particular programme or level, the madrasah office can share the current position directly."
        division="madrasah"
        primaryLabel="Ask the madrasah office"
        secondary={{ label: "About the madrasah", href: "/madrasah" }}
        tone="night"
      />
    </>
  );
}
