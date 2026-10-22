import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, Info, Shirt, Wallet } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { DivisionNav } from "@/components/layout/DivisionNav";
import { CtaBand } from "@/components/sections/CtaBand";
import { Faq } from "@/components/ui/Faq";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { schoolFaqs } from "@/data/faq";
import { school } from "@/data/school";

export const metadata: Metadata = {
  title: "School Admissions",
  description:
    "The separate admissions journey for the DARS Morning School: enquiry, visit, application, placement and enrolment. Fees and current requirements are confirmed by the school office.",
};

const topics = [
  "Early Years",
  "Primary",
  "Middle Years",
  "Class placement",
  "School visit",
  "Fees & payments",
];

export default function SchoolAdmissionsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Morning School", href: "/school" },
          { label: "Admissions" },
        ]}
        eyebrow="School admissions"
        title={
          <>
            A thoughtful start
            <em>to school.</em>
          </>
        }
        lede={school.admissions.intro}
        image={{
          src: "/images/school-early-years.webp",
          alt: "Books and alphabet blocks prepared for early learning.",
          caption: "The first conversation is about the child, not the paperwork.",
        }}
        mediaShape="rect"
        actions={
          <>
            <WhatsAppButton
              division="school"
              kind="admissions"
              label="Begin a school enquiry"
            />
            <Link href="#enquiry" className="btn btn--outline">
              <span>Send an enquiry</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          </>
        }
        meta={["Separate from madrasah admissions", "Morning school", "Placement confirmed by the school"]}
      />
      <DivisionNav division="school" />

      <section className="section section--tight">
        <div className="container split split--wide-left">
          <Reveal className="split__copy">
            <p className="eyebrow">Before you apply</p>
            <h2>
              A clear process,
              <em>without assumptions.</em>
            </h2>
            <p>{school.admissions.eligibility}</p>
            <p>
              The admissions office confirms the current document set, class
              availability and any assessment or conversation required for your
              child&apos;s stage. Nothing on this page replaces that
              conversation.
            </p>
            <div className="actions-row">
              <WhatsAppButton
                division="school"
                kind="visit"
                variant="outline"
                size="sm"
                label="Arrange a school visit"
              />
              <Link href="/school/classes" className="text-link">
                See class stages
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal className="aside-card" delay={100}>
            <div className="aside-card__head">
              <p className="eyebrow">At a glance</p>
              <h3>School admissions</h3>
            </div>
            <ul>
              <li>
                <span>Division</span>
                <span>Morning School</span>
              </li>
              <li>
                <span>Application</span>
                <span>Separate school process</span>
              </li>
              <li>
                <span>Placement</span>
                <span>Confirmed by the school</span>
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
                <em>to first day.</em>
              </>
            }
            lede="A clear sequence of steps. The school confirms what applies to your child's stage at each stage."
          />

          <div className="process-list">
            {school.admissions.steps.map((step, index) => (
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
              the school has completed its process, offered a place and received
              the required enrolment details.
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
              <em>help us know your child.</em>
            </h2>
            <p>
              The school asks for the information it needs to make a careful
              placement decision and to keep your child safe. The exact document
              set is confirmed for your child&apos;s class before submission.
            </p>
            <ul className="requirement-list">
              {school.admissions.prepare.map((item) => (
                <li key={item}>
                  <span aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="small-note">{school.admissions.prepareNote}</p>
          </Reveal>

          <div className="info-stack">
            <Reveal className="info-panel" delay={80}>
              <span className="info-panel__icon">
                <Wallet size={19} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">{school.admissions.fees.title}</p>
                <p>{school.admissions.fees.body}</p>
              </div>
            </Reveal>
            <Reveal className="info-panel" delay={140}>
              <span className="info-panel__icon">
                <Clock size={19} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">{school.admissions.hours.title}</p>
                <p>{school.admissions.hours.body}</p>
              </div>
            </Reveal>
            <Reveal className="info-panel" delay={200}>
              <span className="info-panel__icon">
                <Shirt size={19} strokeWidth={1.5} aria-hidden="true" />
              </span>
              <div>
                <p className="eyebrow">{school.admissions.uniform.title}</p>
                <p>{school.admissions.uniform.body}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--sand" id="enquiry">
        <div className="container contact-layout">
          <Reveal className="contact-intro">
            <p className="eyebrow">School enquiry</p>
            <h2>
              Ask the school
              <em>directly.</em>
            </h2>
            <p>
              Complete the short form and the website will prepare a WhatsApp
              message for the shared administration team. You can review it
              before sending.
            </p>
            <div className="contact-intro__art">
              <Image
                src="/images/school-empty-class.webp"
                alt="An ordered classroom prepared for the school day."
                fill
                sizes="(max-width: 900px) 100vw, 40vw"
              />
            </div>
            <div className="contact-intro__note">
              <p>
                <strong>Please note:</strong> the Morning School and Evening
                Madrasah have separate admissions processes. This form is for the
                school only.
              </p>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <EnquiryForm
              division="school"
              topics={topics}
              title="School admissions enquiry"
              intro="Tell us the stage you are considering and anything that would help the admissions office respond well."
            />
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container split split--wide-left">
          <Reveal>
            <p className="eyebrow">Common questions</p>
            <h2 className="faq-heading">
              School admissions
              <em>questions.</em>
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <Faq items={schoolFaqs} />
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Still deciding?"
        title="Speak with the administration before you apply."
        lede="If you are unsure about the right stage, the documents you need or whether the school can meet your child's needs, ask first. A short conversation is usually the fastest route to clarity."
        division="school"
        kind="admissions"
        primaryLabel="Ask about school admission"
        secondary={{ label: "The Evening Madrasah", href: "/madrasah/admissions" }}
      />
    </>
  );
}
