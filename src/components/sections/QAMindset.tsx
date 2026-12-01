import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

interface Pillar {
  icon: string;
  title: string;
  body: string;
  tone: "pass" | "accent" | "bug";
}

const pillars: Pillar[] = [
  {
    icon: "🧑‍💻",
    title: "Think like a user",
    body: "Functional, UAT and cross-browser testing with real-world flows. If a customer can hit it, I test it — payments, subscriptions, checkout and edge cases.",
    tone: "pass",
  },
  {
    icon: "🐞",
    title: "Hunt & squash bugs",
    body: "Regression, smoke and defect-lifecycle discipline. I log reproducible steps, retest fixes with developers, and never let a fix ship unverified.",
    tone: "bug",
  },
  {
    icon: "📋",
    title: "Document so devs act",
    body: "Clear test cases, plans and daily reports. I use Google Sheets, Postman and ChatGPT to turn findings into actions developers can pick up fast.",
    tone: "accent",
  },
];

export function QAMindset() {
  return (
    <section id="qa" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="QA Mindset"
        title="How I think about quality"
        description="Not just clicking buttons — understanding systems, risks and the user behind them."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {pillars.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <Card interactive className="flex flex-col p-6">
              <div className="flex items-center justify-between">
                <span className="text-3xl" aria-hidden="true">
                  {p.icon}
                </span>
                <Badge tone={p.tone}>
                  {p.tone === "pass"
                    ? "PASSED"
                    : p.tone === "bug"
                      ? "BUG"
                      : "QA"}
                </Badge>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                {p.body}
              </p>
            </Card>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
