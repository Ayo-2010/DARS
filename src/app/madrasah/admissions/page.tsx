import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, BookOpen, Clock, Info, Wallet } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { madrasahFaqs } from "@/data/faq";
import { madrasah } from "@/data/madrasah";

export const metadata: Metadata = {
  title: "Madrasah Admissions",
  description:
    "The separate admissions journey for the DARS Evening Madrasah: enquiry, conversation, readiness assessment, placement and registration. Fees and current availability are confirmed by the office.",
};

const topics = [
  "Qur'an studies",
  "Hifz",
  "Tajweed",
  "Arabic",
  "Islamic studies",
  "Level placement",
  "Fees & payments",
];

export default function MadrasahAdmissionsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Evening Madrasah", href: "/madrasah" },
          { label: "Admissions" },
        ]}
        eyebrow="Madrasah admissions"
        title={
          <>
            A separate journey
            <em>into the madrasah.</em>
          </>
        }
        lede={madrasah.admissions.intro}
        image={{
          src: "/images/madrasah-door.webp",
          alt: "Ornamented detail of an Islamic doorway.",
          caption: "Placement begins with a conversation, not a form.",
        }}
        variant="sand"
        actions={
          <>
            <WhatsAppButton
              division="madrasah"
              kind="admissions"
              label="Begin a madrasah enquiry"
            />
            <Link href="#enquiry" className="btn btn--outline">
              <span>Send an enquiry</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={["Separate from school admissions", "Evening madrasah", "Placement by readiness"]}
      />
      <DivisionNav division="madrasah" />

      <section className="section section--tight">
        <div className="container split split--wide-left">
          <Reveal className="split__copy">
            <p className="eyebrow">Before you apply</p>
            <h2>
              A friendly start,
              <em>a careful placement.</em>
            </h2>
            <p>{madrasah.admissions.readiness}</p>
            <p>
              The madrasah office confirms the current registration details,
              session times and availability for your child&apos;s programme.
              Nothing on this page replaces that conversation.
            </p>
            <div className="actions-row">
              <WhatsAppButton
                division="madrasah"
                kind="visit"
                variant="outline"
                size="sm"
                label="Arrange a madrasah visit"
              />
              <Link href="/madrasah/programmes" className="text-link">
                See the programmes
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal className="aside-card" delay={100}>
            <div className="aside-card__head">
              <p className="eyebrow">At a glance</p>
              <h3>Madrasah admissions</h3>
            </div>
            <ul>
              <li>
                <span>Division</span>
                <span>Evening Madrasah</span>
              </li>
              <li>
                <span>Application</span>
                <span>Separate madrasah process</span>
              </li>
              <li>
                <span>Placement</span>
                <span>Readiness conversation</span>
              </li>
              <li>
                <span>Enquiries</span>
                <span>One shared WhatsApp</span>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <SectionHeading
            eyebrow="The journey"
            title={
              <>
                From first question
                <em>to first session.</em>
              </>
            }
            lede="A clear sequence of steps. The madrasah confirms what applies to your child's programme at each stage."
          />

          <div className="process-list">
            {madrasah.admissions.steps.map((step, index) => (
              <Reveal key={step.title} className="process-step">
                <span className="process-step__number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                <span className="process-step__line" aria-hidden="true" />
              </Reveal>
            ))}
          </div>

          <Reveal className="note-panel section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>
              An enquiry does not reserve a place. A place is confirmed only when
              the madrasah has completed its readiness conversation, offered a
              place and received the required registration details.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split split--wide-left">
          <Reveal className="split__copy">
            <p className="eyebrow">What to prepare</p>
            <h2>
              The details that
              <em>help us place your child well.</em>
            </h2>
            <p>
              The madrasah asks for the information it needs to place your child
              carefully and to keep them safe. The exact registration details are
              confirmed for the programme before a place is finalised.
            </p>
            <ul className="requirement-list">
              {madrasah.admissions.prepare.map((item) => (
                <li key={item}>
                  <span aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="small-note">{madrasah.admissions.prepareNote}</p>
          </Reveal>

          <div className="info-stack">
            <Reveal className="info-panel" delay={80}>
              <span className="info-panel__icon">
                <Wallet size={19} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">{madrasah.admissions.fees.title}</p>
                <p>{madrasah.admissions.fees.body}</p>
              </div>
            </Reveal>
            <Reveal className="info-panel" delay={140}>
              <span className="info-panel__icon">
                <Clock size={19} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">{madrasah.admissions.attendance.title}</p>
                <p>{madrasah.admissions.attendance.body}</p>
              </div>
            </Reveal>
            <Reveal className="info-panel" delay={200}>
              <span className="info-panel__icon">
                <BookOpen size={19} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">Session times</p>
                <p>
                  The evening follows the seasonal prayer timetable and each
                  group&apos;s allocation. Current session times are confirmed by
                  the madrasah office at placement.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--sand" id="enquiry">
        <div className="container contact-layout">
          <Reveal className="contact-intro">
            <p className="eyebrow">Madrasah enquiry</p>
            <h2>
              Ask the madrasah
              <em>directly.</em>
            </h2>
            <p>
              Complete the short form and the website will prepare a WhatsApp
              message for the shared administration team. You can review it
              before sending.
            </p>
            <div className="contact-intro__art">
              <Image
                src="/images/madrasah-book.webp"
                alt="A decorated Qur'an resting on a dark surface."
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
              />
            </div>
            <div className="contact-intro__note">
              <p>
                <strong>Please note:</strong> the Evening Madrasah and Morning
                School have separate admissions processes. This form is for the
                madrasah only.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <EnquiryForm
              division="madrasah"
              topics={topics}
              title="Madrasah admissions enquiry"
              intro="Tell us your child's age, current Qur'an learning and the programme you are considering."
            />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split split--wide-left">
          <Reveal>
            <p className="eyebrow">Common questions</p>
            <h2 className="faq-heading">
              Madrasah admissions
              <em>questions.</em>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <Faq items={madrasahFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Still deciding?"
        title="Speak with the madrasah office before you apply."
        lede="If you are unsure about the right programme, your child's readiness or what registration involves, ask first. A short conversation is usually the fastest route to clarity."
        division="madrasah"
        kind="admissions"
        primaryLabel="Ask about madrasah admission"
        secondary={{ label: "The Morning School", href: "/school/admissions" }}
        tone="night"
      />
    </>
  );
}
