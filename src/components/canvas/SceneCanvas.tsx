import { Canvas } from '@react-three/fiber'
import { PerformanceMonitor, useGLTF } from '@react-three/drei'
import { lazy, Suspense, useEffect, useState } from 'react'
import { useMediaQuery } from '../../hooks/useMediaQuery'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useSupportsWebGL } from '../../hooks/useSupportsWebGL'
import { initInput } from '../../lib/input'
import { tuning } from '../../lib/tuning'
import { useUIStore } from '../../store/useUIStore'
import { CameraRig } from './CameraRig'
import { CursorLight } from './CursorLight'
import { DevTools } from './DevTools'
import { Environment } from './Environment'
import { Lights } from './Lights'
import { Particles } from './Particles'
import { HeroScene } from './scenes/HeroScene'

// Host the Draco decoder locally (no CDN); used once real GLBs are added.
useGLTF.setDecoderPath('/draco/')

// Lazy-load later-section models so the initial bundle stays lean.
const LazyAboutScene = lazy(() =>
  import('./scenes/AboutScene').then((m) => ({ default: m.AboutScene })),
)
const LazyQAScene = lazy(() =>
  import('./scenes/QAScene').then((m) => ({ default: m.QAScene })),
)
const LazySkillsScene = lazy(() =>
  import('./scenes/SkillsScene').then((m) => ({ default: m.SkillsScene })),
)
const LazyExperienceScene = lazy(() =>
  import('./scenes/ExperienceScene').then((m) => ({ default: m.ExperienceScene })),
)
const LazyProjectsScene = lazy(() =>
  import('./scenes/ProjectsScene').then((m) => ({ default: m.ProjectsScene })),
)
const LazyToolboxScene = lazy(() =>
  import('./scenes/ToolboxScene').then((m) => ({ default: m.ToolboxScene })),
)
const LazyCredentialsScene = lazy(() =>
  import('./scenes/CredentialsScene').then((m) => ({ default: m.CredentialsScene })),
)
const LazyContactScene = lazy(() =>
  import('./scenes/ContactScene').then((m) => ({ default: m.ContactScene })),
)
const LazyFooterScene = lazy(() =>
  import('./scenes/FooterScene').then((m) => ({ default: m.FooterScene })),
)

/**
 * The fixed, full-viewport 3D background world. Sits at z-index 0 behind all
 * HTML content; pointer-events are disabled (input is tracked on window).
 */
export function SceneCanvas() {
  const quality = useUIStore((s) => s.quality)
  const setQuality = useUIStore((s) => s.setQuality)
  const reduced = useReducedMotion()
  const supportsWebGL = useSupportsWebGL()
  const isMobile = useMediaQuery('(max-width: 640px)')
  const [frameloop, setFrameloop] = useState<'always' | 'never'>('always')

  // Avoid continuous rendering when the tab is hidden or motion is reduced.
  useEffect(() => {
    const updateFrameloop = () =>
      setFrameloop(document.hidden || reduced ? 'never' : 'always')
    updateFrameloop()
    document.addEventListener('visibilitychange', updateFrameloop)
    return () => document.removeEventListener('visibilitychange', updateFrameloop)
  }, [reduced])

  // Global pointer/scroll/orientation listeners.
  useEffect(() => initInput(), [])

  const dpr: [number, number] =
    quality === 'high' ? [1, 2] : quality === 'low' ? [1, 1] : [1, 1.5]

  const starCount = reduced
    ? 250
    : isMobile
      ? 420
      : quality === 'low'
        ? 550
        : quality === 'high'
          ? tuning.starCount
          : 1300

  // WebGL fallback: a calm static gradient keeps the page styled without 3D.
  if (!supportsWebGL) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 bg-canvas"
      >
        <div className="absolute inset-0 bg-[radial-gradient(55%_45%_at_70%_8%,rgba(37,211,238,0.14)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(45%_40%_at_12%_85%,rgba(56,220,159,0.10)_0%,transparent_60%)]" />
      </div>
    )
  }

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={dpr}
        frameloop={frameloop}
        camera={{ fov: 45, near: 0.1, far: 120, position: [0, 0.7, 9] }}
        gl={{ antialias: quality !== 'low', powerPreference: 'high-performance' }}
      >
        <Suspense fallback={null}>
          <color attach="background" args={['#05070f']} />
          <fog attach="fog" args={['#05070f', 16, 50]} />

          <PerformanceMonitor
            onDecline={() => {
              if (quality !== 'low') setQuality('low')
            }}
            onIncline={() => {
              if (quality === 'low') setQuality('medium')
            }}
          >
            <Lights />
            <Environment />
            <CameraRig />
            <CursorLight />
            <Particles count={starCount} />
            <HeroScene />
            <LazyAboutScene />
            <LazyQAScene />
            <LazySkillsScene />
            <LazyExperienceScene />
            <LazyProjectsScene />
            <LazyToolboxScene />
            <LazyCredentialsScene />
            <LazyContactScene />
            <LazyFooterScene />

            <DevTools enabled={import.meta.env.DEV} />
          </PerformanceMonitor>
        </Suspense>
      </Canvas>
    </div>
  )
}
