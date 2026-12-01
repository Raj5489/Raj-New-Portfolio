import { skillGroups } from "../../data/portfolio";
import { Badge } from "../ui/Badge";
import { Card } from "../ui/Card";
import { Reveal } from "../ui/Reveal";
import { SectionHeading } from "../ui/SectionHeading";

export function Skills() {
  return (
    <section
      id="skills"
      className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6"
    >
      <SectionHeading
        eyebrow="Skills"
        title="A tester's toolbox"
        description="From manual and API testing to the SaaS-specific areas I own every release."
      />

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups
          .filter((g) =>
            [
              "Testing Types",
              "QA Concepts",
              "Tools",
              "AI-assisted Testing",
            ].includes(g.category),
          )
          .map((group, i) => (
            <Reveal
              key={group.category}
              delay={(i % 3) * 0.08}
              className="min-w-0"
            >
              <Card className="min-w-0 p-5">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-accent">
                  {group.category}
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <Badge
                      key={item}
                      tone="neutral"
                      className="max-w-full"
                      wrap
                    >
                      {item}
                    </Badge>
                  ))}
                </div>
              </Card>
            </Reveal>
          ))}
      </div>
    </section>
  );
}
