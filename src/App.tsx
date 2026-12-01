import { lazy, Suspense, useRef } from 'react'
import { ErrorBoundary } from './components/canvas/ErrorBoundary'
import { Footer } from './components/sections/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { QAMindset } from './components/sections/QAMindset'
import { Skills } from './components/sections/Skills'
import { Experience } from './components/sections/Experience'
import { Projects } from './components/sections/Projects'
import { Toolbox } from './components/sections/Toolbox'
import { Credentials } from './components/sections/Credentials'
import { Contact } from './components/sections/Contact'
import { AskRajWidget } from './components/assistant/AskRajWidget'
import { CursorFollower } from './components/ui/CursorFollower'
import { Loader } from './components/ui/Loader'
import { Navbar } from './components/ui/Navbar'
import { ScrollProgress } from './components/ui/ScrollProgress'
import { SectionDots } from './components/ui/SectionDots'
import { useActiveSection } from './hooks/useActiveSection'
import { useSmoothScroll } from './hooks/useSmoothScroll'

const SceneCanvas = lazy(() =>
  import('./components/canvas/SceneCanvas').then((module) => ({
    default: module.SceneCanvas,
  })),
)

export default function App() {
  const mainRef = useRef<HTMLElement>(null)
  useSmoothScroll()
  useActiveSection(mainRef)

  return (
    <>
      <Loader />
      <ScrollProgress />
      <Navbar />

      {/* Fixed 3D background world (Phase 2). */}
      <ErrorBoundary>
        <Suspense fallback={null}>
          <SceneCanvas />
        </Suspense>
      </ErrorBoundary>

      <main ref={mainRef} className="relative z-10">
        <Hero />
        <About />
        <QAMindset />
        <Skills />
        <Experience />
        <Projects />
        <Toolbox />
        <Credentials />
        <Contact />
      </main>

      <Footer />
      <SectionDots />
      <CursorFollower />
      <AskRajWidget />
    </>
  )
}
