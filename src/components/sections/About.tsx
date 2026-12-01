import { identity, summary, stats } from "../../data/portfolio";
import { Card } from "../ui/Card";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";
import { StatCounter } from "../ui/StatCounter";

export function About() {
  return (
    <section
      id="about"
      className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6"
    >
      <SectionHeading
        eyebrow="About"
        title="Engineer by training, tester by obsession."
        description="I break software on purpose — then help make it better."
      />

      <Reveal>
        <Card className="p-6 sm:p-8">
          <p className="leading-relaxed text-ink/90">{summary}</p>
        </Card>
      </Reveal>

      <Reveal className="mt-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <Card className="p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
              Location
            </h3>
            <p className="mt-2 text-ink">{identity.location}</p>
          </Card>
          <Card className="p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
              Email
            </h3>
            <a
              href={`mailto:${identity.email}`}
              className="mt-2 block break-all text-ink transition-colors hover:text-accent"
            >
              {identity.email}
            </a>
          </Card>
          <Card className="p-5">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
              Languages
            </h3>
            <p className="mt-2 text-ink">{identity.languages.join(" · ")}</p>
          </Card>
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 [&>:last-child:nth-child(odd)]:col-span-2 [&>:last-child:nth-child(odd)]:sm:col-span-1">
          {stats.map((s) => (
            <Card key={s.label} className="p-4">
              <StatCounter value={s.value} suffix={s.suffix} label={s.label} />
            </Card>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
