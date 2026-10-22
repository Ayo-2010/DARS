import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GeoPattern } from "@/components/brand/GeoPattern";
import { StarMark } from "@/components/brand/Icons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import type { Division, EnquiryKind } from "@/lib/whatsapp";

type CtaBandProps = {
  eyebrow?: string;
  title: string;
  lede: string;
  division?: Division;
  kind?: EnquiryKind;
  topic?: string;
  primaryLabel?: string;
  secondary?: { label: string; href: string };
  tone?: "pine" | "night" | "sand";
};

export function CtaBand({
  eyebrow = "Begin a conversation",
  title,
  lede,
  division = "general",
  kind = "general",
  topic,
  primaryLabel,
  secondary,
  tone = "pine",
}: CtaBandProps) {
  return (
    <section className={`cta-band cta-band--${tone}`}>
      <GeoPattern variant="star" opacity={0.08} className="cta-band__pattern" />
      <div className="container cta-band__inner">
        <div className="cta-band__copy">
          <p className="eyebrow eyebrow--light">
            <StarMark className="eyebrow__star" />
            {eyebrow}
          </p>
          <h2>{title}</h2>
          <p className="cta-band__lede">{lede}</p>
        </div>
        <div className="cta-band__actions">
          <WhatsAppButton
            division={division}
            kind={kind}
            topic={topic}
            label={primaryLabel}
            variant="gold"
          />
          {secondary ? (
            <Link href={secondary.href} className="btn btn--outline-light">
              <span>{secondary.label}</span>
              <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
            </Link>
          ) : null}
          <p className="cta-band__note">
            One shared administration. Your message opens in WhatsApp for you to
            review before sending.
          </p>
        </div>
      </div>
    </section>
  );
}
