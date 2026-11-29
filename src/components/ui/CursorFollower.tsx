import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const INTERACTIVE = 'a, button, [data-cursor], input, textarea, select'

/**
 * Desktop-only trailing cursor (a soft glow ring + dot). Enlarges over
 * interactive elements. Never hides the native cursor — safe & accessible.
 * Disabled on touch devices and for reduced-motion users.
 */
export function CursorFollower() {
  const fine = useMediaQuery('(pointer: fine)')
  const reduced = useReducedMotion()

  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 520, damping: 42 })
  const springY = useSpring(y, { stiffness: 520, damping: 42 })
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!fine || reduced) return
    const onMove = (e: PointerEvent) => {
      x.set(e.clientX)
      y.set(e.clientY)
    }
    const onOver = (e: PointerEvent) => {
      const el = e.target as Element | null
      setActive(!!el?.closest(INTERACTIVE))
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
    }
  }, [fine, reduced, x, y])

  if (!fine || reduced) return null

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[110] mix-blend-screen"
        style={{ x: springX, y: springY, marginLeft: -24, marginTop: -24 }}
      >
        <motion.div
          animate={{ scale: active ? 1.6 : 1, opacity: active ? 0.9 : 0.45 }}
          transition={{ duration: 0.25 }}
          className="h-12 w-12 rounded-full border border-accent/70 bg-accent/10"
        />
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[110]"
        style={{ x: springX, y: springY, marginLeft: -3, marginTop: -3 }}
      >
        <motion.div
          animate={{ scale: active ? 0.5 : 1 }}
          transition={{ duration: 0.2 }}
          className="h-1.5 w-1.5 rounded-full bg-accent"
        />
      </motion.div>
    </>
  )
}
