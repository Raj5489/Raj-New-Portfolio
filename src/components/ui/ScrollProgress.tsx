import { useScrollProgress } from "../../hooks/useScrollProgress";

/** Thin top progress bar driven by overall scroll progress. */
export function ScrollProgress() {
  const { progress } = useScrollProgress();

  return (
    <div
      className="fixed inset-x-0 top-0 z-[60] h-0.5"
      role="progressbar"
      aria-label="Page scroll progress"
      aria-valuenow={Math.round(progress * 100)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full bg-gradient-to-r from-accent via-pass to-accent transition-[width] duration-150"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}
