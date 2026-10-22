import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Info } from "lucide-react";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CtaBand } from "@/components/sections/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { galleryNote } from "@/data/gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A view of the DARS campus and learning environments: morning school classrooms, the library, madrasah spaces and the details that shape the institution.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Gallery" }]}
        eyebrow="The campus in view"
        title={
          <>
            Spaces,
            <em>and the work they hold.</em>
          </>
        }
        lede="A view of the learning environments shared by the Morning School and the Evening Madrasah. Images are representative; approved photographs of students and staff are published only with consent."
        variant="sand"
        compact
        meta={["Campus", "Morning School", "Evening Madrasah"]}
      />

      <section className="section section--tight">
        <div className="container">
          <GalleryGrid />

          <Reveal className="note-panel section-note">
            <Info size={17} strokeWidth={1.6} aria-hidden="true" />
            <p>{galleryNote}</p>
          </Reveal>
        </div>
      </section>

      <section className="section section--sand">
        <div className="container split split--wide-left">
          <Reveal className="split__copy">
            <p className="eyebrow">See it in person</p>
            <h2>
              A photograph is useful.
              <em>A visit is better.</em>
            </h2>
            <p>
              Campus visits are arranged in advance with the administration so
              that the right team is available and the learning day is not
              disrupted. Tell us which division you would like to see and what
              you hope to learn.
            </p>
            <div className="actions-row">
              <Link href="/contact" className="btn btn--primary">
                <span>Arrange a visit</span>
                <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
              </Link>
              <Link href="/about" className="text-link">
                About the institution
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
          <Reveal className="aside-card" delay={100}>
            <div className="aside-card__head">
              <p className="eyebrow">A note on images</p>
              <h3>Representative, not documentary</h3>
            </div>
            <p className="aside-card__text">
              Some images on this website are representative of the learning
              environments described rather than photographs of current students.
              The institution publishes identifiable images of children only with
              appropriate consent.
            </p>
            <p className="aside-card__text">
              For the current campus gallery or a specific photograph, ask the
              administration directly.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        eyebrow="Visit the campus"
        title="Come and see the spaces for yourself."
        lede="Arrange a visit to the Morning School, the Evening Madrasah or both. The administration will suggest a suitable time and explain what to expect."
        division="general"
        kind="visit"
        primaryLabel="Arrange a campus visit"
        secondary={{ label: "Contact us", href: "/contact" }}
      />
    </>
  );
}
