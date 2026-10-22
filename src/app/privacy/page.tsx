import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How the DARS School & Madrasah website handles information: enquiry forms, WhatsApp messages, website logs, images and children's privacy.",
};

const sections = [
  {
    heading: "The short version",
    paragraphs: [
      "This website is an information site. It does not create an account, process a payment or store an application. Enquiry forms prepare a WhatsApp message on your device; nothing is submitted to or saved by this website.",
      "When you choose to send a WhatsApp message, the conversation is handled by WhatsApp and the shared administration team under WhatsApp's own terms and privacy policy.",
    ],
  },
  {
    heading: "Information you choose to share",
    paragraphs: [
      "The enquiry forms on the admissions pages ask for a parent or guardian name, a WhatsApp number, the student's age and the programme or class you are interested in. These details are placed into a message that opens in WhatsApp for you to review and send.",
      "The administration uses the information you send to respond to your enquiry, advise on placement and, where relevant, progress an application. Please do not send sensitive documents through WhatsApp unless the office has asked you to.",
    ],
  },
  {
    heading: "Website logs and cookies",
    paragraphs: [
      "Like most websites, the hosting provider may record standard technical information such as the requested page, the time of the request and general device information. This is used to keep the site secure and working correctly.",
      "This website does not set advertising cookies and does not include third-party advertising trackers. If analytics or embedded media are added in future, this page will be updated before they are used.",
    ],
  },
  {
    heading: "Images and children's privacy",
    paragraphs: [
      "Some images on this website are representative of the learning environments described rather than photographs of current students. Identifiable photographs of children are published only with appropriate consent and in line with the institution's safeguarding practice.",
      "If you have a concern about an image, contact the administration so that it can be reviewed promptly.",
    ],
  },
  {
    heading: "Links to other services",
    paragraphs: [
      "This website links to WhatsApp and, where configured, to official social media accounts. Those services have their own privacy policies and controls. The institution is not responsible for how those third-party services handle your information.",
    ],
  },
  {
    heading: "Your questions",
    paragraphs: [
      "If you would like to know what information the administration holds about your family, or ask for a correction, contact the shared office. The team will explain the current process and any records that apply to your enquiry or application.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Privacy" }]}
        eyebrow="Website information"
        title={
          <>
            Privacy,
            <em>plainly stated.</em>
          </>
        }
        lede="How this website handles information, what happens when you use an enquiry form, and how the institution approaches images and children's privacy."
        variant="sand"
        compact
      />

      <section className="section">
        <div className="container prose-page">
          <p className="prose-page__updated">Last reviewed: October 2026</p>

          {sections.map((section) => (
            <section key={section.heading} className="prose-page__section">
              <h2>{section.heading}</h2>
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 44)}>{paragraph}</p>
              ))}
            </section>
          ))}

          <div className="note-panel prose-page__note">
            <p>
              This page describes the website&apos;s current practice. For a
              question about a specific enquiry or application, contact the shared
              office through{" "}
              <Link href="/contact" className="text-link">
                the contact page
              </Link>
              .
            </p>
          </div>

          <p className="prose-page__contact">
            {siteConfig.fullName} · {siteConfig.contact.campusName} ·{" "}
            {siteConfig.contact.addressLines.join(", ")}
          </p>
        </div>
      </section>

      <CtaBand
        eyebrow="Questions?"
        title="Ask the administration directly."
        lede="If anything on this page is unclear, or you would like to know how a particular enquiry is handled, the shared office can explain."
        division="general"
        primaryLabel="Contact the office"
        secondary={{ label: "About the institution", href: "/about" }}
        tone="sand"
      />
    </>
  );
}
