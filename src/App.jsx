import { useCallback, useState } from 'react'
import { CosmicSky } from './components/CosmicSky'
import { CustomCursor } from './components/CustomCursor'
import { Navbar } from './components/Navbar'
import { Preloader } from './components/Preloader'
import { ScrollRail } from './components/ScrollRail'
import { useReveal } from './hooks/useReveal'
import { About } from './sections/About'
import { Experience } from './sections/Experience'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Projects } from './sections/Projects'
import { Reports } from './sections/Reports'
import { Skills } from './sections/Skills'

export default function App() {
  const [ready, setReady] = useState(false)
  const handleReady = useCallback(() => setReady(true), [])
  useReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      <CosmicSky />
      <div className="vignette" aria-hidden="true" />
      <CustomCursor />
      <ScrollRail />
      <Navbar />

      <main id="main">
        <Hero ready={ready} />
        <About />
        <Projects />
        <Reports />
        <Experience />
        <Skills />
      </main>

      <Footer />
      <Preloader onDone={handleReady} />
    </>
  )
}
