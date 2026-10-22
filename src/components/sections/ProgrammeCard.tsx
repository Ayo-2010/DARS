import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProgrammeIcon } from "@/components/ui/EntityIcon";
import type { MadrasahProgramme } from "@/data/madrasah";

type ProgrammeCardProps = {
  programme: MadrasahProgramme;
  index: number;
};

export function ProgrammeCard({ programme, index }: ProgrammeCardProps) {
  return (
    <article className="programme-card">
      <Link
        href={`/madrasah/${programme.slug}`}
        className="programme-card__media"
        tabIndex={-1}
        aria-hidden="true"
      >
        <Image
          src={programme.image}
          alt=""
          fill
          sizes="(max-width: 720px) 100vw, (max-width: 1100px) 50vw, 33vw"
        />
        <span className="programme-card__number">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="programme-card__arabic" lang="ar" dir="rtl">
          {programme.arabic}
        </span>
      </Link>

      <div className="programme-card__body">
        <p className="eyebrow programme-card__eyebrow">
          <ProgrammeIcon name={programme.icon} size={15} />
          {programme.tagline}
        </p>
        <h3>
          <Link href={`/madrasah/${programme.slug}`}>{programme.name}</Link>
        </h3>
        <p className="programme-card__summary">{programme.summary}</p>
        <div className="programme-card__footer">
          <span>{programme.format.includes("Evening") ? "Evening classes" : "Guided study"}</span>
          <Link
            href={`/madrasah/${programme.slug}`}
            className="text-link"
            aria-label={`Explore ${programme.name}`}
          >
            Explore
            <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
