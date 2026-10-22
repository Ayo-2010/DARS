import type { FaqItem } from "@/data/faq";

type FaqProps = {
  items: FaqItem[];
  tone?: "dark" | "light";
  className?: string;
};

export function Faq({ items, tone = "dark", className = "" }: FaqProps) {
  return (
    <div className={`faq faq--${tone} ${className}`.trim()}>
      {items.map((item, index) => (
        <details key={item.question} className="faq__item">
          <summary>
            <span className="faq__number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="faq__question">{item.question}</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <div className="faq__answer">
            <p>{item.answer}</p>
          </div>
        </details>
      ))}
    </div>
  );
}
