import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";
import { identity } from "../../data/portfolio";
import { navLinks } from "../../data/sections.config";
import { scrollToId } from "../../lib/lenis";
import { useUIStore } from "../../store/useUIStore";
import { QualityToggle } from "./QualityToggle";

export function Navbar() {
  const active = useUIStore((s) => s.activeSection);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        window.requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    scrollToId(id);
  };

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled || open
          ? "border-b border-line bg-canvas/90 backdrop-blur-lg"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        {/* Brand */}
        <button
          type="button"
          onClick={() => go("home")}
          className="flex items-baseline gap-2 cursor-pointer"
          aria-label="Go to top"
        >
          <span className="font-display text-lg font-bold text-ink">
            Raj <span className="text-accent">Vankar</span>
          </span>
          <span className="hidden text-xs text-muted sm:inline">
            QA · Software Tester
          </span>
        </button>

        {/* Desktop links */}
        <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
          {navLinks.map((link) => {
            const isActive = active === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                aria-current={isActive ? "page" : undefined}
                className={clsx(
                  "rounded-md px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
                  isActive ? "text-accent" : "text-muted hover:text-ink",
                )}
              >
                {link.label}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <QualityToggle />
          <a
            href={identity.resumePath}
            download
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Download Resume
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          ref={menuButtonRef}
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-ink hover:bg-white/5 md:hidden cursor-pointer"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            {open ? (
              <>
                <line x1="6" y1="6" x2="18" y2="18" />
                <line x1="18" y1="6" x2="6" y2="18" />
              </>
            ) : (
              <>
                <line x1="4" y1="7" x2="20" y2="7" />
                <line x1="4" y1="12" x2="20" y2="12" />
                <line x1="4" y1="17" x2="20" y2="17" />
              </>
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-navigation"
          className="border-t border-line bg-canvas/95 backdrop-blur-lg md:hidden"
        >
          <nav
            className="mx-auto max-w-7xl px-4 py-4 sm:px-6"
            aria-label="Mobile"
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => go(link.id)}
                aria-current={active === link.id ? "page" : undefined}
                className={clsx(
                  "block w-full rounded-md px-3 py-2.5 text-left text-sm font-medium cursor-pointer",
                  active === link.id
                    ? "text-accent"
                    : "text-muted hover:text-ink",
                )}
              >
                {link.label}
              </button>
            ))}
            <div className="mt-3 flex items-center gap-3 px-3">
              <QualityToggle />
              <a
                href={identity.resumePath}
                download
                className="inline-flex items-center justify-center rounded-lg border border-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                Download Resume
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
