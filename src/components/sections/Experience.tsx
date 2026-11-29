import { experience } from '../../data/portfolio'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

export function Experience() {
  return (
    <section
      id="experience"
      className="relative mx-auto max-w-5xl px-4 py-24 sm:px-6"
    >
      <SectionHeading
        eyebrow="Experience"
        title="Where I've tested"
        description="Each role is logged like a bug report — because that's how I think."
      />

      <div className="relative space-y-8">
        <div
          aria-hidden="true"
          className="absolute left-4 top-2 bottom-2 w-px bg-line sm:left-5"
        />
        {experience.map((job) => (
          <Reveal key={job.company + job.role} className="relative pl-12 sm:pl-16">
            <span
              aria-hidden="true"
              className="absolute left-2.5 top-1.5 flex h-4 w-4 items-center justify-center sm:left-3.5"
            >
              <span className="h-3 w-3 rounded-full border-2 border-accent bg-canvas" />
            </span>

            <Card interactive className="p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-ink">{job.company}</h3>
                  <p className="mt-0.5 text-sm text-accent">{job.role}</p>
                </div>
                <div className="flex flex-col items-end gap-1.5">
                  <Badge tone="accent">{job.period}</Badge>
                  <Badge tone="neutral">{job.mode}</Badge>
                </div>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {job.description}
              </p>

              <ul className="mt-4 space-y-2">
                {job.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2.5 text-sm text-ink/90">
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-pass"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
