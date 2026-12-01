import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useMediaQuery } from "../../hooks/useMediaQuery";
import { useReducedMotion } from "../../hooks/useReducedMotion";

const INTERACTIVE = "a, button, [data-cursor], input, textarea, select";
/** Hide the cursor ring after this many ms of no movement. */
const IDLE_MS = 1200;

export function CursorFollower() {
  const fine = useMediaQuery("(pointer: fine)");
  const reduced = useReducedMotion();

  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const springX = useSpring(x, { stiffness: 520, damping: 42 });
  const springY = useSpring(y, { stiffness: 520, damping: 42 });

  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const idleTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!fine || reduced) return;

    const show = () => {
      setVisible(true);
      if (idleTimer.current) clearTimeout(idleTimer.current);
      idleTimer.current = setTimeout(() => setVisible(false), IDLE_MS);
    };

    const onMove = (e: PointerEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      show();
    };

    const onOver = (e: PointerEvent) => {
      const el = e.target as Element | null;
      setActive(!!el?.closest(INTERACTIVE));
    };

    const onLeave = () => {
      setVisible(false);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (idleTimer.current) clearTimeout(idleTimer.current);
    };
  }, [fine, reduced, x, y]);

  if (!fine || reduced) return null;

  return (
    <>
      {/* Glow ring */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[110] mix-blend-screen"
        style={{ x: springX, y: springY, marginLeft: -24, marginTop: -24 }}
        animate={{ opacity: visible ? (active ? 0.9 : 0.45) : 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          animate={{ scale: active ? 1.6 : 1 }}
          transition={{ duration: 0.25 }}
          className="h-12 w-12 rounded-full border border-accent/70 bg-accent/10"
        />
      </motion.div>

      {/* Dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[110]"
        style={{ x: springX, y: springY, marginLeft: -3, marginTop: -3 }}
        animate={{ opacity: visible ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <motion.div
          animate={{ scale: active ? 0.5 : 1 }}
          transition={{ duration: 0.2 }}
          className="h-1.5 w-1.5 rounded-full bg-accent"
        />
      </motion.div>
    </>
  );
}
