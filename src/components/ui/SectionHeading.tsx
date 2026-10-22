import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  action?: ReactNode;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  tone = "dark",
  action,
  className = "",
}: SectionHeadingProps) {
  return (
    <header
      className={`section-head section-head--${align} section-head--${tone} ${className}`.trim()}
    >
      <div className="section-head__main">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <h2>{title}</h2>
      </div>
      {lede || action ? (
        <div className="section-head__aside">
          {lede ? <p className="section-head__lede">{lede}</p> : null}
          {action ? <div className="section-head__action">{action}</div> : null}
        </div>
      ) : null}
    </header>
  );
}
