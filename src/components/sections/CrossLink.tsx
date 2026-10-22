import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { StarMark } from "@/components/brand/Icons";

type CrossLinkProps = {
  eyebrow?: string;
  title: string;
  description: string;
  href: string;
  label: string;
  tone?: "pine" | "sand" | "night";
};

export function CrossLink({
  eyebrow = "The other division",
  title,
  description,
  href,
  label,
  tone = "pine",
}: CrossLinkProps) {
  return (
    <section className={`crosslink crosslink--${tone}`}>
      <div className="container crosslink__inner">
        <span className="crosslink__mark" aria-hidden="true">
          <StarMark />
        </span>
        <div className="crosslink__copy">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p>{description}</p>
        </div>
        <Link href={href} className="btn btn--outline-light">
          <span>{label}</span>
          <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
        </Link>
      </div>
    </section>
  );
}
