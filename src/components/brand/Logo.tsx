import Link from "next/link";
import { StarMark } from "./Icons";

type LogoProps = {
  tone?: "dark" | "light";
  showArabic?: boolean;
  className?: string;
};

export function Logo({ tone = "dark", showArabic = false, className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`logo logo--${tone} ${className}`.trim()}
      aria-label="DARS School & Madrasah — home"
    >
      <span className="logo__mark" aria-hidden="true">
        <StarMark />
      </span>
      <span className="logo__text">
        <span className="logo__name">DARS</span>
        <span className="logo__sub">School &amp; Madrasah</span>
      </span>
      {showArabic ? (
        <span className="logo__arabic" lang="ar" dir="rtl">
          دَرْس
        </span>
      ) : null}
    </Link>
  );
}
