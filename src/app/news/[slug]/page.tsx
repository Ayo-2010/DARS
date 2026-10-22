import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Clock, Info } from "lucide-react";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { getGuide, guides } from "@/data/updates";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return guides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);

  if (!guide) {
    return { title: "Guide not found" };
  }

  return {
    title: guide.title,
    description: guide.excerpt,
  };
}

export default async function GuidePage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);

  if (!guide) {
    notFound();
  }

  const related = guides.filter((item) => item.slug !== guide.slug).slice(0, 3);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "News & events", href: "/news" },
          { label: guide.category },
        ]}
        eyebrow={`${guide.category} · ${guide.readingTime}`}
        title={guide.title}
        lede={guide.excerpt}
        image={{
          src: guide.image,
          alt: guide.imageAlt,
          caption: "Guidance from the shared administration.",
        }}
        variant="sand"
        compact
      />

      <section className="section">
        <div className="container article-layout">
          <article className="article">
            <div className="article__meta">
              <span>
                <Clock size={13} strokeWidth={1.6} aria-hidden="true" />
                {guide.readingTime}
              </span>
              <span>{guide.category}</span>
              <span>DARS administration</span>
            </div>

            {guide.sections.map((section, index) => (
              <Reveal key={section.heading} className="article__section">
                <h2 id={`section-${index + 1}`}>{section.heading}</h2>
                {section.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 40)}>{paragraph}</p>
                ))}
              </Reveal>
            ))}

            <Reveal className="note-panel article__note">
              <Info size={17} strokeWidth={1.6} aria-hidden="true" />
              <p>
                This guide describes the institution&apos;s approach. Current
                dates, fees, availability and arrangements are confirmed directly
                by the administration.
              </p>
            </Reveal>
          </article>

          <aside className="article__aside">
            <div className="aside-card">
              <div className="aside-card__head">
                <p className="eyebrow">In this guide</p>
                <h3>{guide.category}</h3>
              </div>
              <ul>
                {guide.sections.map((section, index) => (
                  <li key={section.heading}>
                    <Link href={`#section-${index + 1}`}>{section.heading}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="aside-card">
              <div className="aside-card__head">
                <p className="eyebrow">Ask directly</p>
                <h3>Still unsure?</h3>
              </div>
              <p className="aside-card__text">
                The shared administration team can answer questions about either
                division and point you to the right process.
              </p>
              <WhatsAppButton
                division="general"
                variant="outline"
                size="sm"
                label="Ask the administration"
              />
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container">
          <div className="section-head">
            <div className="section-head__main">
              <p className="eyebrow">Continue reading</p>
              <h2>
                More guidance
                <em>for families.</em>
              </h2>
            </div>
          </div>

          <div className="list-rows">
            {related.map((item, index) => (
              <Reveal key={item.slug}>
                <Link href={`/news/${item.slug}`} className="list-row">
                  <span className="list-row__index">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.excerpt}</p>
                  </div>
                  <span className="list-row__meta">
                    {item.readingTime}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="One institution"
        title="Ask about the division that fits your child."
        lede="Whether your question is about the Morning School, the Evening Madrasah or both, the shared administration can guide you to the right next step."
        division="general"
        primaryLabel="Start a WhatsApp enquiry"
        secondary={{ label: "All news & guidance", href: "/news" }}
        tone="pine"
      />
    </>
  );
}
