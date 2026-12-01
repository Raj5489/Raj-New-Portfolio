import {
  achievements,
  certifications,
  education,
  identity,
} from "../../data/portfolio";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Credentials() {
  return (
    <section
      id="credentials"
      className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6"
    >
      <SectionHeading
        eyebrow="Credentials"
        title="Education, certifications & recognition"
        description="Formal training plus the projects that prove I ship."
      />

      <Reveal>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Education */}
          <Card className="p-6">
            <h3 className="font-display text-lg font-semibold text-ink">
              <span aria-hidden="true">🎓 </span>Education
            </h3>
            <div className="mt-4 space-y-5">
              {education.map((e) => (
                <div key={e.degree}>
                  <p className="font-medium text-ink">{e.degree}</p>
                  <p className="mt-0.5 text-sm text-muted">{e.school}</p>
                  <p className="mt-0.5 text-xs text-accent">{e.period}</p>
                  {e.detail && (
                    <p className="mt-1 text-xs text-muted">{e.detail}</p>
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Certifications */}
          <Card className="p-6">
            <h3 className="font-display text-lg font-semibold text-ink">
              <span aria-hidden="true">🏅 </span>Certifications
            </h3>
            <ul className="mt-4 space-y-4">
              {certifications.map((c) => (
                <li key={c.title} className="border-l-2 border-line pl-3">
                  <p className="text-sm font-medium text-ink">{c.title}</p>
                  <p className="mt-0.5 text-xs text-muted">{c.detail}</p>
                </li>
              ))}
            </ul>
          </Card>

          {/* Achievements */}
          <Card className="p-6">
            <h3 className="font-display text-lg font-semibold text-ink">
              <span aria-hidden="true">🚀 </span>Achievements
            </h3>
            <ul className="mt-4 space-y-3">
              {achievements.map((a) => (
                <li
                  key={a}
                  className="flex items-start gap-2.5 text-sm text-ink/90"
                >
                  <span
                    className="mt-0.5 shrink-0 text-pass"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Reveal>

      {/* Interests */}
      <Reveal>
        <Card className="mt-5 p-6">
          <h3 className="font-display text-lg font-semibold text-ink">
            <span aria-hidden="true">⭐ </span>Interests
          </h3>
          <div className="mt-3 flex flex-wrap gap-2">
            {identity.interests.map((i) => (
              <Badge key={i} tone="accent">
                {i}
              </Badge>
            ))}
          </div>
        </Card>
      </Reveal>
    </section>
  );
}
