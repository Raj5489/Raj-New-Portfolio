import { identity } from "../../data/portfolio";
import { AskRajWidget } from "../assistant/AskRajWidget";
import { ContactForm } from "../contact/ContactForm";
import { Card } from "../ui/Card";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Contact() {
  const mailto = `mailto:${identity.email}?subject=${encodeURIComponent(
    "Hello Raj — connecting from your portfolio",
  )}`;

  return (
    <section
      id="contact"
      className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6"
    >
      <SectionHeading
        eyebrow="Contact"
        title="Let's talk testing"
        description="Open to QA roles, freelance QA work, or a good conversation about quality."
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Details */}
          <div className="space-y-4 lg:col-span-2">
            <Card className="p-6">
              <h3 className="font-display text-lg font-semibold text-ink">
                Direct line
              </h3>
              <div className="mt-4 space-y-4 text-sm">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Email
                  </p>
                  <a
                    href={mailto}
                    className="mt-1 inline-block break-all text-ink transition-colors hover:text-accent"
                  >
                    {identity.email}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Phone
                  </p>
                  <a
                    href={`tel:${identity.phone.replace(/[^\d+]/g, "")}`}
                    className="mt-1 inline-block text-ink transition-colors hover:text-accent"
                  >
                    {identity.phone}
                  </a>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Location
                  </p>
                  <p className="mt-1 text-ink">{identity.location}</p>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Elsewhere
                  </p>
                  <div className="mt-2 flex gap-3">
                    <a
                      href={identity.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      LinkedIn
                    </a>
                    <a
                      href={identity.github}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                    >
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6">
              <p className="text-sm leading-relaxed text-muted">
                Prefer to skip the form? Email me directly and I'll reply within
                a day.
              </p>
            </Card>
          </div>

          {/* Form */}
          <div className="lg:col-span-3">
            <ContactForm />
          </div>
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <h3 className="font-display text-xl font-semibold text-ink">Ask Raj</h3>
        <p className="mt-1 mb-4 text-sm text-muted">
          Prefer quick answers? Ask below — I respond from my own data.
        </p>
        <AskRajWidget variant="inline" />
      </Reveal>
    </section>
  );
}
