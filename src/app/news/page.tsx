import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Bell } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { notices, guides } from "@/data/updates";

export const metadata: Metadata = {
  title: "News & Events",
  description:
    "News, notices and practical guidance from DARS School & Madrasah: admissions information, campus visits and support for learning at home.",
};

export default function NewsPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "News & events" }]}
        eyebrow="News & guidance"
        title={
          <>
            Notices,
            <em>and notes for families.</em>
          </>
        }
        lede="Institutional notices and practical guidance on choosing a division, preparing for a visit and supporting learning at home. Verified information only."
        variant="sand"
        compact
        meta={["Admissions notices", "Campus visits", "Guidance for families"]}
      />

      <section className="section section--tight">
        <div className="container">
          <SectionHeading
            eyebrow="Notices"
            title={
              <>
                Current
                <em>notices.</em>
              </>
            }
            lede="Short updates from the shared administration. For anything that affects your family now, ask the office directly."
          />

          <div className="feature-grid">
            {notices.map((notice, index) => (
              <Reveal key={notice.title} delay={index * 70}>
                <article className="feature-card notice-card">
                  <span className="feature-card__icon">
                    <Bell size={17} strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <span className="feature-card__number">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="eyebrow">{notice.label}</p>
                  <h3>{notice.title}</h3>
                  <p>{notice.body}</p>
                  <Link href={notice.href} className="text-link">
                    {notice.action}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <SectionHeading
            eyebrow="Guides"
            title={
              <>
                Practical
                <em>guidance.</em>
              </>
            }
            lede="Longer notes on the questions families ask most often. These describe the institution's approach; they do not replace a conversation with the office."
          />

          <div className="journal-grid">
            {guides.map((guide, index) => (
              <Reveal key={guide.slug} delay={(index % 3) * 70}>
                <article className="journal-card">
                  <Link
                    href={`/news/${guide.slug}`}
                    className="journal-card__media"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <Image
                      src={guide.image}
                      alt=""
                      fill
                      sizes="(max-width: 900px) 100vw, 33vw"
                    />
                  </Link>
                  <div className="journal-card__body">
                    <p className="eyebrow">
                      {guide.category} · {guide.readingTime}
                    </p>
                    <h3>
                      <Link href={`/news/${guide.slug}`}>{guide.title}</Link>
                    </h3>
                    <p>{guide.excerpt}</p>
                    <Link href={`/news/${guide.slug}`} className="text-link">
                      Read the guide
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Stay informed"
        title="Ask the office for the information that matters now."
        lede="Current dates, availability, fees and event arrangements are confirmed directly by the administration. If a detail is not shown here, it has not yet been verified for publication."
        division="general"
        primaryLabel="Ask the administration"
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
