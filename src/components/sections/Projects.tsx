import { useCallback, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { projects, type Project } from '../../data/portfolio'
import { ProjectCard } from '../projects/ProjectCard'
import { ProjectModal } from '../projects/ProjectModal'
import { SectionHeading } from '../ui/SectionHeading'

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const closeProject = useCallback(() => setSelected(null), [])

  return (
    <section id="projects" className="relative mx-auto max-w-6xl px-4 py-24 sm:px-6">
      <SectionHeading
        eyebrow="Projects"
        title="Things I've built & broken"
        description="Each project was designed, built and QA-tested end-to-end."
      />

      <div className="grid grid-cols-1 gap-6 [perspective:1200px] md:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} onOpen={() => setSelected(p)} />
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <ProjectModal project={selected} onClose={closeProject} />
        )}
      </AnimatePresence>
    </section>
  )
}
