import { useEffect, type RefObject } from "react";
import { useUIStore } from "../store/useUIStore";
import { navbarSections } from "../data/sections.config";

/**
 * Observes the top-level sections and keeps `store.activeSection` in sync.
 */
export function useActiveSection(rootRef: RefObject<HTMLElement | null>): void {
  const setActiveSection = useUIStore((s) => s.setActiveSection);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ids = navbarSections.map((s) => s.id);
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-25% 0px -65% 0px", threshold: 0 },
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [rootRef, setActiveSection]);
}
