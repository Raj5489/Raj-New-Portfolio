import { identity } from '../../data/portfolio'
import { navLinks } from '../../data/sections.config'
import { scrollToId } from '../../lib/lenis'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <div className="text-center sm:text-left">
            <p className="font-display text-lg font-bold text-ink">
              {identity.name}
            </p>
            <p className="text-sm text-muted">{identity.role}</p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => scrollToId(link.id)}
                className="text-sm text-muted transition-colors hover:text-accent cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex gap-3">
            <a
              href={identity.linkedin}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={identity.github}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-line px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-muted">
          © {year} {identity.fullName}. Built with React, Three.js &amp; a tester's
          eye. All bugs were intentional.
        </p>
      </div>
    </footer>
  )
}
