import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { StarMark } from "@/components/brand/Icons";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export default function NotFound() {
  return (
    <section className="section not-found">
      <div className="container not-found__inner">
        <span className="not-found__mark" aria-hidden="true">
          <StarMark />
        </span>
        <p className="eyebrow">Page not found · 404</p>
        <h1>
          This page has
          <em>moved out of view.</em>
        </h1>
        <p className="not-found__lede">
          The link may be old, or the page may not exist yet. Everything the
          institution publishes is reachable from the divisions below — or ask
          the administration and we will point you to the right place.
        </p>

        <div className="not-found__paths">
          <Link href="/school" className="not-found__path">
            <span>
              <Compass size={17} strokeWidth={1.5} aria-hidden="true" />
              Morning School
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/madrasah" className="not-found__path">
            <span>
              <Compass size={17} strokeWidth={1.5} aria-hidden="true" />
              Evening Madrasah
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/admissions" className="not-found__path">
            <span>
              <Compass size={17} strokeWidth={1.5} aria-hidden="true" />
              Admissions
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <Link href="/contact" className="not-found__path">
            <span>
              <Compass size={17} strokeWidth={1.5} aria-hidden="true" />
              Contact
            </span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>

        <div className="not-found__actions">
          <Link href="/" className="btn btn--primary">
            <span>Return home</span>
            <ArrowRight size={16} aria-hidden="true" className="btn__arrow" />
          </Link>
          <WhatsAppButton
            division="general"
            variant="outline"
            label="Ask the administration"
          />
        </div>
      </div>
    </section>
  );
}
