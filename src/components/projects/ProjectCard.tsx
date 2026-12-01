import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import type { Project } from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";

interface ProjectCardProps {
  project: Project;
  onOpen: () => void;
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const ref = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 200, damping: 16 });
  const sry = useSpring(ry, { stiffness: 200, damping: 16 });

  const handleMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    rx.set(-py * 9);
    ry.set(px * 11);
  };

  const resetTilt = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={reduced ? undefined : handleMove}
      onMouseLeave={reduced ? undefined : resetTilt}
      data-cursor="hover"
      initial={reduced ? false : { opacity: 0, y: 30 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: reduced ? 0 : 0.55 }}
      style={{ rotateX: srx, rotateY: sry, transformStyle: "preserve-3d" }}
      className="glass group flex flex-col overflow-hidden rounded-2xl will-change-transform"
    >
      {/* Visual placeholder — Phase 4 swaps in screenshots/video. */}
      <div className="relative flex h-40 items-center justify-center bg-gradient-to-br from-panel-soft via-panel to-canvas">
        <span className="text-5xl opacity-80" aria-hidden="true">
          🖥️
        </span>
        <span className="absolute bottom-3 right-3">
          <Badge tone="accent">{project.dates}</Badge>
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-semibold leading-snug text-ink line-clamp-2">
          {project.title}
        </h3>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 4).map((t) => (
            <Badge key={t} tone="neutral">
              {t}
            </Badge>
          ))}
          {project.tech.length > 4 && (
            <Badge tone="neutral">+{project.tech.length - 4}</Badge>
          )}
        </div>

        <div className="mt-4 flex-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-pass">
            QA angle
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-muted">
            {project.qaAngle.length > 130
              ? project.qaAngle.slice(0, 130).trimEnd() + "…"
              : project.qaAngle}
          </p>
        </div>

        <div className="mt-5 flex items-center gap-2">
          <Button
            size="sm"
            onClick={onOpen}
            aria-label={`View details for ${project.title}`}
          >
            Details
          </Button>
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.title} source on GitHub`}
            className="inline-flex items-center justify-center rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            GitHub
          </a>
        </div>
      </div>
    </motion.article>
  );
}
