import { identity } from "../../data/portfolio";
import { Badge } from "../ui/Badge";
import { Button } from "../ui/Button";
import { scrollToId } from "../../lib/lenis";

export function Hero() {
  return (
    <section
      id="home"
      className="relative mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-4 py-28 text-center sm:px-6"
    >
      <Badge tone="pass">
        <span className="h-1.5 w-1.5 rounded-full bg-pass" aria-hidden="true" />
        Open to QA roles
      </Badge>

      <p className="mt-6 font-display text-sm uppercase tracking-[0.35em] text-accent">
        Hey, I'm
      </p>
      <h1 className="mt-2 text-5xl font-bold text-ink sm:text-7xl">
        {identity.fullName}
      </h1>
      <p className="mt-4 font-display text-xl text-muted sm:text-2xl">
        {identity.role}
      </p>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted">
        {identity.tagline}
      </p>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
        <Button size="lg" onClick={() => scrollToId("projects")}>
          View my work
        </Button>
        <Button
          size="lg"
          variant="outline"
          onClick={() => scrollToId("contact")}
        >
          Contact me
        </Button>
        {/* Use an <a> styled to match the outline Button — nesting <a> inside <button> is invalid HTML */}
        <a
          href={identity.resumePath}
          download
          className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-6 py-3 text-base font-display font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
        >
          Download resume
        </a>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted">
        <span className="inline-flex items-center gap-2">
          <span aria-hidden="true">📍</span> {identity.location}
        </span>
        <a
          href={`mailto:${identity.email}`}
          className="inline-flex items-center gap-2 transition-colors hover:text-accent"
        >
          <span aria-hidden="true">✉️</span> {identity.email}
        </a>
        <a
          href={identity.linkedin}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-accent"
        >
          <span aria-hidden="true">💼</span> LinkedIn
        </a>
        <a
          href={identity.github}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 transition-colors hover:text-accent"
        >
          <span aria-hidden="true">🐙</span> GitHub
        </a>
      </div>
    </section>
  );
}
