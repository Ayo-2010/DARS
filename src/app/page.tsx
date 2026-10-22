import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  GraduationCap,
  MoonStar,
  Sun,
} from "lucide-react";
import { GeoPattern } from "@/components/brand/GeoPattern";
import { StarMark } from "@/components/brand/Icons";
import { CtaBand } from "@/components/sections/CtaBand";
import { ProgrammeIcon } from "@/components/ui/EntityIcon";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { gallery } from "@/data/gallery";
import { madrasah } from "@/data/madrasah";
import { school } from "@/data/school";
import { siteConfig } from "@/data/site";
import { guides } from "@/data/updates";

export const metadata: Metadata = {
  title: {
    absolute: "DARS School & Madrasah — One institution, two paths of learning",
  },
  description: siteConfig.description,
};

const homeGallery = [
  gallery.find((item) => item.id === "morning-room"),
  gallery.find((item) => item.id === "quran-open"),
  gallery.find((item) => item.id === "study"),
  gallery.find((item) => item.id === "mosque"),
];

const schoolLinks = [
  { label: "Academic programme", href: "/school/academics" },
  { label: "Class stages", href: "/school/classes" },
  { label: "School faculty", href: "/school/teachers" },
  { label: "Admissions", href: "/school/admissions" },
];

const madrasahLinks = [
  { label: "Qur'an & Tajweed", href: "/madrasah/quran" },
  { label: "Hifz programme", href: "/madrasah/hifz" },
  { label: "Arabic & Islamic studies", href: "/madrasah/islamic-studies" },
  { label: "Madrasah admissions", href: "/madrasah/admissions" },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="hero__wash" aria-hidden="true" />
        <GeoPattern variant="grid" opacity={0.05} className="hero__pattern" />
        <div className="hero__orbit" aria-hidden="true" />

        <div className="container hero__grid">
          <div className="hero__copy">
            <p className="eyebrow hero__eyebrow">
              <StarMark className="eyebrow__star" />
              One institution · Two divisions
            </p>
            <h1 className="hero__title">
              Two paths.
              <em>One purpose.</em>
            </h1>
            <p className="hero__lede">
              A morning school for academic excellence. An evening madrasah for
              Qur&apos;an, character and faith. One institution, rooted in
              knowledge and adab.
            </p>

            <div className="hero__actions">
              <Link href="/school" className="btn btn--primary">
                <span>Explore our school</span>
                <ArrowRight size={17} aria-hidden="true" className="btn__arrow" />
              </Link>
              <Link href="/madrasah" className="btn btn--outline">
                <span>Explore our madrasah</span>
                <ArrowRight size={17} aria-hidden="true" className="btn__arrow" />
              </Link>
            </div>

            <div className="hero__meta">
              <div>
                <span className="hero__meta-label">Morning</span>
                <span className="hero__meta-value">Academic education</span>
              </div>
              <div>
                <span className="hero__meta-label">Evening</span>
                <span className="hero__meta-value">Islamic education</span>
              </div>
              <div>
                <span className="hero__meta-label">Contact</span>
                <span className="hero__meta-value">One shared office</span>
              </div>
            </div>
          </div>

          <div className="hero__visual">
            <div className="hero__starburst" aria-hidden="true">
              <StarMark />
            </div>

            <Link href="/school" className="hero-card hero-card--day">
              <span className="hero-card__image">
                <Image
                  src="/images/school-classroom.webp"
                  alt="A teacher working with children in a bright morning classroom."
                  fill
                  loading="eager"
                  sizes="(max-width: 900px) 52vw, 26vw"
                />
              </span>
              <span className="hero-card__tag">Sunrise · Morning</span>
              <span className="hero-card__caption">
                <span className="hero-card__index">01</span>
                <span>
                  <strong>Morning School</strong>
                  <small>Academic formation</small>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </Link>

            <Link href="/madrasah" className="hero-card hero-card--night">
              <span className="hero-card__image">
                <Image
                  src="/images/madrasah-hero.webp"
                  alt="A mosque illuminated in the evening light."
                  fill
                  loading="eager"
                  sizes="(max-width: 900px) 50vw, 25vw"
                />
              </span>
              <span className="hero-card__tag">Maghrib · Evening</span>
              <span className="hero-card__caption">
                <span className="hero-card__index">02</span>
                <span>
                  <strong>Evening Madrasah</strong>
                  <small>Qur&apos;anic formation</small>
                </span>
                <ArrowUpRight size={18} aria-hidden="true" />
              </span>
            </Link>

            <p className="hero__visual-note">
              <span aria-hidden="true" />
              One campus. One community.
            </p>
          </div>
        </div>

        <div className="container hero__footer">
          <span className="hero__scroll">
            <ArrowDown size={14} aria-hidden="true" />
            Scroll to explore
          </span>
          <span className="hero__rule" aria-hidden="true" />
          <p>Academic education · Islamic learning · Shared administration</p>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div className="marquee__track">
          {[0, 1].map((set) => (
            <div className="marquee__set" key={set}>
              {[
                "Knowledge",
                "Adab",
                "Qur'an",
                "Character",
                "Curiosity",
                "Service",
                "Excellence",
                "Community",
              ].map((word) => (
                <span className="marquee__item" key={`${set}-${word}`}>
                  {word}
                  <StarMark className="marquee__star" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section className="section intro">
        <div className="container intro__grid">
          <Reveal className="intro__copy">
            <p className="eyebrow">The institution</p>
            <h2>
              Rooted in faith.
              <em>Open to the world.</em>
            </h2>
            <p className="lede">
              DARS brings two educational traditions into one considered
              institution: the rigour of a formal school and the living
              discipline of the madrasah.
            </p>
            <p>
              Children are known here. Their days are shaped by clear teaching,
              high expectations and the kind of care that helps them take
              responsibility for their own learning. The morning school builds
              academic foundations; the evening madrasah builds a relationship
              with the Qur&apos;an, the Arabic language and Islamic knowledge.
            </p>
            <div className="intro__links">
              <Link href="/about" className="text-link">
                About the institution
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <Link href="/admissions" className="text-link">
                Admissions at a glance
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </div>
          </Reveal>

          <Reveal className="intro__art" delay={120}>
            <div className="intro__image">
              <Image
                src="/images/library.webp"
                alt="A library of books beneath a curved ceiling."
                fill
                sizes="(max-width: 900px) 100vw, 46vw"
              />
              <span className="intro__image-label">Knowledge, gathered</span>
            </div>
            <figure className="intro__quote">
              <span className="intro__arabic" lang="ar" dir="rtl">
                رَبِّ زِدْنِي عِلْمًا
              </span>
              <blockquote>“My Lord, increase me in knowledge.”</blockquote>
              <figcaption>Qur&apos;an 20:114</figcaption>
            </figure>
            <div className="intro__badge" aria-hidden="true">
              <StarMark />
              <span>
                One campus
                <br />
                Two divisions
              </span>
            </div>
          </Reveal>
        </div>

        <div className="container intro__values">
          {siteConfig.values.map((value, index) => (
            <Reveal key={value.title} delay={index * 70} className="intro-value">
              <span className="intro-value__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{value.title}</h3>
              <p>{value.description}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section section--sand divisions">
        <div className="container">
          <SectionHeading
            eyebrow="Two educational divisions"
            title={
              <>
                Choose the path
                <em>that fits your child.</em>
              </>
            }
            lede="Each division has its own programmes, teachers, timetable and admissions journey. Both share one institutional identity and one administration."
          />

          <div className="division-grid">
            <Reveal>
              <article className="division-card division-card--school">
                <Link
                  href="/school"
                  className="division-card__media"
                  aria-label="Explore the Morning School"
                >
                  <Image
                    src="/images/school-classroom.webp"
                    alt="A teacher working with children in a bright classroom."
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                </Link>
                <span className="division-card__badge">01 · Morning</span>
                <div className="division-card__body">
                  <div className="division-card__meta">
                    <span>Formal academic education</span>
                    <span>Morning</span>
                  </div>
                  <h3>
                    <Link href="/school">The Morning School</Link>
                  </h3>
                  <p>
                    A structured academic education for children — strong
                    foundations, broad subject learning and a calm, purposeful
                    school day.
                  </p>
                  <ul className="division-card__list">
                    {schoolLinks.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>
                          {link.label}
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="division-card__actions">
                    <Link href="/school" className="btn btn--primary btn--sm">
                      <span>Explore our school</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <WhatsAppButton
                      division="school"
                      variant="ghost"
                      size="sm"
                      arrow={false}
                      label="Enquire"
                      className="division-card__wa"
                    />
                  </div>
                </div>
              </article>
            </Reveal>

            <Reveal delay={120}>
              <article className="division-card division-card--madrasah">
                <GeoPattern variant="star" opacity={0.07} className="division-card__pattern" />
                <Link
                  href="/madrasah"
                  className="division-card__media"
                  aria-label="Explore the Evening Madrasah"
                >
                  <Image
                    src="/images/madrasah-quran.webp"
                    alt="An open Qur'an with illuminated pages."
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                </Link>
                <span className="division-card__badge">02 · Evening</span>
                <div className="division-card__body">
                  <div className="division-card__meta">
                    <span>Islamic education</span>
                    <span>Evening</span>
                  </div>
                  <h3>
                    <Link href="/madrasah">The Evening Madrasah</Link>
                  </h3>
                  <p>
                    Qur&apos;an, Tajweed, Hifz, Arabic and Islamic studies —
                    taught with patience, structure and a deep respect for
                    adab.
                  </p>
                  <ul className="division-card__list">
                    {madrasahLinks.map((link) => (
                      <li key={link.href}>
                        <Link href={link.href}>
                          {link.label}
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <div className="division-card__actions">
                    <Link href="/madrasah" className="btn btn--gold btn--sm">
                      <span>Explore our madrasah</span>
                      <ArrowRight size={15} aria-hidden="true" />
                    </Link>
                    <WhatsAppButton
                      division="madrasah"
                      variant="ghost-light"
                      size="sm"
                      arrow={false}
                      label="Enquire"
                      className="division-card__wa"
                    />
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section rhythm">
        <GeoPattern variant="arch" opacity={0.06} className="rhythm__pattern" />
        <div className="container">
          <SectionHeading
            eyebrow="A day in two lights"
            title={
              <>
                Morning light.
                <em>Evening light.</em>
              </>
            }
            lede="The campus carries two rhythms of learning. The school belongs to the morning; the madrasah to the evening. Both belong to the same community."
          />

          <div className="rhythm__grid">
            <Reveal className="rhythm__item">
              <div className="rhythm__top">
                <span className="rhythm__index">01</span>
                <span className="rhythm__icon">
                  <Sun size={22} strokeWidth={1.4} aria-hidden="true" />
                </span>
              </div>
              <p className="eyebrow">Sunrise</p>
              <h3>Academic foundations</h3>
              <p>
                Classrooms open to the day. Literacy, numeracy, science and the
                wider curriculum are taught with clarity and consistency.
              </p>
              <Link href="/school" className="text-link">
                The Morning School
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal className="rhythm__item rhythm__item--shared" delay={90}>
              <div className="rhythm__top">
                <span className="rhythm__index">02</span>
                <span className="rhythm__icon">
                  <GraduationCap size={22} strokeWidth={1.4} aria-hidden="true" />
                </span>
              </div>
              <p className="eyebrow">One campus</p>
              <h3>A shared institution</h3>
              <p>
                One name, one campus and one administration. Families move
                between two divisions without losing a single point of contact.
              </p>
              <Link href="/about" className="text-link">
                How we are organised
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal className="rhythm__item rhythm__item--night" delay={180}>
              <div className="rhythm__top">
                <span className="rhythm__index">03</span>
                <span className="rhythm__icon">
                  <MoonStar size={22} strokeWidth={1.4} aria-hidden="true" />
                </span>
              </div>
              <p className="eyebrow">Maghrib</p>
              <h3>Qur&apos;anic formation</h3>
              <p>
                The madrasah gathers. Reading, recitation and revision are
                guided carefully, alongside Arabic and Islamic studies.
              </p>
              <Link href="/madrasah" className="text-link">
                The Evening Madrasah
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section learning">
        <div className="container">
          <SectionHeading
            eyebrow="What is learned"
            title={
              <>
                A curriculum
                <em>with depth.</em>
              </>
            }
            lede="Each division has its own academic framework. The lists below are a window into the published programme — current class and level availability is confirmed by the relevant office."
          />

          <div className="learning__grid">
            <Reveal className="learning-panel learning-panel--school">
              <div className="learning-panel__head">
                <div>
                  <p className="eyebrow">Morning School</p>
                  <h3>Academic learning areas</h3>
                </div>
                <span className="learning-panel__icon">
                  <BookOpen size={20} strokeWidth={1.4} aria-hidden="true" />
                </span>
              </div>
              <ul className="learning-list">
                {school.learningAreas.slice(0, 5).map((area, index) => (
                  <li key={area.id}>
                    <span className="learning-list__index">0{index + 1}</span>
                    <Link href="/school/academics">
                      <span>{area.title}</span>
                      <small>{area.summary}</small>
                    </Link>
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </li>
                ))}
              </ul>
              <Link href="/school/academics" className="text-link">
                Explore the academic programme
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </Reveal>

            <Reveal className="learning-panel learning-panel--madrasah" delay={120}>
              <GeoPattern variant="star" opacity={0.06} className="learning-panel__pattern" />
              <div className="learning-panel__head">
                <div>
                  <p className="eyebrow">Evening Madrasah</p>
                  <h3>Islamic programmes</h3>
                </div>
                <span className="learning-panel__icon">
                  <MoonStar size={20} strokeWidth={1.4} aria-hidden="true" />
                </span>
              </div>
              <ul className="learning-list">
                {madrasah.programmes.map((programme, index) => (
                  <li key={programme.slug}>
                    <span className="learning-list__index">0{index + 1}</span>
                    <Link href={`/madrasah/${programme.slug}`}>
                      <span>{programme.name}</span>
                      <small>{programme.tagline}</small>
                    </Link>
                    <ProgrammeIcon name={programme.icon} size={15} />
                  </li>
                ))}
              </ul>
              <Link href="/madrasah/programmes" className="text-link text-link--light">
                Explore the madrasah programmes
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="section section--sand home-gallery">
        <div className="container">
          <SectionHeading
            eyebrow="The campus"
            title={
              <>
                Spaces made
                <em>for learning.</em>
              </>
            }
            lede="Quiet rooms, books, light and room to think. A glimpse of the environments that hold both divisions."
            action={
              <Link href="/gallery" className="text-link">
                Visit the gallery
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            }
          />

          <div className="home-gallery__mosaic">
            {homeGallery.map((item, index) =>
              item ? (
                <Reveal
                  key={item.id}
                  className={`home-gallery__item home-gallery__item--${index + 1}`}
                  delay={index * 60}
                >
                  <Link href="/gallery" aria-label={`View gallery: ${item.caption}`}>
                    <Image
                      src={item.src}
                      alt={item.alt}
                      fill
                      sizes="(max-width: 720px) 100vw, 42vw"
                    />
                    <span className="home-gallery__caption">
                      <small>{item.category}</small>
                      {item.caption}
                    </span>
                  </Link>
                </Reveal>
              ) : null,
            )}
          </div>
        </div>
      </section>

      <section className="section admissions-preview">
        <div className="container">
          <SectionHeading
            eyebrow="Admissions"
            title={
              <>
                Two journeys.
                <em>One conversation.</em>
              </>
            }
            lede="Admission to the school and admission to the madrasah are separate processes. Begin with the division you need — the same administration team will guide you."
          />

          <div className="path-grid">
            <Reveal className="path-card">
              <div className="path-card__head">
                <span className="path-card__icon">
                  <Sun size={19} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="eyebrow">Morning School</span>
              </div>
              <h3>School admissions</h3>
              <ol className="path-steps">
                <li>
                  <span>01</span>Start with an enquiry
                </li>
                <li>
                  <span>02</span>Visit and meet the school
                </li>
                <li>
                  <span>03</span>Apply, then confirm placement
                </li>
              </ol>
              <Link href="/school/admissions" className="text-link">
                The school admissions journey
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <WhatsAppButton
                division="school"
                kind="admissions"
                variant="outline"
                size="sm"
                label="Ask about school admission"
              />
            </Reveal>

            <Reveal className="path-card path-card--dark" delay={120}>
              <GeoPattern variant="star" opacity={0.06} className="path-card__pattern" />
              <div className="path-card__head">
                <span className="path-card__icon">
                  <MoonStar size={19} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="eyebrow">Evening Madrasah</span>
              </div>
              <h3>Madrasah admissions</h3>
              <ol className="path-steps">
                <li>
                  <span>01</span>Enquire about a programme
                </li>
                <li>
                  <span>02</span>Meet the madrasah office
                </li>
                <li>
                  <span>03</span>Readiness, placement &amp; registration
                </li>
              </ol>
              <Link href="/madrasah/admissions" className="text-link text-link--light">
                The madrasah admissions journey
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
              <WhatsAppButton
                division="madrasah"
                kind="admissions"
                variant="gold"
                size="sm"
                label="Ask about madrasah admission"
              />
            </Reveal>
          </div>

          <div className="admissions-preview__note">
            <CalendarDays size={18} strokeWidth={1.5} aria-hidden="true" />
            <p>
              Term dates, fees and intake details are confirmed by the
              administration. The website publishes verified information only.
            </p>
            <Link href="/admissions" className="text-link">
              Compare the journeys
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--sand journal-preview">
        <div className="container">
          <SectionHeading
            eyebrow="News & guidance"
            title={
              <>
                Notes for
                <em>families.</em>
              </>
            }
            lede="Practical guidance on choosing a division, preparing for a visit and supporting learning at home."
            action={
              <Link href="/news" className="text-link">
                All news &amp; events
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            }
          />

          <div className="journal-grid">
            {guides.slice(0, 3).map((guide, index) => (
              <Reveal key={guide.slug} delay={index * 80}>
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

      <section className="visit-strip">
        <div className="container visit-strip__inner">
          <div className="visit-strip__mark" aria-hidden="true">
            <StarMark />
          </div>
          <div>
            <p className="eyebrow">Come and see</p>
            <h2>A visit is the best place to begin.</h2>
          </div>
          <p className="visit-strip__copy">
            See the learning environment, meet the right team and ask the
            questions that matter to your family. Visits are arranged in advance.
          </p>
          <Link href="/contact" className="btn btn--outline">
            <span>Arrange a visit</span>
            <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
          </Link>
        </div>
      </section>

      <CtaBand
        title="One institution. Two paths. A single point of contact."
        lede="Tell us whether your question is about the Morning School, the Evening Madrasah or both. Your WhatsApp message will carry the right context to the shared administration team."
        division="general"
        secondary={{ label: "Read our approach to admissions", href: "/admissions" }}
        primaryLabel="Start a WhatsApp enquiry"
      />
    </>
  );
}
