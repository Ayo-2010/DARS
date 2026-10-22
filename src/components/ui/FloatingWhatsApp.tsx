"use client";

import { usePathname } from "next/navigation";
import { WhatsAppIcon } from "@/components/brand/Icons";
import { whatsappHref, type Division, type EnquiryKind } from "@/lib/whatsapp";

export function FloatingWhatsApp() {
  const pathname = usePathname();
  const division: Division = pathname.startsWith("/school")
    ? "school"
    : pathname.startsWith("/madrasah")
      ? "madrasah"
      : "general";
  const kind: EnquiryKind =
    pathname === "/school/admissions" || pathname === "/madrasah/admissions"
      ? "admissions"
      : "general";

  return (
    <aside className="floating-wa-shell" aria-label="Quick contact">
      <a
        className="floating-wa"
        href={whatsappHref({ division, kind })}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Enquire with the administration on WhatsApp"
      >
        <span className="floating-wa__pulse" aria-hidden="true" />
        <WhatsAppIcon className="floating-wa__icon" />
        <span className="floating-wa__label">WhatsApp us</span>
      </a>
    </aside>
  );
}
