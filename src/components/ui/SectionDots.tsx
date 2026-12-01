import { clsx } from "clsx";
import { navbarSections } from "../../data/sections.config";
import { scrollToId } from "../../lib/lenis";
import { useUIStore } from "../../store/useUIStore";

/** Vertical navigation dots on the right edge (desktop only). */
export function SectionDots() {
  const active = useUIStore((s) => s.activeSection);

  return (
    <nav
      aria-label="Section navigation"
      className="fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-center gap-2.5 lg:flex"
    >
      {navbarSections.map((s) => {
        const isActive = active === s.id;
        return (
          <button
            key={s.id}
            type="button"
            aria-label={s.label}
            aria-current={isActive ? "page" : undefined}
            title={s.label}
            onClick={() => scrollToId(s.id)}
            className={clsx(
              "block h-2.5 w-2.5 rounded-full border transition-all duration-300 cursor-pointer",
              isActive
                ? "scale-125 border-accent bg-accent"
                : "border-line bg-transparent hover:border-accent hover:scale-110",
            )}
          />
        );
      })}
    </nav>
  );
}
