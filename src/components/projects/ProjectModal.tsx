import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { Project } from "../../data/portfolio";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { getLenis } from "../../lib/lenis";
import { Badge } from "../ui/Badge";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!project) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const previousOverflow = document.body.style.overflow;
    const lenis = getLenis();
    document.body.style.overflow = "hidden";
    lenis?.stop();
    closeButtonRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }
      if (event.key !== "Tab") return;

      const dialog = dialogRef.current;
      const focusable = dialog?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable?.item(0);
      const last = focusable?.item((focusable?.length ?? 0) - 1);

      if (!dialog || !first || !last) {
        event.preventDefault();
        dialog?.focus();
        return;
      }

      if (
        event.shiftKey &&
        (document.activeElement === first ||
          !dialog.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last ||
          !dialog.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      lenis?.start();
      previousFocus?.focus();
    };
  }, [project]);

  if (!project) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[80] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      initial={reduced ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduced ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: reduced ? 0 : 0.25 }}
    >
      <div
        className="absolute inset-0 bg-canvas/70 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <motion.div
        initial={reduced ? false : { opacity: 0, y: 26, scale: 0.97 }}
        ref={dialogRef}
        tabIndex={-1}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={
          reduced
            ? { opacity: 1, y: 0, scale: 1 }
            : { opacity: 0, y: 12, scale: 0.98 }
        }
        transition={
          reduced
            ? { duration: 0 }
            : { type: "spring", stiffness: 300, damping: 28 }
        }
        className="glass relative max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl p-6 sm:p-8"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full text-muted transition-colors hover:bg-white/5 hover:text-ink cursor-pointer"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="6" y1="6" x2="18" y2="18" />
            <line x1="18" y1="6" x2="6" y2="18" />
          </svg>
        </button>

        <Badge tone="accent">{project.dates}</Badge>
        <h2
          id="project-modal-title"
          className="mt-3 text-2xl font-bold text-ink break-words"
        >
          {project.title}
        </h2>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.map((t) => (
            <Badge key={t} tone="neutral">
              {t}
            </Badge>
          ))}
        </div>

        <div className="mt-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted">
            What it does
          </h3>
          <ul className="mt-3 space-y-2">
            {project.bullets.map((b) => (
              <li
                key={b}
                className="flex items-start gap-2.5 text-sm text-ink/90"
              >
                <span aria-hidden="true" className="mt-0.5 text-accent">
                  •
                </span>
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-6 rounded-xl border border-pass/25 bg-pass/5 p-4">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-pass">
            QA angle
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-ink/90">
            {project.qaAngle}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-canvas transition-all hover:brightness-110"
          >
            View source on GitHub
          </a>
          {project.live !== project.github && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
            >
              Visit live demo
            </a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
