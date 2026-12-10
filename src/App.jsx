import { Atmosphere } from './components/Atmosphere'
import { CustomCursor } from './components/CustomCursor'
import { Navbar } from './components/Navbar'
import { ScrollProgress } from './components/ScrollProgress'
import { Hero } from './sections/Hero'
import { About } from './sections/About'
import { Projects } from './sections/Projects'
import { Skills } from './sections/Skills'
import { Linux } from './sections/Linux'
import { Journey } from './sections/Journey'
import { Education } from './sections/Education'
import { Philosophy } from './sections/Philosophy'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Atmosphere />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Linux />
        <Journey />
        <Education />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
