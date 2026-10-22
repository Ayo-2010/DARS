import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, CalendarClock, Info, Moon, Sun } from "lucide-react";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { madrasah } from "@/data/madrasah";

export const metadata: Metadata = {
  title: "Schedule",
  description:
    "The evening rhythm at the DARS Madrasah: Qur'an reading and revision, Tajweed, Arabic, Islamic studies and Hifz, organised around prayer times and confirmed by the madrasah office.",
};

const notes = [
  {
    icon: Moon,
    title: "Prayer-led timing",
    body: "The evening begins around Asr and continues after Maghrib. Exact session times move with the seasonal prayer timetable.",
  },
  {
    icon: CalendarClock,
    title: "Allocation by group",
    body: "Each child is allocated to a group and level. Their session pattern is confirmed at placement and may differ from another child's.",
  },
  {
    icon: Sun,
    title: "Terms & holidays",
    body: "The madrasah follows the institution's academic year, with its own arrangements for breaks and seasonal changes.",
  },
];

export default function MadrasahSchedulePage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Evening Madrasah", href: "/madrasah" },
          { label: "Schedule" },
        ]}
        eyebrow="The evening rhythm"
        title={
          <>
            An evening shaped
            <em>by prayer and practice.</em>
          </>
        }
        lede={madrasah.schedule.intro}
        image={{
          src: "/images/madrasah-quran-sand.webp",
          alt: "A gold-covered Qur'an resting in soft light.",
          caption: "Times follow the prayer timetable, not the clock alone.",
        }}
        variant="dark"
        mediaShape="arch"
        actions={
          <>
            <WhatsAppButton
              division="madrasah"
              topic="current session times and timetable"
              label="Ask for current times"
              variant="gold"
            />
            <Link href="/madrasah/admissions" className="btn btn--outline-light">
              <span>Admissions</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={["Qur'an circle", "Guided study", "Hifz & close"]}
      />
      <DivisionNav division="madrasah" />

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Session framework"
            title={
              <>
                What happens
                <em>across the evening.</em>
              </>
            }
            lede="The table below shows the published session framework. It is not a fixed clock timetable: session times and group allocation are confirmed by the madrasah office."
          />

          <Reveal>
            <div
              className="schedule-table"
              role="region"
              aria-label="Evening Madrasah session framework table"
              tabIndex={0}
            >
              <table>
                <caption className="sr-only">
                  Evening Madrasah session framework
                </caption>
                <thead>
                  <tr>
                    <th scope="col">Session</th>
                    <th scope="col">Focus</th>
                    <th scope="col">Levels</th>
                  </tr>
                </thead>
                <tbody>
                  {madrasah.schedule.rows.map((row) => (
                    <tr key={row.session}>
                      <th scope="row">{row.session}</th>
                      <td>{row.focus}</td>
                      <td>
                        <span className="pill">{row.levels}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal className="note-panel section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>{madrasah.schedule.note}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--night">
        <div className="container">
          <SectionHeading
            tone="light"
            eyebrow="The shape of the evening"
            title={
              <>
                Arrival, study,
                <em>and a calm close.</em>
              </>
            }
            lede="A typical sequence. The exact pattern depends on your child's programme, level and group allocation."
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
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Practical notes"
            title={
              <>
                What families
                <em>should know.</em>
              </>
            }
            lede="A few principles that shape the evening. The madrasah office confirms the details that apply to your child."
          />

          <div className="feature-grid">
            {notes.map((note, index) => {
              const Icon = note.icon;
              return (
                <Reveal key={note.title} delay={index * 70}>
                  <article className="feature-card">
                    <span className="feature-card__icon">
                      <Icon size={18} strokeWidth={1.5} aria-hidden="true" />
                    </span>
                    <span className="feature-card__number">0{index + 1}</span>
                    <h3>{note.title}</h3>
                    <p>{note.body}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="split schedule-detail">
            <Reveal className="split__copy">
              <h2>
                Home practice is
                <em>part of the timetable.</em>
              </h2>
              <p>
                Progress in Qur&apos;an and Arabic depends on short, regular
                practice between sessions. The madrasah sets practice that is
                realistic for the child&apos;s level and explains the routine to
                families at registration.
              </p>
              <p>
                If your child is unwell or unable to attend, let the madrasah
                office know. Sustained absence affects placement and progress,
                and the office can advise on the best way forward.
              </p>
              <div className="actions-row">
                <WhatsAppButton
                  division="madrasah"
                  topic="attendance and home practice expectations"
                  variant="outline"
                  size="sm"
                  label="Ask about attendance"
                />
                <Link href="/madrasah/programmes" className="text-link">
                  The programmes
                  <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
            <Reveal className="aside-card" delay={100}>
              <div className="aside-card__head">
                <p className="eyebrow">Before the first session</p>
                <h3>What to confirm</h3>
              </div>
              <ul>
                <li>
                  <span>Programme</span>
                  <span>Confirmed at placement</span>
                </li>
                <li>
                  <span>Level</span>
                  <span>After a readiness conversation</span>
                </li>
                <li>
                  <span>Session pattern</span>
                  <span>Confirmed by the office</span>
                </li>
                <li>
                  <span>Start date</span>
                  <span>Subject to availability</span>
                </li>
              </ul>
              <p className="aside-card__text">
                The madrasah does not publish fixed times that have not been
                verified for the current term.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Schedule enquiries"
        title="Ask for the current timetable for your child's group."
        lede="Session times follow the prayer timetable and each group's allocation. The madrasah office can confirm the current pattern and what your child should bring."
        division="madrasah"
        topic="current session times for my child's group"
        primaryLabel="Ask the madrasah office"
        secondary={{ label: "Madrasah admissions", href: "/madrasah/admissions" }}
        tone="night"
      />
    </>
  );
}
