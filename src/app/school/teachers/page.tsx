import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { TeacherDirectory } from "@/components/faculty/TeacherDirectory";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { school } from "@/data/school";

export const metadata: Metadata = {
  title: "School Teachers",
  description:
    "The teacher directory for the DARS Morning School. Verified school faculty profiles, teaching roles and qualifications, kept separate from the madrasah directory.",
};

export default function SchoolTeachersPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Morning School", href: "/school" },
          { label: "Teachers" },
        ]}
        eyebrow="Faculty"
        title={
          <>
            Teachers who
            <em>know the child.</em>
          </>
        }
        lede="The school faculty directory is kept separate from the madrasah directory. Every profile is published only after the school has verified the teacher's name, role, qualifications and photograph."
        image={{
          src: "/images/school-classroom-2.webp",
          alt: "A teacher speaking with a class of children.",
          caption: "Teaching as attentive, daily work.",
        }}
        mediaShape="rect"
        actions={
          <Link href="/school/admissions" className="btn btn--primary">
            <span>Admissions</span>
            <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
          </Link>
        }
        meta={["Separate directory", "Verified profiles", "School faculty only"]}
      />
      <DivisionNav division="school" />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Faculty directory"
            title={
              <>
                The people
                <em>in the room.</em>
              </>
            }
            lede="A school is shaped by the adults who teach in it. This directory is ready for the school's verified profiles, with each teacher's subjects, class levels, qualifications and short biography."
          />

          <TeacherDirectory
            division="school"
            teachers={school.teachers}
            note={school.teacherNote}
            roles={school.facultyRoles}
          />
        </div>
      </section>

      <section className="section section--sand">
        <div className="container split split--wide-left">
          <Reveal className="split__copy">
            <p className="eyebrow">A shared standard</p>
            <h2>
              Teaching is a craft,
              <em>and a responsibility.</em>
            </h2>
            <p>
              Teachers are expected to know their subjects, plan carefully, use
              assessment to inform the next step and speak about children with
              respect. Professional learning and collaboration are part of the
              school&apos;s ordinary rhythm, not an occasional extra.
            </p>
            <p>
              The school and the madrasah maintain separate faculty directories.
              A teacher is shown in both only where the institution has
              explicitly confirmed a shared appointment.
            </p>
            <Link href="/school/academics" className="text-link">
              The academic programme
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
              consideration in how the school appoints staff, organises the day
              and responds to concerns.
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
        lede="If you would like to know who teaches a particular stage or subject, the school office can share the current position directly."
        division="school"
        primaryLabel="Ask the school office"
        secondary={{ label: "About the school", href: "/school" }}
      />
    </>
  );
}
