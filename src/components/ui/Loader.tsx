import { useEffect, useState } from "react";
import { clsx } from "clsx";

/** Full-screen boot loader that fades out once the app is ready. */
export function Loader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = window.setTimeout(() => setVisible(false), 900);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
      aria-hidden={!visible}
      className={clsx(
        "fixed inset-0 z-[100] flex flex-col items-center justify-center gap-5 bg-canvas transition-opacity duration-500",
        !visible && "pointer-events-none opacity-0",
      )}
    >
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-line border-t-accent" />
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-display text-lg font-bold text-accent">RV</span>
        </div>
      </div>
      <p className="font-display text-sm tracking-[0.3em] text-muted uppercase">
        Raj Vankar
      </p>
    </div>
  );
}
