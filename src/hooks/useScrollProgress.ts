import { useEffect, useState } from 'react'

export interface ScrollProgressState {
  /** Raw scrollY in px. */
  y: number
  /** Normalized 0..1 across the whole page. */
  progress: number
}

/**
 * Lightweight scroll progress tracker (0..1).
 * Phase 2 swaps this for Lenis-driven progress, but the shape stays the same.
 */
export function useScrollProgress(): ScrollProgressState {
  const [state, setState] = useState<ScrollProgressState>({ y: 0, progress: 0 })

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || window.pageYOffset || 0
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      )
      const progress = Math.min(1, Math.max(0, y / max))
      setState({ y, progress })
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return state
}
