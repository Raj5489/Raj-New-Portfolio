import { useEffect, useState, type ComponentType } from 'react'
import { ErrorBoundary } from './ErrorBoundary'

interface DevToolsProps {
  enabled: boolean
}

/**
 * Dev-only tooling: Leva panel + r3f-perf. Both are dynamically imported so
 * they are code-split into separate chunks and never loaded in production.
 */
export function DevTools({ enabled }: DevToolsProps) {
  const [Panel, setPanel] = useState<ComponentType | null>(null)
  const [Perf, setPerf] = useState<ComponentType | null>(null)

  useEffect(() => {
    if (!enabled) return
    let alive = true

    void Promise.all([import('./TuningPanel'), import('r3f-perf')]).then(
      ([panelMod, perfMod]) => {
        if (!alive) return
        const panel = (panelMod as { TuningPanel: ComponentType }).TuningPanel
        const perf = (perfMod as { Perf: ComponentType }).Perf
        setPanel(() => panel)
        setPerf(() => perf)
      },
    )

    return () => {
      alive = false
    }
  }, [enabled])

  return (
    <>
      {Panel && (
        <ErrorBoundary>
          <Panel />
        </ErrorBoundary>
      )}
      {Perf && (
        <ErrorBoundary>
          <Perf />
        </ErrorBoundary>
      )}
    </>
  )
}
