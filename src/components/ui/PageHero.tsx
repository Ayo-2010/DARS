import Image from "next/image";
import type { ReactNode } from "react";
import { GeoPattern } from "@/components/brand/GeoPattern";
import { StarMark } from "@/components/brand/Icons";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
  image?: {
    src: string;
    alt: string;
    caption?: string;
    position?: string;
  };
  variant?: "light" | "dark" | "sand";
  mediaShape?: "arch" | "rect";
  actions?: ReactNode;
  meta?: string[];
  compact?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  lede,
  breadcrumbs,
  image,
  variant = "light",
  mediaShape = "arch",
  actions,
  meta,
  compact = false,
}: PageHeroProps) {
  const tone = variant === "dark" ? "light" : "dark";

  return (
    <section
      className={`page-hero page-hero--${variant}${compact ? " page-hero--compact" : ""}${
        image ? "" : " page-hero--text-only"
      }`}
    >
      {variant === "dark" ? (
        <GeoPattern variant="star" opacity={0.07} className="page-hero__pattern" />
      ) : null}

      <div className="container page-hero__grid">
        <div className="page-hero__copy">
          {breadcrumbs ? <Breadcrumbs items={breadcrumbs} tone={tone} /> : null}
          <p className="eyebrow page-hero__eyebrow">
            <StarMark className="eyebrow__star" />
            {eyebrow}
          </p>
          <h1 className="page-hero__title">{title}</h1>
          {lede ? <div className="page-hero__lede">{lede}</div> : null}
          {actions ? <div className="page-hero__actions">{actions}</div> : null}
          {meta && meta.length > 0 ? (
            <ul className="page-hero__meta">
              {meta.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          ) : null}
        </div>

        {image ? (
          <div className={`page-hero__media page-hero__media--${mediaShape}`}>
            <div className="page-hero__image">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                loading="eager"
                sizes="(max-width: 900px) 100vw, 45vw"
                style={{ objectPosition: image.position ?? "center" }}
              />
            </div>
            {image.caption ? (
              <p className="page-hero__caption">
                <span aria-hidden="true">↳</span> {image.caption}
              </p>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
