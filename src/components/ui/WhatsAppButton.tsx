import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/Icons";
import {
  whatsappHref,
  type Division,
  type EnquiryKind,
} from "@/lib/whatsapp";

type WhatsAppButtonProps = {
  division?: Division;
  kind?: EnquiryKind;
  topic?: string;
  label?: string;
  children?: ReactNode;
  variant?: "primary" | "outline" | "light" | "gold" | "ghost" | "ghost-light" | "ink";
  size?: "md" | "sm";
  className?: string;
  arrow?: boolean;
  icon?: boolean;
};

export function WhatsAppButton({
  division = "general",
  kind = "general",
  topic,
  label,
  children,
  variant = "primary",
  size = "md",
  className = "",
  arrow = true,
  icon = true,
}: WhatsAppButtonProps) {
  const content = label ?? children ?? "Enquire on WhatsApp";

  return (
    <a
      className={`btn btn--${variant}${size === "sm" ? " btn--sm" : ""} ${className}`.trim()}
      href={whatsappHref({ division, kind, topic })}
      target="_blank"
      rel="noopener noreferrer"
    >
      {icon ? <WhatsAppIcon className="btn__wa" /> : null}
      <span>{content}</span>
      {arrow ? <ArrowUpRight aria-hidden="true" size={16} className="btn__arrow" /> : null}
    </a>
  );
}
