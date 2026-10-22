"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, RotateCcw } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/Icons";
import { buildFormMessage, whatsappLinkForMessage } from "@/lib/whatsapp";

type EnquiryFormProps = {
  division: "school" | "madrasah";
  topics: string[];
  title?: string;
  intro?: string;
  compact?: boolean;
};

export function EnquiryForm({
  division,
  topics,
  title,
  intro,
  compact = false,
}: EnquiryFormProps) {
  const [sentHref, setSentHref] = useState<string | null>(null);

  const divisionLabel = division === "school" ? "Morning School" : "Evening Madrasah";

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    const message = buildFormMessage({
      division,
      name: String(data.get("name") ?? ""),
      phone: String(data.get("phone") ?? ""),
      age: String(data.get("age") ?? ""),
      interest: String(data.get("interest") ?? ""),
      message: String(data.get("message") ?? ""),
    });

    const href = whatsappLinkForMessage(message);
    setSentHref(href);
    window.open(href, "_blank", "noopener,noreferrer");
  }

  if (sentHref) {
    return (
      <div className="form-card form-card--success" aria-live="polite">
        <span className="form-card__success-icon" aria-hidden="true">
          <Check size={22} strokeWidth={2} />
        </span>
        <p className="eyebrow">Message prepared</p>
        <h3>{divisionLabel} enquiry</h3>
        <p>
          WhatsApp should have opened in a new tab with your message ready to
          review and send. If it did not open, use the button below.
        </p>
        <a
          className="btn btn--primary"
          href={sentHref}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon className="btn__wa" />
          <span>Open WhatsApp</span>
          <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
        </a>
        <button
          type="button"
          className="text-button"
          onClick={() => setSentHref(null)}
        >
          <RotateCcw size={14} aria-hidden="true" />
          Prepare another enquiry
        </button>
        <p className="form-card__fineprint">
          Nothing was submitted to this website. Your message is only sent when
          you choose to send it in WhatsApp.
        </p>
      </div>
    );
  }

  return (
    <form
      className={`form-card${compact ? " form-card--compact" : ""}`}
      onSubmit={handleSubmit}
    >
      <div className="form-card__head">
        <p className="eyebrow">{divisionLabel} enquiry</p>
        <h2>{title ?? "Tell us what you would like to know"}</h2>
        {intro ? <p>{intro}</p> : null}
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor={`${division}-name`}>Parent or guardian name</label>
          <input
            id={`${division}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Your full name"
          />
        </div>

        <div className="field">
          <label htmlFor={`${division}-phone`}>WhatsApp number</label>
          <input
            id={`${division}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="Include the country code"
          />
        </div>

        <div className="field">
          <label htmlFor={`${division}-age`}>
            Student&apos;s age <span>(optional)</span>
          </label>
          <input
            id={`${division}-age`}
            name="age"
            type="text"
            inputMode="numeric"
            placeholder="e.g. 7"
          />
        </div>

        <div className="field">
          <label htmlFor={`${division}-interest`}>Area of interest</label>
          <div className="select-wrap">
            <select
              id={`${division}-interest`}
              name="interest"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select a class or programme
              </option>
              {topics.map((topic) => (
                <option key={topic} value={topic}>
                  {topic}
                </option>
              ))}
              <option value="Not sure yet">I am not sure yet</option>
            </select>
          </div>
        </div>

        <div className="field field--full">
          <label htmlFor={`${division}-message`}>
            Your question <span>(optional)</span>
          </label>
          <textarea
            id={`${division}-message`}
            name="message"
            rows={4}
            placeholder="Share anything that would help the administration respond well — current class, previous learning, or the questions that matter most to you."
          />
        </div>

        <label className="checkbox field--full">
          <input type="checkbox" name="consent" required />
          <span>
            I understand that this form prepares a WhatsApp message. No
            information is stored on this website.
          </span>
        </label>
      </div>

      <div className="form-card__actions">
        <button type="submit" className="btn btn--primary">
          <WhatsAppIcon className="btn__wa" />
          <span>Continue in WhatsApp</span>
          <ArrowUpRight size={16} aria-hidden="true" className="btn__arrow" />
        </button>
        <p>
          You will be able to review the message before sending it to the shared
          administration number.
        </p>
      </div>
    </form>
  );
}
