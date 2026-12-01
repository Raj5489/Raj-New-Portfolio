import { skillGroups } from '../../data/portfolio'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Reveal } from '../ui/Reveal'
import { SectionHeading } from '../ui/SectionHeading'

const flow = [
  'Write cases',
  'Execute',
  'Log bugs',
  'Retest fixes',
  'Report daily',
]

export function Toolbox() {
  const box = skillGroups.filter((g) =>
    ['Tools', 'Development Knowledge', 'SaaS Areas Tested', 'AI-assisted Testing'].includes(
      g.category,
    ),
  )

  return (
    <section id="toolbox" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Toolbox"
        title="The daily testing loop"
        description="How I ship confidence before every release."
      />

      {/* Workflow strip */}
      <Reveal>
        <div className="flex flex-wrap items-center justify-center gap-2">
          {flow.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              <Card className="px-4 py-2">
                <span className="text-sm font-medium text-ink">{step}</span>
              </Card>
              {i < flow.length - 1 && (
                <span className="text-muted" aria-hidden="true">
                  →
                </span>
              )}
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal className="mt-10">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {box.map((group) => (
          <Card key={group.category} className="p-5">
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
        ))}
        </div>
      </Reveal>
    </section>
  )
}
